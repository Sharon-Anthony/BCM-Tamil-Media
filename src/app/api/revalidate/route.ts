import { revalidateTag } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'
import { parseBody } from 'next-sanity/webhook'

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET
  if (!secret) return NextResponse.json({ message: 'SANITY_REVALIDATE_SECRET is not set' }, { status: 500 })
  try {
    const { isValidSignature, body } = await parseBody<{ _type?: string }>(req, secret)
    if (!isValidSignature) return NextResponse.json({ message: 'Invalid signature' }, { status: 401 })
    revalidateTag('sanity')
    return NextResponse.json({ revalidated: true, type: body?._type ?? null })
  } catch (err: any) {
    return NextResponse.json({ message: err?.message ?? 'Error' }, { status: 500 })
  }
}
