"use server";

import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

export async function getDownloadUrl(fileId: string) {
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

  const { data, error } = await supabase.storage
    .from("files")
    .createSignedUrl(file.storagePath, 60);

  if (error) {
    throw new Error("Unable to create download URL");
  }

  return {
    url: data.signedUrl,
    name: file.name,
  }
  

}