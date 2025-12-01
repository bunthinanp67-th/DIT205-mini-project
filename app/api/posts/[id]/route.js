import { PrismaClient } from '@prisma/client'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../../../lib/auth'

const prisma = new PrismaClient()

export async function GET(req, { params }) {
  const id = Number(params.id)
  const post = await prisma.post.findUnique({ where: { id }, include: { author: true } })
  if (!post) return new Response(JSON.stringify({ error: 'Not found' }), { status: 404 })
  return new Response(JSON.stringify(post))
}

export async function PUT(req, { params }) {
  const id = Number(params.id)
  const body = await req.json()
  const { title, content } = body

  // Simple authorization: require owner
  const session = await getServerSession(authOptions)
  if (!session) return new Response(JSON.stringify({ error: 'Not authenticated' }), { status: 401 })
  const userId = Number(session.user.id)
  const existing = await prisma.post.findUnique({ where: { id } })
  if (!existing) return new Response(JSON.stringify({ error: 'Not found' }), { status: 404 })
  if (existing.authorId !== userId) return new Response(JSON.stringify({ error: 'Forbidden' }), { status: 403 })

  const updated = await prisma.post.update({ where: { id }, data: { title, content } })
  return new Response(JSON.stringify(updated))
}

export async function DELETE(req, { params }) {
  const id = Number(params.id)
  const session = await getServerSession(authOptions)
  if (!session) return new Response(JSON.stringify({ error: 'Not authenticated' }), { status: 401 })
  const userId = Number(session.user.id)
  const existing = await prisma.post.findUnique({ where: { id } })
  if (!existing) return new Response(JSON.stringify({ error: 'Not found' }), { status: 404 })
  if (existing.authorId !== userId) return new Response(JSON.stringify({ error: 'Forbidden' }), { status: 403 })
  await prisma.post.delete({ where: { id } })
  return new Response(JSON.stringify({ ok: true }))
}
