// A marked, empty spot for a photo or screenshot that hasn't arrived yet.
// Replace each one with a real <img> before launch.
export default function PhotoSpot({ what }: { what: string }) {
  return (
    <div className="photo-spot">
      <span className="todo">Placeholder: {what}</span>
    </div>
  )
}
