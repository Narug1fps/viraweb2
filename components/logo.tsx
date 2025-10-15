export function Logo({ className }: { className?: string }) {
  return (
    <span className={`text-xl font-bold ${className || ""}`}>
      <span style={{ color: "#3396D3" }}>Vira</span>
      <span style={{ color: "#FFD400" }}>Web</span>
    </span>
  )
}
