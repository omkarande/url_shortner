"use server";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

const ALPHABET =
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function encode(id: number): string {
  let encoded = "";
  while (id > 0) {
    encoded = ALPHABET[id % 62] + encoded;
    id = Math.floor(id / 62);
  }
  return encoded;
}

export async function shortenUrl(formData: FormData) {
  const longUrl = formData.get("url") as string;

  // Create a placeholder record to get a unique ID
  const link = await prisma.link.create({
    data: {
      url: longUrl,
      shortCode: "",
    },
  });

  // Convert that unique ID to Base62
  const shortCode = encode(link.id);

  const updatedLink = await prisma.link.update({
    where: { id: link.id },
    data: { shortCode },
  });

  return {
    shortCode: updatedLink.shortCode,
    clicks: updatedLink.clicks,
  };
}
