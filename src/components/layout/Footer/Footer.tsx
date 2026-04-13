
import React from "react";
import { cn } from "@/lib/utils";
import { Logo, LogoImage, LogoText } from "@/components/logo";
import { Headset, RotateCcw, ShieldCheck, Truck } from "lucide-react";

interface MenuItem {
  title: string;
  links: {
    text: string;
    url: string;
  }[];
}

interface FooterProps {
  logo?: {
    url: string;
    src: string;
    alt: string;
    title: string;
  };
  className?: string;
  tagline?: string;
  menuItems?: MenuItem[];
  copyright?: string;
  bottomLinks?: {
    text: string;
    url: string;
  }[];
}

const Footer = ({
  logo = {
    src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/block-1.svg",
    alt: "FreshCart",
    title: "FreshCart.com",
    url: "https://www.shadcnblocks.com",
  },
  className,
  tagline = "FreshCart is your one-stop destination for quality products. From fashion to electronics, we bring you the best brands at competitive prices with a seamless shopping experience.",
  menuItems = [
    {
      title: "Shop",
      links: [
        { text: "All Products", url: "/products" },
        { text: "Categories", url: "/categories" },
        { text: "Brands", url: "/brands" },
        { text: "Electronics", url: "/" },
        { text: "Men's Fashion", url: "/" },
        { text: "Women's Fashion", url: "/" },
      ],
    },
    {
      title: "Account",
      links: [
        { text: "My Account", url: "/" },
        { text: "Order History", url: "/" },
        { text: "Wishlist", url: "/" },
        { text: "Shopping Cart", url: "/" },
        { text: "Sign In", url: "/signin" },
        { text: "Create Account", url: "/signup" },
      ],
    },
    {
      title: "Support",
      links: [
        { text: "Contact Us", url: "/" },
        { text: "Help Center", url: "/" },
        { text: "Shipping Info", url: "/" },
        { text: "Returns $ Refunds", url: "/" },
        { text: "Track Order", url: "/" },
      ],
    },
    {
      title: "Social",
      links: [
        { text: "Twitter", url: "/" },
        { text: "Instagram", url: "/" },
        { text: "LinkedIn", url: "/" },
      ],
    },
  ],
  copyright = "© 2026 FreshCart.com. All rights reserved.",
  bottomLinks = [
    { text: "Terms and Conditions", url: "/" },
    { text: "Privacy Policy", url: "/" },
  ],
}: FooterProps) => {
  return (
    <section className={cn("pb-5 bg-green-100/50", className)}>
      <div>
        <div className="bg-gray-50 border-y border-gray-100">
      <div className="container mx-auto px-4 py-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Free Shipping */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center shrink-0">
              <Truck className="text-green-600 w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 text-sm">
                Free Shipping
              </h4>
              <p className="text-gray-500 text-xs">
                On orders over 500 EGP
              </p>
            </div>
          </div>

          {/* Easy Returns */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center shrink-0">
              <RotateCcw className="text-green-600 w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 text-sm">
                Easy Returns
              </h4>
              <p className="text-gray-500 text-xs">
                14-day return policy
              </p>
            </div>
          </div>

          {/* Secure Payment */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center shrink-0">
              <ShieldCheck className="text-green-600 w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 text-sm">
                Secure Payment
              </h4>
              <p className="text-gray-500 text-xs">
                100% secure checkout
              </p>
            </div>
          </div>

          {/* 24/7 Support */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center shrink-0">
              <Headset className="text-green-600 w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 text-sm">
                24/7 Support
              </h4>
              <p className="text-gray-500 text-xs">
                Contact us anytime
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
      </div>
      <div className="container mx-auto mt-10">
        <footer>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-6">
            <div className="col-span-2 mb-8 lg:mb-0">
              <div className="flex items-center gap-2 lg:justify-start">
                <Logo url="https://shadcnblocks.com">
                  <LogoImage
                    src={logo.src}
                    alt={logo.alt}
                    title={logo.title}
                    className="h-10 dark:invert"
                  />
                  <LogoText className="text-xl ">{logo.title}</LogoText>
                </Logo>
              </div>
              <p className="mt-4 font-semibold text-gray-600">{tagline}</p>
            </div>
            {menuItems.map((section, sectionIdx) => (
              <div key={sectionIdx}>
                <h3 className="mb-4 font-bold">{section.title}</h3>
                <ul className="space-y-4 text-muted-foreground">
                  {section.links.map((link, linkIdx) => (
                    <li
                      key={linkIdx}
                      className="font-medium hover:text-green-900"
                    >
                      <a href={link.url}>{link.text}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-24 flex flex-col justify-between gap-4 border-t pt-8 text-sm font-medium text-muted-foreground md:flex-row md:items-center">
            <p>{copyright}</p>
            <ul className="flex gap-4">
              {bottomLinks.map((link, linkIdx) => (
                <li key={linkIdx} className="underline hover:text-green-900">
                  <a href={link.url}>{link.text}</a>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </div>
    </section>
  );
};

export { Footer };
