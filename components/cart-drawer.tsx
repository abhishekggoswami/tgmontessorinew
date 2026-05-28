"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Minus, Plus, Trash2, ShoppingBag, Send } from "lucide-react";
import { useCart } from "@/context/cart-context";

export function CartDrawer() {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeItem, clearCart } = useCart();
  const [email, setEmail] = useState("");
  const [name, setName]   = useState("");
  const [submitted, setSubmitted] = useState(false);

  const total = items.reduce((sum, i) => sum + i.product.priceNum * i.quantity, 0);

  function buildMailtoLink() {
    const subject = encodeURIComponent("TG Montessori — My Order Enquiry");

    const itemLines = items
      .map(
        (i) =>
          `• ${i.product.name} x${i.quantity} = ₹${(i.product.priceNum * i.quantity).toLocaleString("en-IN")}`
      )
      .join("\n");

    const body = encodeURIComponent(
      `Hi TG Montessori,\n\nMy name is ${name || "(not provided)"} and I would like to place the following order:\n\n${itemLines}\n\n────────────────\nOrder Total: ₹${total.toLocaleString("en-IN")}\n────────────────\n\nPlease confirm availability and payment details.\n\nThank you!`
    );

    return `mailto:tgmontessori@gmail.com?subject=${subject}&body=${body}&cc=${encodeURIComponent(email)}`;
  }

  function handleSendOrder() {
    if (items.length === 0) return;
    window.location.href = buildMailtoLink();
    setSubmitted(true);
    clearCart();
    setTimeout(() => {
      setIsCartOpen(false);
      setSubmitted(false);
      setEmail("");
      setName("");
    }, 2000);
  }

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="px-6 py-5 border-b">
          <SheetTitle className="flex items-center gap-2 text-lg font-semibold">
            <ShoppingBag size={18} />
            Your Cart
            {items.length > 0 && (
              <span className="ml-auto text-xs font-normal text-muted-foreground">
                {items.length} item{items.length !== 1 ? "s" : ""}
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
              <ShoppingBag size={40} className="text-muted-foreground/40" />
              <p className="text-sm text-muted-foreground">Your cart is empty</p>
            </div>
          ) : submitted ? (
            <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
              <Send size={40} className="text-foreground" />
              <p className="text-base font-semibold text-foreground">Order sent!</p>
              <p className="text-sm text-muted-foreground">
                Check your email client to send the message.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {items.map((item) => (
                <li key={item.product.id} className="flex gap-4 px-6 py-4">
                  {/* Thumbnail */}
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-secondary">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex flex-1 flex-col gap-1 min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{item.product.price}</p>

                    {/* Quantity row */}
                    <div className="mt-1.5 flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="flex size-6 items-center justify-center rounded-full border border-border transition-colors hover:bg-secondary"
                        aria-label="Decrease"
                      >
                        <Minus size={10} />
                      </button>
                      <span className="w-5 text-center text-sm tabular-nums font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="flex size-6 items-center justify-center rounded-full border border-border transition-colors hover:bg-secondary"
                        aria-label="Increase"
                      >
                        <Plus size={10} />
                      </button>
                    </div>
                  </div>

                  {/* Subtotal + remove */}
                  <div className="flex flex-col items-end justify-between shrink-0">
                    <p className="text-sm font-semibold text-foreground">
                      ₹{(item.product.priceNum * item.quantity).toLocaleString("en-IN")}
                    </p>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="text-muted-foreground transition-colors hover:text-destructive"
                      aria-label="Remove item"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !submitted && (
          <div className="border-t px-6 py-5 flex flex-col gap-4">
            {/* Total */}
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Estimated Total</span>
              <span className="text-lg font-bold text-foreground">
                ₹{total.toLocaleString("en-IN")}
              </span>
            </div>

            <Separator />

            {/* Name + email for the mailto */}
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Your Details
              </p>
              <Input
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Input
                type="email"
                placeholder="Your email (to receive a copy)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <Button
              onClick={handleSendOrder}
              className="w-full gap-2"
              size="lg"
            >
              <Send size={15} />
              Send Order via Email
            </Button>
            <p className="text-center text-[11px] text-muted-foreground leading-relaxed">
              This will open your email client with a pre-filled order summary.
            </p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
