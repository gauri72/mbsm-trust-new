import { readFile } from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"
import { ARTICLES } from "../_data/articles"
import { getArticle } from "../_data/articleUtils"

// The link preview of an article (WhatsApp and others) shows the article's own picture; page.js points its
// og:image here. The pictures are WebP, which WhatsApp does not reliably preview, so each is served as a JPEG,
// made when the site is built.
export const generateStaticParams = () => ARTICLES.map((article) => ({ id: String(article.id) }))
export const size = { width: 800, height: 800 }
export const contentType = "image/jpeg"

export default async function Image({ params }) {
    const article = getArticle((await params).id)
    const file = await readFile(path.join(process.cwd(), "public", article.image))
    const jpeg = await sharp(file).resize(size.width, size.height, { fit: "cover" }).jpeg({ quality: 80, mozjpeg: true }).toBuffer()
    return new Response(jpeg, { headers: { "Content-Type": contentType } })
}
