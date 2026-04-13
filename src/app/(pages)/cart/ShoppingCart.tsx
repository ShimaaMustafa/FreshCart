"use client";

import { Loader2, ShoppingCart as ShoppingCartIcon} from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { AddToCartResponse } from "@/interfaces/cart/IAddToCartResponse";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import apiServices from "@/services/api";
import CartProduct from "@/components/productsComponents/CartProduct";
import { toast } from "sonner";
import { cartContext } from "@/Contexts/CartContext";


const ShoppingCart = ({cart}: { cart: AddToCartResponse}) => {
    const [innerCart, setInnerCart] = useState<AddToCartResponse>(cart)
    const [isClearing,setIsClearing] = useState(false)
    const {setCartCount} = useContext(cartContext);
    const [checkoutLoading, setCheckoutLoading] = useState(false);

    useEffect(() => {
      setCartCount(innerCart.numOfCartItems);
    }, [innerCart]);

    async function removeItem(productId:string) {
      const response = await apiServices.removeProductFromCart(productId);
      setInnerCart(response);
      setCartCount(response.numOfCartItems);
      toast.success('Cart Delete Successfully',{
        style:{
          color: "red"
        }
        })
    }

    async function clearCart() {
      setIsClearing(true)
      const response = await apiServices.clearCart()
      setInnerCart(response);
      setCartCount(response.numOfCartItems);
      setIsClearing(false)
      toast.success('Cart Cleared Successfully',{
        style:{
          color: "red"
        }
        });
    }

    async function updateProductCount(productId: string , count: number){
      const response = await apiServices.updateProductCount(productId,count)
      setInnerCart(response);
      toast.success(response.message,{
        style:{
          color: "green"
        }
        })
    }

    async function handelCheckout(){
      setCheckoutLoading(true);
      const response = await apiServices.checkout(cart.cartId, {
        city: "cairo",
        details: "maadi",
        phone: "01000000000"
        }
      );
      location.href = response.session.url; 
      setCheckoutLoading(false);
    }


  if (innerCart.numOfCartItems === 0 || !innerCart.data?.products || innerCart.data.products.length === 0) {
    return (
      <section className="flex item-center justify-around">
        <div className="container max-w-lg text-center">
          <h1 className="mb-4 text-2xl font-semibold">Your cart is empty</h1>
          <p className="mb-8 text-muted-foreground">
            Looks like you haven't added anything yet.
          </p>
          <Button asChild>
            <Link href="/products">Continue Shopping</Link>
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-6">
      <div className="container grid gap-8">
        <h1 className="mb-8 text-3xl font-semibold">Shopping Cart</h1>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {innerCart?.data?.products?.map((item) => (
                <CartProduct key={item._id} removeItem={ removeItem} item={item} updateProductCount={updateProductCount}/>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="rounded-lg border bg-card p-6">
              <h2 className="mb-4 text-lg font-semibold">Order Summary</h2>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <ShoppingCartIcon className="size-4" />
                    {innerCart.numOfCartItems} {innerCart.numOfCartItems === 1 ? "item" : "items"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatPrice(innerCart?.data?.totalCartPrice)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{formatPrice(0)}</span>
                </div>

                <Separator />

                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>{formatPrice(innerCart?.data?.totalCartPrice)}</span>
                </div>
              </div>

              <Button disabled={checkoutLoading} onClick={handelCheckout} size="lg" className="mt-6 w-full">
                {checkoutLoading && <Loader2 className="animate-spin"/> } Proceed to Checkout
              </Button>

              <p className="mt-4 text-center text-xs text-muted-foreground">
                Taxes calculated at checkout
              </p>
            </div>
          </div>
        </div>
        <Button variant={'outline'} style={{ backgroundColor: 'red', color: 'white'}} className="w-fit px-8 disabled:bg-red-300" onClick={clearCart} disabled={isClearing}>
          {isClearing && <Loader2 className='animate-spin'/>}
          Clear Cart
          </Button>
      </div>
    </section>
  );
};

export { ShoppingCart };
