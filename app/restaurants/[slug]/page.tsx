"use client";

import { useParams } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useUser } from "@/hooks/use-user";
import { MenuGrid } from "@/components/menu-grid";
import { useState } from "react";
import { CartDrawer, CartItem } from "@/components/cart-drawer";
import { MenuItem } from "@/components/menu-item-card";
import { menuItems } from "@/data/menu-item";

export default function RestaurantDetailPage() {
  const params = useParams();
  const { user, isEmailConfirmed } = useUser();

  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const slug = params.slug as string;

  // 🔥 FILTER MENU BY RESTAURANT SLUG
  const restaurantItems = menuItems.filter(
  (item) => item.restaurants?.slug === slug
);

  const handleAddToCart = (item: MenuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);

      if (existing) {
        return prev.map((i) =>
          i.item.id === item.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }

      return [...prev, { item, quantity: 1 }];
    });

    setCartOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        user={user}
        isEmailConfirmed={isEmailConfirmed}
        cartCount={cartItems.reduce((sum, i) => sum + i.quantity, 0)}
        onCartClick={() => setCartOpen(true)}
        onAuthClick={() => {}}
      />

      <main className="flex-1 max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-2 capitalize">
          {slug.replace("-", " ")}
        </h1>

        <p className="text-muted-foreground mb-6">
          Menu for {slug.replace("-", " ")}
        </p>

        {/* 🔥 THIS IS THE IMPORTANT PART */}
        <MenuGrid
          items={restaurantItems}
          title="Menu"
          onAddToCart={handleAddToCart}
        />
      </main>

      <Footer />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={() => {}}
        onRemoveItem={() => {}}
        onCheckout={() => {}}
        user={user}
        isEmailConfirmed={isEmailConfirmed}
      />
    </div>
  );
}