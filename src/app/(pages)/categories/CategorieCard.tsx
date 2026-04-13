import { ArrowRight } from 'lucide-react'
import Link from 'next/link';

type CategoryCardProps = {
  id: string;
  name: string;
  image: string;
};

export default function CategorieCard({ id, name, image }: CategoryCardProps) {
  return (
    <>
    <Link
      href={`/categories/${id}`}
      className="group bg-white rounded-2xl border border-gray-100 p-4 sm:p-5 shadow-sm hover:shadow-xl hover:border-violet-200 transition-all duration-300 hover:-translate-y-1 block"
    >
      <div className="aspect-square rounded-xl overflow-hidden bg-gray-50 mb-3 p-4 flex items-center justify-center">
        <img
          alt={name}
          src={image}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <h3 className="font-semibold text-gray-900 text-center text-sm group-hover:text-cyan-950 transition-colors truncate">
        {name}
      </h3>
      <div className="flex justify-center mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-xs text-cyan-950 flex items-center gap-1">
          View Subcategories
          <ArrowRight className="w-3 h-3" />
        </span>
      </div>
    </Link>
    </>
  )}

