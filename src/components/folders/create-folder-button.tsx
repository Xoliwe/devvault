"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createFolder } from "@/app/actions/create-folder";

export default function CreateFolderButton() {
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  async function handleCreate() {
    setError("");

    if (!name.trim()) {
      setError("Enter a folder name");
      return;
    }

    setCreating(true);

    try {
      await createFolder(name);

      setName("");
      setOpen(false);
      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to create folder"
      );
    } finally {
      setCreating(false);
    }
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-muted"
      >
        New Folder
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-2 rounded-md border p-3">
      <input
        type="text"
        placeholder="Folder name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        maxLength={100}
        disabled={creating}
        className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:ring-2"
        autoFocus
      />

      {error && (
        <p className="text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="flex gap-2">
        <button
          type="button"
          onClick={handleCreate}
          disabled={creating}
          className="rounded-md border px-3 py-2 text-sm font-medium hover:bg-muted disabled:opacity-50"
        >
          {creating ? "Creating..." : "Create"}
        </button>

        <button
          type="button"
          onClick={() => {
            setOpen(false);
            setName("");
            setError("");
          }}
          disabled={creating}
          className="rounded-md border px-3 py-2 text-sm hover:bg-muted disabled:opacity-50"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}