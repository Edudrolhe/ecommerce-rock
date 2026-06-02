import { SearchIcon, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'


export default function Header() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-5">
        <Link href="/" className="text-2xl font-extrabold text-white">
          Store
        </Link>

        <form className="flex w-[320px] items-center gap-3 rounded-full bg-zinc-900 px-5 py-3 ring-zinc-800">
          <SearchIcon className="h-5 w-5 text-zinc-500" />

          <input placeholder="Buscar produtos..."
            className="bg-transparent text--sm outline-none placeholder:text-zinc-500" />
        </form>
      </div>

      <div className="flex items-center gap-4">
        <div>
          <ShoppingBag className="h-4 w-4" />
          <span className="text-sm">Cart (0)</span>
        </div>

        <div className="w-px h-4 bg-zinc-700"></div>

        <Link href="/" className="flex items-center gap-3 hover:underline">
          <span className="text-sm">Account</span>
          <Image src="/avatar.png"
            alt="Avatar" width={24}
            height={24}
            className="rounded-full"
          />
        </Link>
      </div>
    </div>
  )
}
