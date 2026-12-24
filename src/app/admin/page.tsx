import { notFound } from "next/navigation";
import { currentUser } from "@/lib/auth";
import AdminClient from "./admin-client";

export const runtime = "nodejs";

export default async function AdminPage() {
  const user = await currentUser();
  if (user && (!user.isActive || (user.role !== "ADMIN" && user.role !== "STAFF"))) {
    notFound();
  }
  return <AdminClient />;
}
