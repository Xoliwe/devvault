"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { createClient } from "@/lib/supabase/client";
import { createFile } from "@/app/actions/create-file";

export default function UploadButton() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const router = useRouter();

  async function handleUpload(file: File) {
    setUploading(true);

    try {
      const supabase = createClient();

      const filePath = `${crypto.randomUUID()}-${file.name}`;

      const { error } = await supabase.storage
        .from("files")
        .upload(filePath, file);

      if (error) {
        throw error;
      }

      await createFile({
        name: file.name,
        size: file.size,
        mimeType: file.type,
        storagePath: filePath,
      });

      console.log("File uploaded successfully:", filePath);
    } catch (error) {
      console.error("Upload failed:", error);
      router.refresh();
    } finally {
      setUploading(false);
    }
  }

  function handleClick() {
    inputRef.current?.click();
  }

  async function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    await handleUpload(file);
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        onChange={handleFileChange}
      />

      <button
        onClick={handleClick}
        disabled={uploading}
        className="rounded-md bg-black px-4 py-2 text-white disabled:opacity-50"
      >
        {uploading ? "Uploading..." : "Upload File"}
      </button>
    </>
  );
}