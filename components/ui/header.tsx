'use client';

import React from 'react';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/src/data/products';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <a
        ref={ref}
        className={`block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground ${className}`}
        {...props}
      >
        <div className="text-sm font-medium leading-none">{title}</div>
        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
          {children}
        </p>
      </a>
    </li>
  )
});
ListItem.displayName = "ListItem";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const toggleProducts = () => setIsProductsOpen(!isProductsOpen);

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Company Name */}
          <Link href="/" className="flex items-center space-x-3">
            <Image
              src="/images/Creativity_Chemical_solution_-_logo.webp"
              alt="Creativity Chemical Solution Logo"
              width={40}
              height={40}
              className="w-10 h-10"
            />
            <div className="block">
              <div className="text-sm sm:text-lg font-bold text-deep-blue leading-tight">
                Creativity Chemical Solution
              </div>
              <div className="text-[10px] sm:text-xs text-vivid-teal">
                Starch & Chemical Manufacturer
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-charcoal-gray hover:text-vivid-teal transition-colors font-medium"
            >
              Home
            </Link>
            
            <Link 
              href="/about" 
              className="text-charcoal-gray hover:text-vivid-teal transition-colors font-medium"
            >
              About
            </Link>

            {/* Products Dropdown */}
            <div className="relative">
              <button
                onClick={toggleProducts}
                className="flex items-center text-charcoal-gray hover:text-vivid-teal transition-colors font-medium"
              >
                Products
                <ChevronDown className={`ml-1 h-4 w-4 transition-transform ${isProductsOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isProductsOpen && (
                <div className="absolute top-full left-0 mt-2 w-96 bg-white rounded-md shadow-lg border z-50">
                  <div className="p-4">
                    <div className="grid grid-cols-2 gap-3">
                      {products.map((product) => (
                        <Link
                          key={product.id}
                          href={`/products/${product.slug}`}
                          className="block p-3 rounded-md hover:bg-gray-50 transition-colors"
                          onClick={() => setIsProductsOpen(false)}
                        >
                          <div className="font-medium text-sm text-deep-blue mb-1">
                            {product.shortTitle}
                          </div>
                          <div className="text-xs text-charcoal-gray line-clamp-2">
                            {product.hero.subtitle}
                          </div>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-4 pt-4 border-t">
                      <Link
                        href="/products"
                        className="block text-center text-sm font-medium text-vivid-teal hover:text-deep-blue transition-colors"
                        onClick={() => setIsProductsOpen(false)}
                      >
                        View All Products →
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link 
              href="/blog" 
              className="text-charcoal-gray hover:text-vivid-teal transition-colors font-medium"
            >
              Blog
            </Link>
            
            <Link 
              href="/contact" 
              className="text-charcoal-gray hover:text-vivid-teal transition-colors font-medium"
            >
              Contact
            </Link>
          </nav>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center text-sm text-charcoal-gray">
              <Phone className="h-4 w-4 mr-2 text-vivid-teal" />
              <a href="tel:+919842478555" className="hover:text-vivid-teal transition-colors">
                +91-9842478555
              </a>
            </div>
            <Button asChild size="sm">
              <Link href="/contact">Get Quote</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 text-charcoal-gray" />
            ) : (
              <Menu className="h-6 w-6 text-charcoal-gray" />
            )}
          </button>
        </div>

      </div>

      {/* Overlay for products dropdown (desktop only) */}
      {isProductsOpen && (
        <div
          className="fixed inset-0 z-40 hidden lg:block"
          onClick={() => setIsProductsOpen(false)}
        />
      )}

      {/* Mobile Menu Overlay (backdrop) */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Menu Panel - fixed, above overlay */}
      {isMobileMenuOpen && (
        <div className="fixed top-0 left-0 right-0 bg-white z-50 lg:hidden shadow-xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Mobile Menu Header */}
          <div className="flex items-center justify-between px-4 h-16 border-b">
            <Link href="/" className="flex items-center space-x-3" onClick={() => setIsMobileMenuOpen(false)}>
              <Image
                src="/images/Creativity_Chemical_solution_-_logo.webp"
                alt="Creativity Chemical Solution Logo"
                width={40}
                height={40}
                className="w-10 h-10"
              />
              <div>
                <div className="text-sm font-bold text-deep-blue leading-tight">
                  Creativity Chemical Solution
                </div>
                <div className="text-[10px] text-vivid-teal">
                  Starch & Chemical Manufacturer
                </div>
              </div>
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 rounded-md hover:bg-gray-100 transition-colors"
              aria-label="Close menu"
            >
              <X className="h-6 w-6 text-charcoal-gray" />
            </button>
          </div>

          {/* Mobile Menu Items */}
          <div className="px-4 py-4 space-y-1">
            <Link
              href="/"
              className="flex items-center min-h-[44px] px-2 text-charcoal-gray hover:text-vivid-teal hover:bg-gray-50 rounded-md transition-colors font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>

            <Link
              href="/about"
              className="flex items-center min-h-[44px] px-2 text-charcoal-gray hover:text-vivid-teal hover:bg-gray-50 rounded-md transition-colors font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </Link>

            {/* Mobile Products */}
            <div>
              <button
                onClick={toggleProducts}
                className="flex items-center justify-between w-full min-h-[44px] px-2 text-charcoal-gray hover:text-vivid-teal hover:bg-gray-50 rounded-md transition-colors font-medium"
              >
                Products
                <ChevronDown className={`h-4 w-4 transition-transform ${isProductsOpen ? 'rotate-180' : ''}`} />
              </button>

              {isProductsOpen && (
                <div className="mt-1 ml-4 space-y-1 border-l-2 border-gray-100 pl-3">
                  {products.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.slug}`}
                      className="flex items-center min-h-[40px] text-sm text-charcoal-gray hover:text-vivid-teal hover:bg-gray-50 rounded-md px-2 transition-colors"
                      onClick={() => {
                        setIsProductsOpen(false);
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      {product.shortTitle}
                    </Link>
                  ))}
                  <Link
                    href="/products"
                    className="flex items-center min-h-[40px] text-sm font-medium text-vivid-teal hover:text-deep-blue px-2 transition-colors"
                    onClick={() => {
                      setIsProductsOpen(false);
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    View All Products →
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/blog"
              className="flex items-center min-h-[44px] px-2 text-charcoal-gray hover:text-vivid-teal hover:bg-gray-50 rounded-md transition-colors font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Blog
            </Link>

            <Link
              href="/contact"
              className="flex items-center min-h-[44px] px-2 text-charcoal-gray hover:text-vivid-teal hover:bg-gray-50 rounded-md transition-colors font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </Link>

            {/* Mobile Contact Info */}
            <div className="pt-4 border-t mt-4">
              <div className="flex items-center text-sm text-charcoal-gray mb-3 px-2">
                <Phone className="h-4 w-4 mr-2 text-vivid-teal" />
                <a href="tel:+919842478555" className="hover:text-vivid-teal transition-colors">
                  +91-9842478555
                </a>
              </div>
              <Button asChild size="sm" className="w-full">
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                  Get Quote
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}