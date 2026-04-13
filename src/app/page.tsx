import Products from './(pages)/products/page'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <div
      className="h-80 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('/images/image.png')",
      }}
    >
      <div className="w-full h-full bg-linear-to-r from-green-500/90 to-green-400/40 flex items-center">
        <div className="container mx-auto px-4">
          <h2 className="text-white text-3xl font-bold mb-4 max-w-md">
            Fresh Products Delivered to your Door
          </h2>

          <p className="text-white/90">
            Get 20% off your first order
          </p>

          <div className="mt-4 flex gap-3">
            <Link
              href="/products"
              className="bg-white border-2 border-white/50 text-green-500 px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-transform"
            >
              Shop Now
            </Link>

            <Link
              href="/"
              className="bg-transparent border-2 border-white/50 text-white px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-transform"
            >
              View Deals
            </Link>
          </div>
        </div>
      </div>
    </div>
    <div className="container mx-auto px-4 py-0">
      <Products/>
      </div>
      </>
    
  )
}
