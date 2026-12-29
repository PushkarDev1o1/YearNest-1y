/** The full-width page container every YearNest page sits in. */
export function AppFrame({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-dvh w-full bg-chrome">
      <div className="yn-fade min-h-dvh w-full overflow-hidden bg-chrome">
        {children}
      </div>
    </main>
  )
}
