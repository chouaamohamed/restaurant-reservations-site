import fs from "fs"
import path from "path"

export interface Article {
  title: string
  slug: string
  content: string
  createdAt: string
}

const filePath = path.join(process.cwd(), "data/reservations.json")

export function getAllArticles(): Article[] {
  if (!fs.existsSync(filePath)) return []
  return JSON.parse(fs.readFileSync(filePath, "utf-8"))
}

export function saveArticles(articles: Article[]) {
  fs.writeFileSync(filePath, JSON.stringify(articles, null, 2))
}