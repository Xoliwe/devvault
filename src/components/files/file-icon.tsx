import {
  File,
  FileArchive,
  FileCode,
  FileImage,
  FileText,
  FileVideo,
} from "lucide-react";

type FileIconProps = {
  mimeType: string;
};

export default function FileIcon({ mimeType }: FileIconProps) {
  if (mimeType.startsWith("image/")) {
    return <FileImage className="h-5 w-5" />;
  }

  if (mimeType.startsWith("video/")) {
    return <FileVideo className="h-5 w-5" />;
  }

  if (
    mimeType === "application/pdf" ||
    mimeType.startsWith("text/")
  ) {
    return <FileText className="h-5 w-5" />;
  }

  if (
    mimeType.includes("zip") ||
    mimeType.includes("compressed") ||
    mimeType.includes("archive")
  ) {
    return <FileArchive className="h-5 w-5" />;
  }

  if (
    mimeType.includes("javascript") ||
    mimeType.includes("typescript") ||
    mimeType.includes("json") ||
    mimeType.includes("html") ||
    mimeType.includes("css")
  ) {
    return <FileCode className="h-5 w-5" />;
  }

  return <File className="h-5 w-5" />;
}