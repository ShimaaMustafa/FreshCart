import apiServices from '@/services/api';
import CategorieCard from './CategorieCard';
import { Layers } from 'lucide-react';
import BrandCard from '@/components/brands/BrandCard';

export default async function Categories() {
  const categories = await apiServices.getCategories();
  return (
    <>
    <div className="bg-linear-to-br from-green-600 via-green-500 to-green-400 text-white">
      <div className="container mx-auto sm:py-6">
        <nav className="flex items-center gap-2 text-sm text-white/70 mb-6">
          <a className="hover:text-white transition-colors" href="/">
            Home
          </a>
          <span className="text-white/40">/</span>
          <span className="text-white font-medium">Categories</span>
        </nav>
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl ring-1 ring-white/30">
            <Layers className="text-3xl" />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              All Categories
            </h1>
            <p className="text-white/80 mt-1">
              Browse our wide range of product categories
            </p>
          </div>
        </div>
      </div>
    </div>
    <div className='container mx-auto py-10'>
        <div className="grid grid-cols-5 gap-5">
          {
            categories.map((category) => {
              return (
              <CategorieCard key={category._id} id={category._id} name={category.name} image={category.image} />
            );
            })}
        </div>
    </div>
    </>
  )
}
