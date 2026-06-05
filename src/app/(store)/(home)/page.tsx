import Link from "next/link";
import Image from "next/image";
import { api } from "../../search/data/api";
import { Product } from "../../search/data/types/products";

async function getFeaturedProducts(): Promise<Product[]> {
  const response = await api('/products/featured')

  if (!response.ok) {
    throw new Error('Falha ao carregar os produtos em destaque.')
  }

  const products = await response.json()
  return products
}

export const metadata = {
  title: "Home",
}

export default async function Home() {
  const products = await getFeaturedProducts()

  if (!products || products.length === 0) {
    return <div className="text-zinc-400 p-8">Nenhum produto em destaque encontrado.</div>
  }

  const [highlightsProducts, ...otherProducts] = products

  return (
    <div className="grid max-h-215 grid-cols-9 grid-rows-6 gap-6">
      {/* Produto Principal em Destaque */}
      <Link
        href={`/products/${highlightsProducts.slug}`}
        className="relative group col-span-6 row-span-6 rounded-lg bg-zinc-900 overflow-hidden flex justify-center items-end"
      >
        <Image
          src={highlightsProducts.image}
          className="group-hover:scale-105 transition-transform duration-300 object-cover w-full h-full"
          width={920}
          height={920}
          alt={highlightsProducts.title}
          priority // <-- Remove o aviso de LCP e carrega o banner instantaneamente
        />

        <div className="absolute bottom-28 right-28 h-12 flex items-center gap-2 max-w-70 rounded-full border-2 border-zinc-500 bg-black/60 p-1 pl-5">
          <span className="text-white text-sm font-medium truncate">{highlightsProducts.title}</span>
          <span className="flex h-full items-center justify-center rounded-full bg-violet-500 px-4 font-semibold">
            {highlightsProducts.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </span>
        </div>
      </Link>

      {/* Outros Produtos (Secundários) */}
      {otherProducts.slice(0, 2).map((product) => (
        <Link
          key={product.id}
          href={`/products/${product.slug}`}
          className="relative group col-span-3 row-span-3 rounded-lg bg-zinc-900 overflow-hidden flex justify-center items-end"
        >
          <Image
            src={product.image}
            className="group-hover:scale-105 transition-transform duration-300 object-cover w-full h-full"
            width={860}
            height={860}
            alt={product.title}
            // quality={100} removido daqui para limpar o aviso de configuração
          />

          <div className="absolute bottom-10 right-10 h-12 flex items-center gap-2 max-w-70 rounded-full border-2 border-zinc-500 bg-black/60 p-1 pl-5">
            <span className="text-white text-sm font-medium truncate">{product.title}</span>
            <span className="flex h-full items-center justify-center rounded-full bg-violet-500 px-4 font-semibold">
              {product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </span>
          </div>
        </Link>
      ))}
    </div>
  )
}
