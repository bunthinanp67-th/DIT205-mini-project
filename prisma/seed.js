const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')
const prisma = new PrismaClient()

async function main() {
  const hashed = await bcrypt.hash('password123', 10)
  const user = await prisma.user.upsert({
    where: { email: 'alice@example.com' },
    update: {},
    create: { name: 'Alice', email: 'alice@example.com', password: hashed }
  })

  await prisma.post.create({
    data: {
      title: 'Welcome to your blog',
      content: 'This is an example post created by seed script.',
      published: true,
      authorId: user.id
    }
  })
  console.log('Seed done')
}

main().catch(e => {
  console.error(e)
  process.exit(1)
}).finally(async () => {
  await prisma.$disconnect()
})
