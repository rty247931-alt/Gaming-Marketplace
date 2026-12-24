import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "node:crypto";
import { notFound } from "next/navigation";
import ManagerLoginClient from "./manager-login-client";

export const runtime = "nodejs";

export default async function ManagerLoginPage() {
  const jar = await cookies();
  const value = jar.get("nova_manager_gate")?.value || "";
  const [expiresText, signatureText] = value.split(".");
  const expires = Number(expiresText);
  const secret = process.env.AUTH_SECRET || "";
  if (!secret || !Number.isFinite(expires) || expires < Date.now() || !signatureText) notFound();
  const expected = createHmac("sha256", secret).update("manager-login:" + expires).digest();
  const supplied = Buffer.from(signatureText, "hex");
  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) notFound();
  return <ManagerLoginClient />;
}
