"use client";

import { useContext, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  ShoppingCart,
  Star,
  ChevronLeft,
  ChevronRight,
  Check,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import apiServices from "@/services/api";
import { toast } from "sonner";
import { cartContext } from "@/Contexts/CartContext";

export interface ProductCardProps {
  name?: string;
  price?: number;
  originalPrice?: number;
  rating?: number;
  reviewCount?: number;
  images?: string[];
  colors?: string[];
  sizes?: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  discount?: number;
  freeShipping?: boolean;
  id: string;
}

export function ProductCard({
  name = "Premium Wool Sweater",
  price = 89.99,
  originalPrice = 129.99,
  rating = 4.8,
  reviewCount = 142,
  images = ["/logo.svg", "/logo.svg", "/logo.svg"],
  colors = ["#1e293b", "#a855f7", "#0ea5e9", "#84cc16"],
  sizes = ["XS", "S", "M", "L", "XL"],
  isNew = true,
  isBestSeller = true,
  discount = 30,
  freeShipping = true,
  id,
}: ProductCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isAddedToCart, setIsAddedToCart] = useState(false);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };
  
      const {setCartCount} = useContext(cartContext);
  const handleAddToCart = async () => {
    if (isAddedToCart) return;
    setIsAddingToCart(true);
    const response = await apiServices.addProductToCart(id);
    setCartCount(response.numOfCartItems);
    toast.success(response.message,{
        style:{
          color: "green"
        }
        })
    setIsAddingToCart(false);
    setIsAddedToCart(true);
    setTimeout(() => setIsAddedToCart(false), 2000);
  };

  return (
    <Card className="  w-full max-w-sm overflow-hidden group bg-backgrou text-foreground shadow-xl hover:shadow-lg transition-all duration-300 rounded-md">
      {/* Image carousel */}
      <div className="relative aspect-3/4 overflow-hidden ">
        <motion.img
          key={currentImageIndex}
          src={images[currentImageIndex]}
          alt={`${name} - View ${currentImageIndex + 1}`}
          className="object-cover w-full h-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />

        {/* Navigation arrows */}
        <div className="absolute inset-0 flex items-center justify-between p-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="secondary"
            size="icon"
            className="h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm shadow-sm"
            onClick={prevImage}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm shadow-sm"
            onClick={nextImage}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Image indicators */}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
          {images.map((_, index) => (
            <button
              key={index}
              className={`w-1.5 h-1.5 rounded-full transition-all ${
                index === currentImageIndex ? "bg-primary w-4" : "bg-primary/30"
              }`}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentImageIndex(index);
              }}
            />
          ))}
        </div>


        {/* Wishlist button */}
        <Button
          variant="secondary"
          size="icon"
          className={`absolute top-3 right-3 h-8 w-8 rounded-full bg-background/80 backdrop-blur-sm shadow-sm ${
            isWishlisted ? "text-rose-500" : ""
          }`}
          onClick={(e) => {
            e.stopPropagation();
            setIsWishlisted(!isWishlisted);
          }}
        >
          <Heart
            className={`h-4 w-4 ${isWishlisted ? "fill-rose-500" : ""}`}
          />
        </Button>
      </div>

      {/* Content */}
      <CardContent className="p-4">
        <div className="space-y-3">
          <div>
            <Link href={'/products/'+ id} className="font-medium line-clamp-1">{name}</Link>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center">
                <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                <span className="ml-1 text-sm font-medium">{rating}</span>
              </div>
              <span className="text-xs text-muted-foreground">
                ({reviewCount} reviews)
              </span>
              {freeShipping && (
                <span className="text-xs text-emerald-600 ml-auto">
                  Free shipping
                </span>
              )}
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-semibold">{formatPrice(price)}</span>
            {originalPrice > price && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(originalPrice)}
              </span>
            )}
          </div>
        </div>
      </CardContent>

      {/* Footer */}
      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full"
          onClick={handleAddToCart}
          disabled={isAddingToCart || isAddedToCart}
        >
          {isAddingToCart ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Adding...
            </>
          ) : isAddedToCart ? (
            <>
              <Check className="mr-2 h-4 w-4" />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add to Cart
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}


































// import React from 'react'
// import { IProduct } from '../../interfaces/IProduct'
// import { Heart} from 'lucide-react'
// import { Button } from '../ui/button'
// import { renderStars } from '../helpers/renderStars'
// import Link from 'next/link'

// export default function ProductCard({Product}: {Product: IProduct}) {
//   return (
//     <div className='group relative bg-white border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300'>
//                 {/* product Image */}
//                 <div className='relative aspect-square overflow-hidden'>
//                   <img src={Product.imageCover} alt={Product.title} className='object-cover group-hover:scale-105 transition-transform duration-300' />
//                   {/* Wishlist button */}
//                   <Button variant='ghost' size='sm'
//                   className='absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 hover:bg-white'>
//                   {/* Heart */}
//                   <Heart className='h-4 w-4'/>
//                   </Button>
//                   {/* badge for sold item */}
//                   {
//                     Product.sold > 100 && (
//                       <div className='absolute top-2 left-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded'>
//                         Popular
//                       </div>
//                     )}
//                 </div>
//                 {/* product info */}
//                 <div className='p-4'>
//                   {/* Brand */}
//                   <p className='text-xs text-muted-foreground mb-1 uppercase tracking-wide'>
//                     <Link href={`/brands/${Product.brand._id}`} className='hover:text-primary hover:underline transition-colors'>
//                     {Product.brand.name}
//                     </Link>
//                   </p>
//                   {/* Titel */}
//                   <h3 className='font-semibold text-sm mb-2 line-clamp-2 hover:text-primary transition-colors'>
//                     <Link href={`/products/${Product._id}`}>
//                     {Product.title}
//                     </Link>
//                   </h3>
//                   {/* Rating */}
//                   <div className='flex items-center gap-1 mb-2'>
//                     <div className='flex'>
//                       {renderStars(Product.ratingsAverage)}
//                     </div>
//                     <span className='text-xs text-muted-foreground'>
//                       ({Product.ratingsQuantity})
//                     </span>
//                   </div>
//                   {/* Category */}
//                   <p className='text-xs text-muted-foreground mb-2'>
//                     <Link className='hover:text-primary hover:underline transition-colors' href={`/categories/${Product.category._id}`}>
//                     {Product.category.name}
//                     </Link>
//                   </p>
//                   {/* price */}
//                   <div className='flex items-center justify-between mb-3'>
//                     <span className='text-lg font-bold text-primary'>
//                       {/* {formatPrice(Product.price)} */}
//                     </span>
//                     <span className='text-xs text-muted-foreground'>
//                       {Product.sold > 1000 ? '1000+': Product.sold} sold
//                     </span>
//                   </div>
//                   {/* Add to cart Button */}
//                   <Button className='w-full' size='sm' >
//                     {/* <ShoopingCat className= 'h-4 w-4 mr-2 /> */}
//                     Add to Cart
//                   </Button>
//                 </div>
//               </div>
//   )
// }
