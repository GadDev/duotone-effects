import ImageEditor from "@/components/ImageEditor";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-black">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto flex items-center gap-3 px-6 py-3">
          {/* Logo swatch */}
          <div
            className="h-7 w-7 rounded-lg shadow-sm"
            style={{
              background: "linear-gradient(135deg, #1e1b4b, #818cf8)",
            }}
          />
          <h1 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Duotone Filters
          </h1>
        </div>
      </header>

      <main className="flex-1">
        <ImageEditor />
      </main>

      <footer className="border-t border-zinc-200 bg-white py-4 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-500">
        Duotone Filters &mdash; Upload, filter, download.
      </footer>
    </div>
  );
}
