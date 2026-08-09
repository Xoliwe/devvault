"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import DownloadButton from "@/components/files/download-button";
import DeleteButton from "@/components/files/delete-button";
import FileIcon from "@/components/files/file-icon";

type FileItem = {
  id: string;
  name: string;
  size: number;
  mimeType: string;
  createdAt: Date;
};

type FileListProps = {
  files: FileItem[];
};

export default function FileList({ files }: FileListProps) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"date" | "name" | "size">("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const filteredFiles = useMemo(() => {
    const query = search.trim().toLowerCase();

    const matchingFiles = query
      ? files.filter((file) =>
          file.name.toLowerCase().includes(query)
        )
      : files;

    return [...matchingFiles].sort((a, b) => {
      let comparison = 0;

      if (sortBy === "name") {
        comparison = a.name.localeCompare(b.name);
      }

      if (sortBy === "size") {
        comparison = a.size - b.size;
      }

      if (sortBy === "date") {
        comparison =
          new Date(a.createdAt).getTime() -
          new Date(b.createdAt).getTime();
      }

      return sortOrder === "asc" ? comparison : -comparison;
    });
  }, [files, search, sortBy, sortOrder]);

  if (files.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-10 text-center">
        <h3 className="font-medium">No files yet</h3>

        <p className="mt-1 text-sm text-muted-foreground">
          Upload your first file to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="max-w-sm flex-1">
          <Input
            placeholder="Search files..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <select
          value={sortBy}
          onChange={(event) =>
            setSortBy(
              event.target.value as "date" | "name" | "size"
            )
          }
          className="h-10 rounded-md border bg-background px-3 text-sm"
        >
          <option value="date">Date</option>
          <option value="name">Name</option>
          <option value="size">Size</option>
        </select>

        <select
          value={sortOrder}
          onChange={(event) =>
            setSortOrder(event.target.value as "asc" | "desc")
          }
          className="h-10 rounded-md border bg-background px-3 text-sm"
        >
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-lg border">
        <div className="hidden border-b bg-muted/50 px-4 py-3 text-sm font-medium text-muted-foreground md:grid md:grid-cols-[1fr_120px_140px_180px] md:items-center md:gap-4">
          <span>Name</span>
          <span>Size</span>
          <span>Uploaded</span>
          <span className="text-right">Actions</span>
        </div>

        <div className="divide-y">
          {filteredFiles.length === 0 && (
            <div className="p-8 text-center text-sm text-muted-foreground">
              No files match your search.
            </div>
          )}

          {filteredFiles.map((file) => (
            <div
              key={file.id}
              className="flex flex-col gap-3 p-4 md:grid md:grid-cols-[1fr_120px_140px_180px] md:items-center md:gap-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="shrink-0">
                  <FileIcon mimeType={file.mimeType} />
                </div>

                <div className="min-w-0">
                  <p className="truncate font-medium">
                    {file.name}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground md:hidden">
                    {file.mimeType || "Unknown file type"}
                  </p>
                </div>
              </div>

              <p className="text-sm text-muted-foreground">
                {formatFileSize(file.size)}
              </p>

              <p className="text-sm text-muted-foreground">
                {file.createdAt.toLocaleDateString()}
              </p>

              <div className="flex items-center justify-start gap-2 md:justify-end">
                <DownloadButton fileId={file.id} />
                <DeleteButton fileId={file.id} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}