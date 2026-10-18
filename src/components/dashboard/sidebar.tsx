export default function Sidebar() {
  return (
    <aside className="w-64 border-r p-6">
      <h2 className="mb-8 text-xl font-bold">
        DevVault
      </h2>

      <nav className="space-y-3">
        <div className="cursor-pointer rounded-md p-2 hover:bg-muted">
          My Files
        </div>

        <div className="cursor-pointer rounded-md p-2 hover:bg-muted">
          Starred
        </div>

        <div className="cursor-pointer rounded-md p-2 hover:bg-muted">
          Shared
        </div>

        <div className="cursor-pointer rounded-md p-2 hover:bg-muted">
          Settings
        </div>
      </nav>
    </aside>
  );
}