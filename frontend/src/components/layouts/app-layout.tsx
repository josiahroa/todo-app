export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-[800px] m-auto border border-border rounded-lg p-4 mt-10">
      {children}
    </div>
  )
}
