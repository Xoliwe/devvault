"use server";

import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

export async function createFolder(name: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const folderName = name.trim();

  if (!folderName) {
    throw new Error("Folder name is required");
  }

  if (folderName.length > 100) {
    throw new Error("Folder name is too long");
  }

  const existingFolder = await prisma.folder.findFirst({
    where: {
      name: folderName,
      ownerId: user.id,
    },
  });

  if (existingFolder) {
    throw new Error("A folder with this name already exists");
  }

  return prisma.folder.create({
    data: {
      name: folderName,
      ownerId: user.id,
    },
  });
}