export default function Loading() {
  return (
    <div role="status" className="wrap flex min-h-[60vh] flex-col items-center justify-center gap-4">
      <div aria-hidden className="h-12 w-12 animate-spin rounded-full border-4 border-blue/20 border-t-red motion-reduce:animate-none" />
      <p className="font-bold text-blue">ஏற்றுகிறது...</p>
    </div>
  )
}