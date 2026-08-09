"use server";

import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

export async function deleteFile(fileId: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  const file = await prisma.file.findFirst({
    where: {
      id: fileId,
      ownerId: user.id,
    },
  });

  if (!file) {
    throw new Error("File not found");
  }

  const { error: storageError } = await supabase.storage
    .from("files")
    .remove([file.storagePath]);

  if (storageError) {
    throw new Error("Unable to delete file from storage");
  }

  await prisma.file.delete({
    where: {
      id: file.id,
    },
  });
}