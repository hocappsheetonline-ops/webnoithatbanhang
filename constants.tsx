
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Nordic Grey 3-Seater Sofa',
    price: 12500000,
    oldPrice: 15000000,
    description: 'Experience the perfect blend of style and comfort with our Nordic Grey 3-Seater Sofa. Designed with clean lines and a minimalist aesthetic, this piece fits seamlessly into any modern living space.',
    category: 'Sofas',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAF9FJTuVdeUax_cRk4YP9Msxpspzr3JnswtIiPzSh0YU9Q_Ie9qa-cgZ3SVi56l2iDoNerlNQwwrP19Z4WaIyHPRFOAhHIL6Reh-E5XGT7TUzc8bk_DW5rMb_c4pfQFDhIsIohpM_N8AZMGLlytg324a31qxeIcz5539BhTLxnDQ98yLWc2XsMvFcFsx5OZaYprd-brhV4ZYWIYBOkfbKFaiWCO4FCzXmK15NCibc-xd2VtbyWQbNTNcnU161xTlz7PMJwqyjN4T5G',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAF9FJTuVdeUax_cRk4YP9Msxpspzr3JnswtIiPzSh0YU9Q_Ie9qa-cgZ3SVi56l2iDoNerlNQwwrP19Z4WaIyHPRFOAhHIL6Reh-E5XGT7TUzc8bk_DW5rMb_c4pfQFDhIsIohpM_N8AZMGLlytg324a31qxeIcz5539BhTLxnDQ98yLWc2XsMvFcFsx5OZaYprd-brhV4ZYWIYBOkfbKFaiWCO4FCzXmK15NCibc-xd2VtbyWQbNTNcnU161xTlz7PMJwqyjN4T5G',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDU6GI7j9hwTOxX7aqctv_JbDEmewLEjT1trpRT-_dYTcXTdQdCMUFaof9VTx4CRrO3ctsjZ-p7349GjL_GLWAZ-X4EPZemWAJ-wIL2410kM5VYktIUoyRv0zm3Q9mxY7ocwEjIeiMhv-l0FOwfjyOW6raUnKTUBLWXEg8jzU7v0z-APNjSqZ4YQS5UzcUOv90-gM6SZAs_euzYK5eIUMwSgOAluG6LQDSKRoGmKNoT_yr-G3Kn2R1Po3cHSIrVzFt6cNMOs2KJuoyL',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAfQQ0vGtmRsDf_urw5wYjKOn9mWV1hjDOmwZE_UJJSgcjHqXTPn3zn6ngkdOCfIBPx1wOddPAlweznLWVJvSFBIL9YTjUmzNPvK8qKbezvFyC86q9jC0KUidi1D3kDrK3zJqx5R4k4FDxcuWMp4_r4HA3QWwL1qelqChg0NKyn4MfMC2z7VgiqdAMTKDf8iu1HCmaQXaijAThPPr7OZdVVaWqQnY_31jMxGPSsk3N4JxQQ2-luicjtEmtjBNekw3J2iMuUeha-L7Sp'
    ],
    rating: 4.5,
    reviews: 128,
    specs: {
      dimensions: '220 x 95 x 85 cm',
      material: 'Solid Oak & 100% Polyester',
      features: ['High-density foam', 'Stain-resistant', 'Eco-friendly wood']
    },
    colors: ['Charcoal Grey', 'Light Grey', 'Navy Blue', 'Cognac'],
    sizes: ['2-Seater', '3-Seater', 'L-Shape']
  },
  {
    id: '2',
    name: 'Emerald Green Velvet Sofa',
    price: 15000000,
    // Added missing description
    description: 'A luxurious emerald green velvet sofa that adds a touch of elegance and comfort to any room, featuring premium upholstery and sturdy construction.',
    category: 'Sofas',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeg8n2VwLF__DBXq5ZPEscKNZakFk8QklnGNR00U_LnJS9BqH6nG-QJYBO2ruq7E415hjH4HzFkW0sT6HySaEy-VQAEziPrYh7NYEg_NRfQgL8hZeLhS7FTn7ZP8KkoALFAypaYQUqPRdgiQq_bnQQuKX3sIvjH0iUqMMbWtlLKPqNdoae_MQtndsCKly6k-KO66RO-S0cNEL8RjjlJt-m43qZDYxvwHUx_QxwhKf7Nk7Yh0qNCMsnfIf137lpvggms9kEF4hYEYH2',
    gallery: [],
    rating: 4.8,
    reviews: 120,
    specs: { dimensions: '200x90x85', material: 'Velvet', features: [] },
    colors: ['Emerald'],
    sizes: ['3-Seater']
  },
  {
    id: '3',
    name: 'Oak Coffee Table',
    price: 3500000,
    // Added missing description
    description: 'Crafted from solid oak, this coffee table features a minimalist design that complements any modern interior with its natural texture and durable build.',
    category: 'Tables',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZyPkCLXvr_VI4ONreQb0CshPJGM5pgCvbqRCr5E8Mht_FhW_d-unyjaNc6IlpVcPA-WGgXDdoRI477miFMhu0zhDkEhHDe96gxZDDMfIIlvr22LPXY3BeOgF5v5vhaYd-dNpUqUZYi-CPKwMtWQYPnzlkxtJgVAi-ULDTry2PjPVr8r6KLad2uFnnK_cKvn0gljfodYXufSezm1NESuoP-NRzfmuJ3hzUiCBkFHQQswOiX_pQGS4DhksRLXmwe4-JZPVZZ0mZtrC4',
    gallery: [],
    rating: 4.7,
    reviews: 89,
    specs: { dimensions: '110x60x45', material: 'Solid Oak', features: [] },
    colors: ['Natural'],
    sizes: ['Standard']
  },
  {
    id: '4',
    name: 'Arc Floor Lamp',
    price: 2100000,
    // Added missing description
    description: 'A stylish arc floor lamp with a brushed steel finish, perfect for providing ambient lighting in your living area with its elegant curve.',
    category: 'Lighting',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmqLYKc29qSIH5H3-rPmRA_tps9PXfCWu-Kftt2ajz0eXAdYjjdweBHeW_e9-keNoOj-IDHPNd8NhtJOwQF7MO9-j9T84z6k5N60_Ca1ibn4HQfkF5fAC0LlqVnrGk22yJMFVQPKtRnOJbTP7mZ_ZOU6JHeKmc4tGUqkLyyTjwCsM_kd0Dii8ylPjjIvfs3UMldQep0YZY_EBv999y3PDGytLbx_V92NVURPfqdkyuz_EENeV5H9Af3dEWF0gdUAVtLFWUrNql0NF5',
    gallery: [],
    rating: 4.9,
    reviews: 42,
    specs: { dimensions: '180cm height', material: 'Brushed Steel', features: [] },
    colors: ['Steel'],
    sizes: ['One Size']
  }
];
