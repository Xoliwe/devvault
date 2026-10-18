"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { deleteFile } from "@/app/actions/delete-file";


type DeleteButtonProps = {
  fileId: string;
};

export default function DeleteButton({
  fileId,
}: DeleteButtonProps) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this file?"
    );

    if (!confirmed) {
      return;
    }

    setDeleting(true);

    try {
      await deleteFile(fileId);
      router.refresh();
    } catch (error) {
      console.error("Delete failed:", error);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <button
      onClick={handleDelete}
      disabled={deleting}
      className="rounded-md border px-3 py-1.5 text-sm text-red-600 disabled:opacity-50"
    >
      {deleting ? "Deleting..." : "Delete"}
    </button>
  );
}