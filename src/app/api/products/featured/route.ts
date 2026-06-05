import { NextResponse } from 'next/server'
// Importe o seu arquivo ou objeto de dados JSON aqui
import data from '../data.json' 

export async function GET() {
  // Filtra trazendo apenas os produtos que possuem featured igual a true
  const featuredProducts = data.products.filter(product => product.featured === true)

  return NextResponse.json(featuredProducts)
}
