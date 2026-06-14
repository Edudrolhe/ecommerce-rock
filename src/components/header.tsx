import Link from 'next/link'
import Image from 'next/image'
import { CartWidget } from './cart-widget'
import SearchForm from './search-form'


export default function Header() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-5">
        <Link href="/" className="text-2xl font-extrabold text-white">
          Store
        </Link>

        <SearchForm />
        
      </div>

      <div className="flex items-center gap-4">
        <CartWidget />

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
