import { NextResponse } from "next/server"
import { getAllArticles, saveArticles } from "@/lib/reservations"

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const article = getAllArticles().find(a => a.slug === slug)
  return NextResponse.json(article)
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const updated = await req.json()

  const articles = getAllArticles().map(a =>
    a.slug === slug ? updated : a
  )

  saveArticles(articles)
  return NextResponse.json(updated)
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const articles = getAllArticles().filter(a => a.slug !== slug)
  saveArticles(articles)
  return NextResponse.json({ success: true })
}
