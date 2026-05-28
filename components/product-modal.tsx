"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { useCart, type Product } from "@/context/cart-context";

type ProductModalProps = {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ProductModal({ product, open, onOpenChange }: ProductModalProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  function handleAddToCart() {
    if (!product) return;
    addToCart(product, quantity);
    setQuantity(1);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/*
        — Mobile  (<640px): single column, full-screen sheet feel
        — Tablet  (640–1023px): side-by-side, max-w-2xl
        — Desktop (≥1024px): wider side-by-side, max-w-4xl
      */}
      <DialogContent
        className={[
          "gap-0 overflow-hidden p-0",
          // width
          "w-[calc(100vw-2rem)] sm:w-[90vw] sm:max-w-2xl lg:max-w-4xl",
          // height cap so it never overflows the viewport
          "max-h-[90vh]",
        ].join(" ")}
      >
        {/* Scrollable wrapper for small screens */}
        <div className="flex h-full max-h-[90vh] flex-col overflow-y-auto sm:flex-row sm:overflow-hidden">

          {/* ── Left: image panel ── */}
          <div
            className={[
              "relative shrink-0 bg-secondary",
              // Mobile: fixed 56vw tall (portrait crop), full width
              "h-[56vw] w-full",
              // Tablet+: half width, fill parent height
              "sm:h-auto sm:w-1/2",
              // Desktop: slightly larger share
              "lg:w-[52%]",
            ].join(" ")}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover object-center"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 52vw"
              priority
            />
          </div>

          {/* ── Right: detail panel ── */}
          <div className="flex flex-1 flex-col gap-4 overflow-y-auto pt-16 px-6 pb-6 sm:p-8 lg:gap-5 lg:p-10">
            <div>
              <DialogTitle className="text-xl font-semibold leading-tight text-foreground sm:text-2xl lg:text-3xl">
                {product.name}
              </DialogTitle>
              <DialogDescription className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {product.description}
              </DialogDescription>
            </div>

            <p className="text-2xl font-bold text-foreground sm:text-3xl">{product.price}</p>

            {/* Meta */}
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex gap-3">
                <span className="w-24 shrink-0 font-medium text-muted-foreground">Age Range</span>
                <span className="text-foreground">{product.ageRange}</span>
              </div>
              <div className="flex gap-3">
                <span className="w-24 shrink-0 font-medium text-muted-foreground">Material</span>
                <span className="text-foreground">{product.material}</span>
              </div>
            </div>

            {/* Skills */}
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Skills Developed
              </p>
              <div className="flex flex-wrap gap-1.5">
                {product.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Quantity
              </p>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex size-9 items-center justify-center rounded-full border border-border bg-background transition-colors hover:bg-secondary"
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center text-base font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex size-9 items-center justify-center rounded-full border border-border bg-background transition-colors hover:bg-secondary"
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Add to cart — pinned to bottom on desktop, normal flow on mobile */}
            <Button
              onClick={handleAddToCart}
              className="mt-auto w-full gap-2"
              size="lg"
            >
              <ShoppingCart size={16} />
              Add to Cart
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
