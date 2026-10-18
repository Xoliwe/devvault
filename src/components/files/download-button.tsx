"use client";

import { useState } from "react";
import { getDownloadUrl } from "@/app/actions/download-file";

type DownloadButtonProps = {
  fileId: string;
};

export default function DownloadButton({
  fileId,
}: DownloadButtonProps) {
  const [downloading, setDownloading] = useState(false);

  async function handleDownload() {
    setDownloading(true);

    try {
      const {url, name} = await getDownloadUrl(fileId);

      window.location.href = url;
    } catch (error) {
      console.error("Download failed:", error);
    } finally {
      setDownloading(false);
    }
  }

  return (
    <button
      onClick={handleDownload}
      disabled={downloading}
      className="rounded-md border px-3 py-1.5 text-sm disabled:opacity-50"
    >
      {downloading ? "Downloading..." : "Download"}
    </button>
  );
}