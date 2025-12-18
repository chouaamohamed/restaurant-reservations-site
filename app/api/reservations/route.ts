import { NextResponse } from "next/server"
import { getAllArticles, saveArticles } from "@/lib/reservations"

export async function GET() {
  return NextResponse.json(getAllArticles())
}

export async function POST(req: Request) {
  const article = await req.json()
  const articles = getAllArticles()
  articles.push(article)
  saveArticles(articles)
  return NextResponse.json(article)
}
