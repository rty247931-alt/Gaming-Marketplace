import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

const COOKIE = "nova_session";
function secret() { const value = process.env.AUTH_SECRET; if (!value || value.length < 32) throw new Error("AUTH_SECRET is not configured"); return value; }
export function hashPassword(password: string) { const salt = randomBytes(16).toString("hex"); const hash = scryptSync(password, salt, 64).toString("hex"); return salt + ":" + hash; }
export function verifyPassword(password: string, stored: string) { const [salt, expected] = stored.split(":"); if (!salt || !expected) return false; const actual = scryptSync(password, salt, 64); const expectedBuffer = Buffer.from(expected, "hex"); return actual.length === expectedBuffer.length && timingSafeEqual(actual, expectedBuffer); }
function sign(payload: object) { const body = Buffer.from(JSON.stringify(payload)).toString("base64url"); const signature = createHmac("sha256", secret()).update(body).digest("base64url"); return body + "." + signature; }
function verify(token: string) { const [body, signature] = token.split("."); if (!body || !signature) return null; const expected = createHmac("sha256", secret()).update(body).digest(); const actual = Buffer.from(signature, "base64url"); if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null; try { const data = JSON.parse(Buffer.from(body, "base64url").toString()); if (data.exp < Date.now()) return null; return data as { id: string; exp: number }; } catch { return null; } }
export async function createSession(userId: string) { const token = sign({ id: userId, exp: Date.now() + 1000 * 60 * 60 * 24 * 7 }); const jar = await cookies(); jar.set(COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 }); }
export async function clearSession() { const jar = await cookies(); jar.delete(COOKIE); }
export async function currentUser() { const jar = await cookies(); const token = jar.get(COOKIE)?.value; if (!token) return null; const data = verify(token); if (!data) return null; return prisma.user.findUnique({ where: { id: data.id }, select: { id: true, name: true, email: true, username: true, role: true, title: true, avatarUrl: true, isActive: true } }); }
export async function requireStaff() { const user = await currentUser(); if (!user || !user.isActive || (user.role !== "ADMIN" && user.role !== "STAFF")) return null; return user; }
export async function requireAdmin() { const user = await currentUser(); if (!user || !user.isActive || user.role !== "ADMIN") return null; return user; }
