import Link from "next/link"
import Image from "next/image"
import { api } from "../../search/data/api"
import type { Product } from "../../search/data/types/products"

async function searchProducts(q: string): Promise<Product[]> {
  const response = await api(`/search?q=${encodeURIComponent(q)}`, {

    next: {
      revalidate: 60 * 60, 
    }
  })
  const products = await response.json()

  return products

}

export default async function Search({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { q } = await searchParams

  if (!q || typeof q !== "string") {
    return (
      <div className="flex flex-col gap-4">
        <p className="text-sm text-zinc-400">Digite um termo para buscar produtos.</p>
      </div>
    )
  }

  const products = await searchProducts(q)

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm">
        Resultados para: <span className="font-semibold">{q}</span>
      </p>

      {products.length === 0 ? (
        <p className="text-sm text-zinc-400">Nenhum resultado encontrado.</p>
      ) : (
        <div className="grid grid-cols-3 gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group relative rounded-lg bg-zinc-900 overflow-hidden flex items-end justify-center"
            >
              <Image
                src={product.image}
                className="group-hover:scale-105 transition-transform duration-500"
                width={480}
                height={480}
                quality={100}
                alt={product.title}
              />

              <div className="absolute bottom-10 right-10 h-12 flex items-center gap-2 max-w-70 rounded-full border-2 border-zinc-500 bg-black/60 p-1 pl-5">
                <span className="text-sm truncate">{product.title}</span>
                <span className="flex h-full items-center justify-center rounded-full bg-violet-500 px-4 font-semibold">
                  {product.price.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                  })}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
