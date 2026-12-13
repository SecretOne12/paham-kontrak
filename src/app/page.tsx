export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16">
      <div className="space-y-4">
        <span className="inline-block rounded-full border px-3 py-1 text-xs font-medium">
          PahamKontrak · EN / ID
        </span>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Understand Indonesian rental agreements in plain language.
        </h1>
        <p className="text-base text-muted-foreground">
          Pahami perjanjian sewa kos atau kontrakan tanpa bingung istilah hukum.
          Upload a PDF or photo of your contract to get a plain-language summary,
          key dates and amounts, risk alerts, and line-cited Q&amp;A.
        </p>
        <p className="rounded-lg border bg-muted/40 p-4 text-sm text-muted-foreground">
          Phase 0 scaffold live. Next up: document upload and line-by-line
          extraction.
        </p>
      </div>
    </main>
  );
}