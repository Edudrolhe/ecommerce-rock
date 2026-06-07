
import Header from '@/src/components/header'
import { CartProvider } from '@/src/contexts/cart-context'
import { ReactNode } from 'react' 

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <div className="mx-auto grid min-h-screen w-full max-w-400 grid-rows-[min-content_max-content] gap-5 p-8">
      <Header />
      {children}
    </div>
    </CartProvider>
    
  )
}
