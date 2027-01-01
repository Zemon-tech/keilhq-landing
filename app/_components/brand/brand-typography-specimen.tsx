export function BrandTypographySpecimen() {
  const typefaces = [
    { name: "DM Sans", use: "Headlines and brand communications", font: "font-display" },
    { name: "Inter", use: "Product interfaces and body text", font: "font-sans" },
  ];

  return (
    <div className="space-y-6">
      <h2 className="type-h3">Typography</h2>
      <div className="grid gap-4 lg:grid-cols-2">
        {typefaces.map((face) => (
          <article key={face.name} className="min-w-0 rounded-lg border border-border bg-card p-6 sm:p-8">
            <h3 className={`${face.font} text-3xl font-medium tracking-tight`}>{face.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{face.use}</p>
            <div className={`${face.font} mt-8 space-y-2 break-all border-t border-border pt-6 text-xl tracking-tight sm:text-2xl`}>
              <p>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
              <p>abcdefghijklmnopqrstuvwxyz</p>
              <p>0123456789</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
