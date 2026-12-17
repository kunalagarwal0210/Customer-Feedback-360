import { ShellChrome } from "./ShellChrome";

export default function ShellLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: "100dvh", display: "flex", flexDirection: "column" }}>
      <ShellChrome />
      <main style={{ flex: 1, padding: "1.75rem 1.25rem", maxWidth: "72rem", width: "100%", margin: "0 auto" }}>
        {children}
      </main>
    </div>
  );
}
