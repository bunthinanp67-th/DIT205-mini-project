import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET() {
  const posts = await prisma.post.findMany({ include: { author: true }, orderBy: { createdAt: 'desc' } })
  return new Response(JSON.stringify(posts))
}

export async function POST(req) {
  const body = await req.json()
  const { title, content, authorId } = body
  if (!title || !authorId) return new Response(JSON.stringify({ error: 'Missing fields' }), { status: 400 })
  const post = await prisma.post.create({ data: { title, content, authorId: Number(authorId) } })
  return new Response(JSON.stringify(post), { status: 201 })
}
