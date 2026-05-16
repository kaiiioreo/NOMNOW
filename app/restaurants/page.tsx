"use client";

import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useUser } from "@/hooks/use-user";

const restaurants = [
  {
    id: "1",
    name: "Burger Palace",
    slug: "burger-palace",
    category: "Fast Food",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
  },
  {
    id: "2",
    name: "Pizza Heaven",
    slug: "pizza-heaven",
    category: "Italian",
    image: "https://images.unsplash.com/photo-1601924582970-9238bcb495d9?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "3",
    name: "Sushi Master",
    slug: "sushi-master",
    category: "Japanese",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351",
  },
  {
    id: "4",
    name: "Taco Fiesta",
    slug: "taco-fiesta",
    category: "Mexican",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b",
  },
  {
    id: "5",
    name: "Thai Orchid",
    slug: "thai-orchid",
    category: "Thai",
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae",
  },
  {
    id: "6",
    name: "Green Garden",
    slug: "green-garden",
    category: "Healthy",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
  },
  {
    id: "7",
    name: "Spice Route",
    slug: "spice-route",
    category: "Indian",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
  },

  // ✅ ADDED RESTAURANTS (from your expanded menu system)

  {
    id: "8",
    name: "Dragon Wok",
    slug: "dragon-wok",
    category: "Chinese",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b",
  },
  {
    id: "9",
    name: "Sweet Treats",
    slug: "sweet-treats",
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b",
  },
  {
    id: "10",
    name: "Cafe Brew",
    slug: "cafe-brew",
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
  },
];

export default function RestaurantsPage() {
  const { user, isEmailConfirmed } = useUser();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header user={user} isEmailConfirmed={isEmailConfirmed} />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-6">
          Restaurants
        </h1>

        {/* GRID (matches MenuGrid system) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {restaurants.map((r) => (
            <Link key={r.id} href={`/restaurants/${r.slug}`}>
              <div className="group bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg hover:border-primary/20 transition-all duration-300">

                {/* Image */}
                <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                  <img
                    src={r.image}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Category badge */}
                  <div className="absolute top-3 left-3 px-2 py-1 bg-card/90 backdrop-blur-sm rounded-full border border-border">
                    <span className="text-xs font-medium text-foreground">
                      {r.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 space-y-2">

                  <h2 className="font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                    {r.name}
                  </h2>

                  <p className="text-sm text-muted-foreground line-clamp-2">
                    Explore restaurant menu and popular dishes
                  </p>

                  <div className="flex items-center justify-between pt-1">

                    <p className="text-xs text-muted-foreground">
                      Restaurant
                    </p>

                    <p className="text-xs font-medium text-primary">
                      View menu →
                    </p>

                  </div>
                </div>

              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}