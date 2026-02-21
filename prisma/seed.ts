/**
 * Basilica Web — Seed de Base de Datos
 * =====================================
 * Inserta datos iniciales: categorías, productos demo, alergias,
 * usuario admin, configuración de tienda, y knowledge base del chatbot.
 *
 * Uso: npm run db:seed
 */

import { PrismaClient } from "../src/generated/prisma";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Sembrando la base de datos de Basilica...\n");

  // ── 1. Usuario Admin ──────────────────────
  const adminPassword = await hash("Admin2026!", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@basilica.pe" },
    update: {},
    create: {
      email: "admin@basilica.pe",
      name: "Administrador Basilica",
      passwordHash: adminPassword,
      role: "ADMIN",
      emailVerified: new Date(),
    },
  });
  console.log(`✅ Admin creado: ${admin.email}`);

  // ── 2. Alergias comunes ───────────────────
  const allergiesData = [
    { name: "Gluten", description: "Proteína presente en trigo, cebada y centeno", icon: "🌾" },
    { name: "Lactosa", description: "Azúcar presente en la leche y derivados lácteos", icon: "🥛" },
    { name: "Frutos secos", description: "Incluye nueces, almendras, avellanas, pistachos", icon: "🥜" },
    { name: "Huevo", description: "Proteínas de huevo de gallina", icon: "🥚" },
    { name: "Soja", description: "Proteína de soja y derivados", icon: "🫘" },
    { name: "Maní", description: "Cacahuete y derivados", icon: "🥜" },
    { name: "Mariscos", description: "Crustáceos y moluscos", icon: "🦐" },
    { name: "Frutas cítricas", description: "Naranja, limón, mandarina y similares", icon: "🍊" },
  ];

  for (const allergy of allergiesData) {
    await prisma.allergy.upsert({
      where: { name: allergy.name },
      update: {},
      create: allergy,
    });
  }
  console.log(`✅ ${allergiesData.length} alergias creadas`);

  // ── 3. Categorías ─────────────────────────
  const categories = [
    {
      name: "Tortas y Pasteles",
      slug: "tortas-y-pasteles",
      description: "Tortas artesanales para toda ocasión, desde clásicas hasta personalizadas",
      order: 1,
      metaTitle: "Tortas y Pasteles Artesanales | Basilica Cafetería Lima",
      metaDescription: "Descubre nuestras tortas artesanales: chocolate, tres leches, red velvet y más. Pedidos online con envío en Lima.",
    },
    {
      name: "Panes Artesanales",
      slug: "panes-artesanales",
      description: "Panes de masa madre, integrales y especiales horneados diariamente",
      order: 2,
      metaTitle: "Panes Artesanales de Masa Madre | Basilica Cafetería Lima",
      metaDescription: "Pan artesanal horneado diariamente: masa madre, integral, ciabatta y más. Recógelo fresco o pide delivery en Lima.",
    },
    {
      name: "Café y Bebidas",
      slug: "cafe-y-bebidas",
      description: "Café de especialidad, infusiones y bebidas frías preparadas con ingredientes premium",
      order: 3,
      metaTitle: "Café de Especialidad y Bebidas | Basilica Cafetería Lima",
      metaDescription: "Café de especialidad, lattes, infusiones artesanales y bebidas frías. Ven a disfrutar o pide para llevar.",
    },
    {
      name: "Bocaditos y Snacks",
      slug: "bocaditos-y-snacks",
      description: "Bocaditos dulces y salados perfectos para compartir o acompañar tu café",
      order: 4,
      metaTitle: "Bocaditos y Snacks | Basilica Cafetería Lima",
      metaDescription: "Bocaditos artesanales dulces y salados: alfajores, empanadas, quiches y más. Perfectos para eventos y reuniones.",
    },
    {
      name: "Catering y Eventos",
      slug: "catering-y-eventos",
      description: "Servicio de catering para bodas, cumpleaños, eventos corporativos y celebraciones",
      order: 5,
      metaTitle: "Catering para Eventos | Basilica Cafetería Lima",
      metaDescription: "Servicio de catering artesanal para bodas, cumpleaños y eventos corporativos en Lima. Cotiza sin compromiso.",
    },
    {
      name: "Productos Personalizados",
      slug: "productos-personalizados",
      description: "Tortas y productos diseñados a medida según tus especificaciones",
      order: 6,
      metaTitle: "Tortas Personalizadas a Medida | Basilica Cafetería Lima",
      metaDescription: "Diseñamos tu torta ideal: temáticas, bodas, corporativas. Cuéntanos tu idea y la hacemos realidad.",
    },
  ];

  const createdCategories: Record<string, string> = {};
  for (const cat of categories) {
    const created = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
    createdCategories[cat.slug] = created.id;
  }
  console.log(`✅ ${categories.length} categorías creadas`);

  // ── 4. Productos demo ─────────────────────
  const products = [
    // Tortas
    {
      name: "Torta de Chocolate Clásica",
      slug: "torta-de-chocolate-clasica",
      description: "Nuestra torta insignia: tres capas de bizcocho de chocolate húmedo con ganache de chocolate belga. Decorada con virutas de chocolate y frutos rojos frescos. Perfecta para cumpleaños y celebraciones.",
      shortDescription: "Tres capas de chocolate con ganache belga",
      basePrice: 85.00,
      categoryId: createdCategories["tortas-y-pasteles"],
      isFeatured: true,
      isCustomizable: true,
      preparationTime: 240,
      weight: 1500,
      tags: ["chocolate", "cumpleaños", "clásica", "ganache"],
      metaTitle: "Torta de Chocolate Clásica | Basilica",
      metaDescription: "Torta de chocolate con ganache belga. 3 capas húmedas. Pide online con delivery en Lima. Desde S/85.",
    },
    {
      name: "Torta Tres Leches",
      slug: "torta-tres-leches",
      description: "Bizcocho esponjoso bañado en la mezcla perfecta de tres leches: condensada, evaporada y crema de leche. Coronada con merengue italiano y canela. Un clásico peruano.",
      shortDescription: "Bizcocho bañado en tres leches con merengue",
      basePrice: 75.00,
      categoryId: createdCategories["tortas-y-pasteles"],
      isFeatured: true,
      preparationTime: 180,
      weight: 1200,
      tags: ["tres leches", "peruano", "merengue", "clásica"],
      metaTitle: "Torta Tres Leches Artesanal | Basilica",
      metaDescription: "Auténtica torta tres leches con merengue italiano. Receta artesanal. Pedidos online en Lima desde S/75.",
    },
    {
      name: "Red Velvet con Cream Cheese",
      slug: "red-velvet-cream-cheese",
      description: "Elegante torta red velvet de tonos rojizos intensos con suave frosting de queso crema Philadelphia. Decorada con pétalos de rosa comestibles.",
      shortDescription: "Red velvet con frosting de queso crema",
      basePrice: 95.00,
      categoryId: createdCategories["tortas-y-pasteles"],
      isFeatured: true,
      isCustomizable: true,
      preparationTime: 240,
      weight: 1400,
      tags: ["red velvet", "queso crema", "elegante", "bodas"],
      metaTitle: "Red Velvet con Cream Cheese | Basilica",
      metaDescription: "Torta Red Velvet con cream cheese frosting. Ideal para bodas y celebraciones. Delivery en Lima.",
    },
    // Panes
    {
      name: "Pan de Masa Madre Natural",
      slug: "pan-masa-madre-natural",
      description: "Pan artesanal elaborado con masa madre de 10 años de cultivo. Fermentación lenta de 24 horas para lograr una corteza crujiente y miga alveolada. Sin aditivos ni conservantes.",
      shortDescription: "Fermentación lenta 24h, corteza crujiente",
      basePrice: 18.00,
      categoryId: createdCategories["panes-artesanales"],
      isFeatured: true,
      preparationTime: 1440,
      weight: 500,
      tags: ["masa madre", "artesanal", "sin aditivos", "fermentación"],
      metaTitle: "Pan de Masa Madre Artesanal | Basilica",
      metaDescription: "Pan de masa madre con fermentación lenta de 24h. Sin conservantes. Horneado diariamente. Recojo o delivery.",
    },
    {
      name: "Ciabatta con Aceitunas",
      slug: "ciabatta-aceitunas",
      description: "Pan ciabatta italiano con aceitunas negras de Tacna y romero fresco. Corteza dorada y crujiente, interior suave y aromático.",
      shortDescription: "Ciabatta italiana con aceitunas y romero",
      basePrice: 12.00,
      categoryId: createdCategories["panes-artesanales"],
      preparationTime: 180,
      weight: 350,
      tags: ["ciabatta", "aceitunas", "italiano", "romero"],
      metaTitle: "Ciabatta con Aceitunas | Basilica",
      metaDescription: "Ciabatta artesanal con aceitunas negras y romero. Horneado diariamente en Basilica.",
    },
    // Café y Bebidas
    {
      name: "Café Latte de Especialidad",
      slug: "cafe-latte-especialidad",
      description: "Espresso doble de café de especialidad de Cusco con leche texturizada. Arte latte incluido. Opción con leche de almendras o avena.",
      shortDescription: "Espresso doble con leche texturizada",
      basePrice: 14.00,
      categoryId: createdCategories["cafe-y-bebidas"],
      isFeatured: true,
      preparationTime: 5,
      tags: ["café", "latte", "especialidad", "cusco"],
      metaTitle: "Café Latte de Especialidad | Basilica",
      metaDescription: "Café latte con granos de especialidad de Cusco. Leche texturizada con arte latte. Pruébalo en Basilica.",
    },
    {
      name: "Matcha Latte",
      slug: "matcha-latte",
      description: "Matcha ceremonial japonés batido a mano con leche de tu elección. Opción caliente o helado. Sin azúcar añadida.",
      shortDescription: "Matcha ceremonial con leche texturizada",
      basePrice: 16.00,
      categoryId: createdCategories["cafe-y-bebidas"],
      preparationTime: 5,
      tags: ["matcha", "latte", "japonés", "saludable"],
      metaTitle: "Matcha Latte Ceremonial | Basilica",
      metaDescription: "Matcha latte ceremonial japonés. Caliente o frío. Sin azúcar añadida. Disponible en Basilica.",
    },
    // Bocaditos
    {
      name: "Alfajores de Maicena (Caja x6)",
      slug: "alfajores-maicena-caja-6",
      description: "Seis alfajores de maicena con manjar blanco artesanal. Espolvoreados con azúcar impalpable. Ideales para regalo o compartir.",
      shortDescription: "6 alfajores con manjar blanco artesanal",
      basePrice: 24.00,
      categoryId: createdCategories["bocaditos-y-snacks"],
      isFeatured: true,
      preparationTime: 60,
      weight: 300,
      tags: ["alfajores", "manjar blanco", "regalo", "peruano"],
      metaTitle: "Alfajores de Maicena Artesanales | Basilica",
      metaDescription: "Caja de 6 alfajores artesanales con manjar blanco. Perfectos para regalar. Pedidos online en Lima.",
    },
    {
      name: "Empanadas Mixtas (Caja x4)",
      slug: "empanadas-mixtas-caja-4",
      description: "Cuatro empanadas al horno: 2 de carne mechada y 2 de queso con champiñones. Masa crocante y relleno generoso.",
      shortDescription: "4 empanadas: carne mechada y queso",
      basePrice: 22.00,
      categoryId: createdCategories["bocaditos-y-snacks"],
      preparationTime: 45,
      weight: 400,
      tags: ["empanadas", "carne", "queso", "salado"],
      metaTitle: "Empanadas Artesanales | Basilica",
      metaDescription: "Caja de 4 empanadas artesanales al horno. Carne mechada y queso. Delivery en Lima.",
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });
  }
  console.log(`✅ ${products.length} productos demo creados`);

  // ── 5. Variantes de ejemplo ───────────────
  const tortaChocolate = await prisma.product.findUnique({
    where: { slug: "torta-de-chocolate-clasica" },
  });

  if (tortaChocolate) {
    const variants = [
      { name: "Porción individual", sku: "TCC-POR", price: 15.00, stock: 20, weight: 150 },
      { name: "Medio kilogramo", sku: "TCC-500", price: 45.00, stock: 10, weight: 500 },
      { name: "1 kilogramo", sku: "TCC-1KG", price: 85.00, stock: 8, weight: 1000 },
      { name: "2 kilogramos", sku: "TCC-2KG", price: 160.00, stock: 5, weight: 2000 },
    ];

    for (const variant of variants) {
      await prisma.productVariant.upsert({
        where: { sku: variant.sku },
        update: {},
        create: { ...variant, productId: tortaChocolate.id },
      });
    }
    console.log("✅ Variantes de Torta de Chocolate creadas");
  }

  // ── 6. Configuración de la tienda ────────
  await prisma.storeConfig.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      storeName: "Basilica",
      phone: "+51 999 999 999",
      email: "hola@basilica.pe",
      address: "Av. La Molina 1234, La Molina, Lima",
      schedule: {
        lunes: "7:00 - 21:00",
        martes: "7:00 - 21:00",
        miercoles: "7:00 - 21:00",
        jueves: "7:00 - 21:00",
        viernes: "7:00 - 22:00",
        sabado: "8:00 - 22:00",
        domingo: "8:00 - 20:00",
      },
      socialMedia: {
        instagram: "https://instagram.com/basilica.pe",
        facebook: "https://facebook.com/basilica.pe",
        tiktok: "https://tiktok.com/@basilica.pe",
        whatsapp: "https://wa.me/51999999999",
      },
      deliveryZones: [
        "La Molina", "Surco", "San Borja", "Miraflores",
        "San Isidro", "Barranco", "Surquillo", "Ate",
      ],
      deliveryFee: 8.00,
      freeDeliveryFrom: 80.00,
      currency: "PEN",
    },
  });
  console.log("✅ Configuración de tienda creada");

  // ── 7. Knowledge Base del Chatbot ────────
  const knowledgeBase = [
    {
      question: "¿Cuáles son los horarios de atención?",
      answer: "Nuestros horarios son: Lunes a Jueves de 7:00am a 9:00pm, Viernes de 7:00am a 10:00pm, Sábado de 8:00am a 10:00pm, y Domingo de 8:00am a 8:00pm.",
      category: "horarios",
    },
    {
      question: "¿Hacen delivery? ¿Cuánto cuesta el envío?",
      answer: "¡Sí! Hacemos delivery en La Molina, Surco, San Borja, Miraflores, San Isidro, Barranco, Surquillo y Ate. El envío cuesta S/8.00 y es GRATIS en pedidos mayores a S/80.00.",
      category: "delivery",
    },
    {
      question: "¿Qué métodos de pago aceptan?",
      answer: "Aceptamos tarjeta de crédito/débito (Visa, Mastercard, Diners), Yape, transferencia bancaria BCP/Interbank, y efectivo al recoger en tienda.",
      category: "pagos",
    },
    {
      question: "¿Puedo personalizar una torta?",
      answer: "¡Por supuesto! Ofrecemos tortas personalizadas para cumpleaños, bodas, baby showers y eventos corporativos. Puedes elegir sabor, tamaño, decoración y mensaje. Contáctanos por WhatsApp o llena nuestro formulario de cotización.",
      category: "productos",
    },
    {
      question: "¿Con cuánta anticipación debo hacer un pedido especial?",
      answer: "Para tortas personalizadas recomendamos pedir con al menos 48 horas de anticipación. Para catering de eventos, lo ideal es contactarnos con 1-2 semanas de anticipación.",
      category: "pedidos",
    },
    {
      question: "¿Tienen opciones para alérgicos o intolerantes?",
      answer: "Sí, tenemos opciones sin gluten, sin lactosa y sin frutos secos. Además, cada producto tiene marcados sus alérgenos. Si tienes alguna alergia, regístrala en tu perfil y te alertaremos automáticamente.",
      category: "productos",
    },
    {
      question: "¿Dónde están ubicados?",
      answer: "Estamos en Av. La Molina 1234, La Molina, Lima. Puedes visitarnos para disfrutar en el local o recoger tu pedido.",
      category: "ubicacion",
    },
    {
      question: "¿Cómo hago una cotización para un evento?",
      answer: "Puedes cotizar directamente en nuestra web en la sección 'Cotización', o escribirnos por WhatsApp. Cuéntanos el tipo de evento, fecha, cantidad de invitados y tus preferencias, ¡y te enviaremos una propuesta personalizada!",
      category: "cotizaciones",
    },
  ];

  for (const kb of knowledgeBase) {
    await prisma.chatbotKnowledge.create({ data: kb });
  }
  console.log(`✅ ${knowledgeBase.length} entradas de knowledge base creadas`);

  // ── 8. Banner de ejemplo ─────────────────
  await prisma.banner.create({
    data: {
      title: "Tortas artesanales para toda ocasión",
      subtitle: "Hechas con amor y los mejores ingredientes. Pide online con delivery gratis en pedidos +S/80",
      image: "/images/hero-banner.jpg",
      link: "/productos",
      position: "HOME_HERO",
      isActive: true,
      order: 1,
    },
  });
  console.log("✅ Banner de ejemplo creado");

  // ── 9. Cupón de bienvenida ───────────────
  await prisma.coupon.create({
    data: {
      code: "BIENVENIDO10",
      discountType: "PERCENTAGE",
      discountValue: 10.00,
      minOrderAmount: 50.00,
      maxUses: 1000,
      validFrom: new Date(),
      validUntil: new Date("2027-12-31"),
      isActive: true,
    },
  });
  console.log("✅ Cupón BIENVENIDO10 creado");

  console.log("\n🎉 ¡Seed completado exitosamente!");
}

main()
  .catch((e) => {
    console.error("❌ Error en seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
