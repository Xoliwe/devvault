import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import FileList from "@/components/files/file-list";

import { syncUser } from "@/lib/auth/sync-user";

import Sidebar from "@/components/dashboard/sidebar";
import Header from "@/components/dashboard/header";
import UploadButton from "@/components/upload/upload-button";

import { prisma } from "@/lib/prisma";

import CreateFolderButton from "@/components/folders/create-folder-button";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const dbUser = await syncUser(user);

  const files = await prisma.file.findMany({
    where: {
      ownerId: dbUser.id,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="flex min-h-screen">
      <Sidebar />

      <section className="flex flex-1 flex-col">
        <Header email={dbUser.email} />

        <div className="flex-1 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">
                My Files
              </h2>

              <p className="mt-2 text-muted-foreground">
                Upload, organize, and manage your files.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <CreateFolderButton />
              <UploadButton />
            </div>
          </div>

          <div className="mt-8">
            <FileList files={files} />
          </div>
        </div>
      </section>
    </main>
  );
}