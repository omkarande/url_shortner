import { redirect, notFound } from "next/navigation";
import prisma from "@/lib/prisma";

interface RedirectPageProps {
  params: { code: string };
}

export default async function RedirectPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  // In Next.js 15+, params is a Promise
  const { code } = await params;

  const link = await prisma.link.findUnique({
    where: { shortCode: code },
  });

  if (!link) {
    notFound();
  }

  // We use "await" here to ensure it records before redirecting
  await prisma.link.update({
    where: { id: link.id },
    data: { clicks: { increment: 1 } },
  });

  redirect(link.url);
}
