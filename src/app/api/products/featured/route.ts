import { NextResponse } from 'next/server'
// Importe o seu arquivo ou objeto de dados JSON aqui
import data from '../data.json' 

export async function GET() {
  await new Promise(resolve => setTimeout(resolve, 1000)) 


  const featuredProducts = data.products.filter(product => product.featured === true)

  return NextResponse.json(featuredProducts)
}
