"use server";

import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

type CreateFileInput = {
  name: string;
  size: number;
  mimeType: string;
  storagePath: string;
};

export async function createFile(input: CreateFileInput) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  return prisma.file.create({
    data: {
      name: input.name,
      size: input.size,
      mimeType: input.mimeType,
      storagePath: input.storagePath,
      ownerId: user.id,
    },
  });
}