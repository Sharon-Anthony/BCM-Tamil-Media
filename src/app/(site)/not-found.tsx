import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <p className="font-display text-8xl font-black text-red">404</p>
      <h1 className="mt-4 text-3xl font-black text-blue">இந்தப் பக்கம் கிடைக்கவில்லை</h1>
      <p className="mt-2 text-mute">இணைப்பு தவறாக இருக்கலாம் அல்லது பக்கம் நீக்கப்பட்டிருக்கலாம்.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/" className="bg-blue px-6 py-2.5 font-bold text-white hover:bg-blue-2">முகப்புக்குச் செல்</Link>
        <Link href="/news" className="border border-blue px-6 py-2.5 font-bold text-blue hover:bg-blue hover:text-white">செய்திகளைப் பார்</Link>
      </div>
    </div>
  )
}
