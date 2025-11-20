import { PrismaClient } from '@prisma/client'
import { PrismaLibSql } from '@prisma/adapter-libsql'
import { createClient } from '@libsql/client'
import bcrypt from 'bcryptjs'

const libsql = createClient({
  url: 'file:./prisma/dev.db',
})

const adapter = new PrismaLibSql(libsql as any)
const prisma = new PrismaClient({ adapter })

async function main() {
  const hashedPassword = await bcrypt.hash('admin123', 10)
  
  await prisma.user.upsert({
    where: { email: 'admin@shop.com' },
    update: {},
    create: {
      email: 'admin@shop.com',
      name: 'Admin',
      password: hashedPassword,
      role: 'admin',
    },
  })

  const products = [
    {
      name: 'هاتف ذكي برو',
      description: 'هاتف ذكي متطور مع كاميرا عالية الدقة وشاشة OLED',
      price: 2999,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
      category: 'إلكترونيات',
      stock: 50,
    },
    {
      name: 'لابتوب جيمنج',
      description: 'لابتوب قوي للألعاب مع معالج i7 وكرت شاشة RTX',
      price: 5499,
      image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500',
      category: 'إلكترونيات',
      stock: 30,
    },
    {
      name: 'سماعات لاسلكية',
      description: 'سماعات بلوتوث مع إلغاء الضوضاء وجودة صوت عالية',
      price: 799,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
      category: 'إكسسوارات',
      stock: 100,
    },
    {
      name: 'ساعة ذكية',
      description: 'ساعة ذكية مع مراقبة الصحة واللياقة البدنية',
      price: 1299,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
      category: 'إكسسوارات',
      stock: 75,
    },
    {
      name: 'كاميرا رقمية',
      description: 'كاميرا احترافية مع عدسات قابلة للتبديل',
      price: 3999,
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500',
      category: 'إلكترونيات',
      stock: 25,
    },
    {
      name: 'تابلت برو',
      description: 'تابلت بشاشة كبيرة مثالي للعمل والترفيه',
      price: 2499,
      image: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=500',
      category: 'إلكترونيات',
      stock: 40,
    },
    {
      name: 'لوحة مفاتيح ميكانيكية',
      description: 'لوحة مفاتيح للألعاب مع إضاءة RGB',
      price: 499,
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500',
      category: 'إكسسوارات',
      stock: 60,
    },
    {
      name: 'ماوس جيمنج',
      description: 'ماوس احترافي للألعاب مع DPI قابل للتعديل',
      price: 299,
      image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
      category: 'إكسسوارات',
      stock: 80,
    },
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { id: product.name },
      update: {},
      create: product,
    })
  }

  console.log('✅ تم إضافة البيانات الأولية بنجاح')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
