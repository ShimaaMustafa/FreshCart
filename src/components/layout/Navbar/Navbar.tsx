"use client";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useContext, useEffect } from "react";
import { cartContext } from "@/Contexts/CartContext";
import { signOut, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import apiServices from "@/services/api";

interface NavbarProps {
  className?: string;
}

export default function Navbar ({ className }: NavbarProps) {
  const session = useSession();
  const router = useRouter();
  const { cartCount, setCartCount } = useContext(cartContext);
  console.log(session.status);
  
  async function getUserCart() {
    const cart = await apiServices.getCart();
    setCartCount(cart.numOfCartItems);
  }
  useEffect(() => {
    getUserCart();
  }, []);
  return (
    <section className={cn("p-4", className)}>
      <div className="container mx-auto">
        <nav className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2"
          >
            <img
              src="https://deifkwefumgah.cloudfront.net/shadcnblocks/block/logos/shadcnblockscom-icon.svg"
              className="max-h-8"
              alt="Shadcn UI Navbar"
            />
            <span className="text-lg font-semibold tracking-tighter">
              FreshCart
            </span>
          </Link>
          <NavigationMenu className="hidden lg:block">
            <NavigationMenuList className="gap-2">

              <NavigationMenuItem>
                <Link
                  href="/"
                  className={navigationMenuTriggerStyle()}
                >
                  Home
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link
                  href="/products"
                  className={navigationMenuTriggerStyle()}
                >
                  Shop
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link
                  href="/categories"
                  className={navigationMenuTriggerStyle()}
                >
                  Categories
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link
                  href="/brands"
                  className={navigationMenuTriggerStyle()}
                >
                  Brands
                </Link>
              </NavigationMenuItem>

              {session.status == "authenticated" && (
                <>
                  <NavigationMenuItem>
                    <Link
                      href="/allorders"
                      className={navigationMenuTriggerStyle()}
                    >
                      Orders
                    </Link>
                  </NavigationMenuItem>
                  <NavigationMenuItem className="relative">
                    <span className="flex size-4 text-[10px] rounded-full bg-gray-500 text-white justify-center items-center absolute -inset-e-1">
                      <span>{cartCount}</span>
                    </span>
                    <Link href="/cart" className={navigationMenuTriggerStyle()}>
                      Cart
                    </Link>
                  </NavigationMenuItem>
                </>
              )}
            </NavigationMenuList>
          </NavigationMenu>
          {session.status == "unauthenticated" ? (
            <div className="hidden items-center gap-4 lg:flex">
              <Button
                onClick={() => router.push("/auth/signin")}
                variant="outline"
              >
                Sign in
              </Button>
              <Button onClick={() => router.push("/products")}>Start for free</Button>
            </div>
          ) : (
            <div className="hidden items-center gap-4 lg:flex">
              <Button
                onClick={() => signOut({ callbackUrl: "/api/auth/signin" })}
                variant="outline"
              >
                Sign out
              </Button>
            </div>
          )}
        </nav>
      </div>
    </section>
  );
};
