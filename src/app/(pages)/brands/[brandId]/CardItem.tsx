import apiServices from "@/services/api";
import { Box } from "lucide-react";
import Link from "next/link";


interface item {
  name: string;
  image:string;
  id: string;
}


export const CardItem =  async ({ name, image, id }: item) => {
  const products = await apiServices.getProdects();
  const filteredProducts = products.filter(
  (product) =>
    product.brand?._id === id &&
    product.brand?.name.toLowerCase() === name.toLowerCase() 
);

  return (
    <>
    <div className="bg-linear-to-br from-green-600 via-green-500 to-green-400 text-white">
      <div className="container mx-auto px-4 py-10 sm:py-14">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-white/70 mb-6 flex-wrap">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span className="text-white/40">/</span>
          <Link href="/brands" className="hover:text-white transition-colors">
            Brands
          </Link>
          <span className="text-white/40">/</span>
          <span className="text-white font-medium">
            {name}
          </span>
        </nav>
        {/* Header */}
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl ring-1 ring-white/30">
            <img
              src={image}
              alt={name}
              className="w-10 h-10 object-contain"
            />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              {name}
            </h1>
            <p className="text-white/80 mt-1">
              Shop {name} products
            </p>
          </div>
        </div>
      </div>
    </div>
    <div className="container mx-auto px-4 py-8">

      {/* Filters */}
      <div className="mb-6 flex items-center gap-3 flex-wrap">
        <span className="text-sm text-gray-600">
          Active Filters:
        </span>

        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-100 text-violet-700 text-sm font-medium hover:bg-violet-200"
        >
          {name}
        </Link>

        <Link
          href="/products"
          className="text-sm text-gray-500 hover:text-gray-700 underline"
        >
          Clear all
        </Link>
      </div>

      {/* Count */}
      <div className="mb-6 text-sm text-gray-500">
        Showing {filteredProducts.length} products
      </div>

      {/* Grid */}
      
        { filteredProducts.length === 0 ? (
          <div className="text-center py-10">
      <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-5">
        <Box className="w-10 h-10 text-gray-400" />
      </div>

      <h3 className="text-lg font-bold text-gray-900 mb-2">
        No Products Found
      </h3>

      <p className="text-gray-500 mb-6">
        No products match your current filters.
      </p>

      <Link
        href="/products"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition-colors"
      >
        View All Products
      </Link>
    </div> ) : (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product._id}
            className="bg-white border border-gray-200 rounded-lg overflow-hidden"
          >
            {/* Image */}
            <div className="relative">
              <img
                src={product.imageCover}
                alt={product.title}
                className="w-full h-60 object-contain bg-white"
              />
            </div>

            {/* Content */}
            <div className="p-4">
              <div className="text-xs text-gray-500 mb-1">
                {product.category?.name}
              </div>

              <h3 className="font-medium mb-1">
                <Link
                  href={`/products/${product._id}`}
                  className="line-clamp-2"
                >
                  {product.title}
                </Link>
              </h3>

              {/* Rating */}
              <div className="text-xs text-gray-500 mb-2">
                ⭐ {product.ratingsAverage}
              </div>

              {/* Price */}
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-gray-800">
                  {product.price} EGP
                </span>

                <button className="h-10 w-10 rounded-full flex items-center justify-center bg-green-600 text-white hover:bg-green-700">
                  +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    )}
    </div>
    </>
  );
};

