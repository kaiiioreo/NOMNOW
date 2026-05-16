"use client";

import { useState } from "react";
import useSWR from "swr";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CategoryBar } from "@/components/category-bar";
import { MenuGrid } from "@/components/menu-grid";
import { CartDrawer, CartItem } from "@/components/cart-drawer";
import { AuthModal } from "@/components/auth-modal";
import { useUser } from "@/hooks/use-user";
import { MenuItem } from "@/components/menu-item-card";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

/* =========================
   FIXED CATEGORY TYPE
========================= */
type Category =
  | "all"
  | "burgers"
  | "pizza"
  | "sushi"
  | "mexican"
  | "chinese"
  | "indian"
  | "salads"
  | "desserts"
  | "drinks";

/* =========================
   SAMPLE MENU DATA
========================= */
const sampleMenuItems: MenuItem[] = [
  /* ================= BURGERS ================= */
  {
    id: "1",
    name: "Classic Cheeseburger",
    description: "Juicy beef patty with cheddar, lettuce, tomato, and special sauce",
    price: 12.99,
    rating: 4.8,
    prep_time: "15-20 min",
    categories: { name: "burgers" },
    restaurants: { name: "Burger Palace", slug: "burger-palace" },
  },
  {
    id: "2",
    name: "BBQ Bacon Burger",
    description: "Smoky BBQ sauce, crispy bacon, onion rings, cheddar",
    price: 14.99,
    rating: 4.7,
    prep_time: "15-20 min",
    categories: { name: "burgers" },
    restaurants: { name: "Burger Palace", slug: "burger-palace" },
  },
  {
    id: "3",
    name: "Double Smash Burger",
    description: "Two smashed beef patties with cheese and pickles",
    price: 15.99,
    rating: 4.9,
    prep_time: "15-20 min",
    categories: { name: "burgers" },
    restaurants: { name: "Burger Palace", slug: "burger-palace" },
  },
  {
    id: "4",
    name: "Mushroom Swiss Burger",
    description: "Beef patty topped with sautéed mushrooms and Swiss cheese",
    price: 13.99,
    rating: 4.6,
    prep_time: "15-20 min",
    categories: { name: "burgers" },
    restaurants: { name: "Burger Palace", slug: "burger-palace" },
  },
  {
    id: "5",
    name: "Spicy Jalapeño Burger",
    description: "Spicy beef burger with jalapeños and pepper jack cheese",
    price: 13.49,
    rating: 4.5,
    prep_time: "15-20 min",
    categories: { name: "burgers" },
    restaurants: { name: "Burger Palace", slug: "burger-palace" },
  },

  /* ================= PIZZA ================= */
  {
    id: "6",
    name: "Margherita Pizza",
    description: "Fresh mozzarella, tomatoes, basil",
    price: 16.99,
    rating: 4.9,
    prep_time: "20-25 min",
    categories: { name: "pizza" },
    restaurants: { name: "Pizza Heaven", slug: "pizza-heaven" },
  },
  {
    id: "7",
    name: "Pepperoni Pizza",
    description: "Classic pepperoni pizza",
    price: 17.99,
    rating: 4.8,
    prep_time: "20-25 min",
    categories: { name: "pizza" },
    restaurants: { name: "Pizza Heaven", slug: "pizza-heaven" },
  },
  {
    id: "8",
    name: "Hawaiian Pizza",
    description: "Ham, pineapple, mozzarella cheese",
    price: 17.49,
    rating: 4.6,
    prep_time: "20-25 min",
    categories: { name: "pizza" },
    restaurants: { name: "Pizza Heaven", slug: "pizza-heaven" },
  },
  {
    id: "9",
    name: "Four Cheese Pizza",
    description: "Mozzarella, cheddar, parmesan, blue cheese",
    price: 18.99,
    rating: 4.8,
    prep_time: "20-25 min",
    categories: { name: "pizza" },
    restaurants: { name: "Pizza Heaven", slug: "pizza-heaven" },
  },
  {
    id: "10",
    name: "BBQ Chicken Pizza",
    description: "Chicken, BBQ sauce, onions, mozzarella",
    price: 18.49,
    rating: 4.7,
    prep_time: "20-25 min",
    categories: { name: "pizza" },
    restaurants: { name: "Pizza Heaven", slug: "pizza-heaven" },
  },

  /* ================= SUSHI ================= */
  {
    id: "11",
    name: "Spicy Tuna Roll",
    description: "Fresh tuna with spicy mayo",
    price: 14.99,
    rating: 4.7,
    prep_time: "10-15 min",
    categories: { name: "sushi" },
    restaurants: { name: "Sushi Master", slug: "sushi-master" },
  },
  {
    id: "12",
    name: "California Roll",
    description: "Crab, avocado, cucumber",
    price: 13.99,
    rating: 4.6,
    prep_time: "10-15 min",
    categories: { name: "sushi" },
    restaurants: { name: "Sushi Master", slug: "sushi-master" },
  },
  {
    id: "13",
    name: "Salmon Nigiri",
    description: "Fresh salmon over rice",
    price: 15.99,
    rating: 4.8,
    prep_time: "10-15 min",
    categories: { name: "sushi" },
    restaurants: { name: "Sushi Master", slug: "sushi-master" },
  },
  {
    id: "14",
    name: "Dragon Roll",
    description: "Eel, avocado, cucumber, topped with sauce",
    price: 16.99,
    rating: 4.9,
    prep_time: "10-15 min",
    categories: { name: "sushi" },
    restaurants: { name: "Sushi Master", slug: "sushi-master" },
  },
  {
    id: "15",
    name: "Tempura Roll",
    description: "Crispy shrimp tempura roll",
    price: 14.49,
    rating: 4.5,
    prep_time: "10-15 min",
    categories: { name: "sushi" },
    restaurants: { name: "Sushi Master", slug: "sushi-master" },
  },

  /* ================= MEXICAN ================= */
  {
    id: "16",
    name: "Chicken Tacos",
    description: "Soft tacos with grilled chicken",
    price: 11.99,
    rating: 4.6,
    prep_time: "15-20 min",
    categories: { name: "mexican" },
    restaurants: { name: "Taco Fiesta", slug: "taco-fiesta" },
  },
  {
    id: "17",
    name: "Beef Burrito",
    description: "Rice, beans, beef, cheese",
    price: 13.99,
    rating: 4.7,
    prep_time: "15-20 min",
    categories: { name: "mexican" },
    restaurants: { name: "Taco Fiesta", slug: "taco-fiesta" },
  },
  {
    id: "18",
    name: "Nachos Supreme",
    description: "Cheese, beef, jalapeños, salsa",
    price: 10.99,
    rating: 4.5,
    prep_time: "10-15 min",
    categories: { name: "mexican" },
    restaurants: { name: "Taco Fiesta", slug: "taco-fiesta" },
  },
  {
    id: "19",
    name: "Quesadilla",
    description: "Cheese melted in grilled tortilla",
    price: 9.99,
    rating: 4.4,
    prep_time: "10-15 min",
    categories: { name: "mexican" },
    restaurants: { name: "Taco Fiesta", slug: "taco-fiesta" },
  },
  {
    id: "20",
    name: "Chicken Enchiladas",
    description: "Rolled tortillas with spicy sauce",
    price: 12.99,
    rating: 4.6,
    prep_time: "15-20 min",
    categories: { name: "mexican" },
    restaurants: { name: "Taco Fiesta", slug: "taco-fiesta" },
  },

  /* ================= CHINESE ================= */
  {
    id: "21",
    name: "Chicken Fried Rice",
    description: "Wok-fried rice with chicken",
    price: 10.99,
    rating: 4.6,
    prep_time: "10-15 min",
    categories: { name: "chinese" },
    restaurants: { name: "Dragon Wok", slug: "dragon-wok" },
  },
  {
    id: "22",
    name: "Sweet and Sour Pork",
    description: "Crispy pork with sweet sauce",
    price: 12.99,
    rating: 4.7,
    prep_time: "15-20 min",
    categories: { name: "chinese" },
    restaurants: { name: "Dragon Wok", slug: "dragon-wok" },
  },
  {
    id: "23",
    name: "Kung Pao Chicken",
    description: "Spicy chicken with peanuts",
    price: 13.49,
    rating: 4.8,
    prep_time: "15-20 min",
    categories: { name: "chinese" },
    restaurants: { name: "Dragon Wok", slug: "dragon-wok" },
  },
  {
    id: "24",
    name: "Beef Broccoli",
    description: "Stir-fried beef with broccoli",
    price: 12.49,
    rating: 4.5,
    prep_time: "10-15 min",
    categories: { name: "chinese" },
    restaurants: { name: "Dragon Wok", slug: "dragon-wok" },
  },
  {
    id: "25",
    name: "Lo Mein Noodles",
    description: "Soft noodles with vegetables",
    price: 11.99,
    rating: 4.6,
    prep_time: "10-15 min",
    categories: { name: "chinese" },
    restaurants: { name: "Dragon Wok", slug: "dragon-wok" },
  },

  /* ================= INDIAN ================= */
  {
    id: "26",
    name: "Chicken Tikka Masala",
    description: "Creamy tomato curry chicken",
    price: 15.99,
    rating: 4.9,
    prep_time: "25-30 min",
    categories: { name: "indian" },
    restaurants: { name: "Spice Route", slug: "spice-route" },
  },
  {
    id: "27",
    name: "Butter Chicken",
    description: "Creamy buttery chicken curry",
    price: 16.49,
    rating: 4.8,
    prep_time: "25-30 min",
    categories: { name: "indian" },
    restaurants: { name: "Spice Route", slug: "spice-route" },
  },
  {
    id: "28",
    name: "Biryani Rice",
    description: "Spiced rice with chicken",
    price: 14.99,
    rating: 4.7,
    prep_time: "25-30 min",
    categories: { name: "indian" },
    restaurants: { name: "Spice Route", slug: "spice-route" },
  },
  {
    id: "29",
    name: "Palak Paneer",
    description: "Spinach curry with cheese",
    price: 13.99,
    rating: 4.6,
    prep_time: "20-25 min",
    categories: { name: "indian" },
    restaurants: { name: "Spice Route", slug: "spice-route" },
  },
  {
    id: "30",
    name: "Chicken Curry",
    description: "Traditional spicy chicken curry",
    price: 15.49,
    rating: 4.7,
    prep_time: "25-30 min",
    categories: { name: "indian" },
    restaurants: { name: "Spice Route", slug: "spice-route" },
  },

  /* ================= SALADS ================= */
  {
    id: "31",
    name: "Caesar Salad",
    description: "Romaine lettuce, parmesan, croutons",
    price: 9.99,
    rating: 4.5,
    prep_time: "5-10 min",
    categories: { name: "salads" },
    restaurants: { name: "Green Garden", slug: "green-garden" },
  },
  {
    id: "32",
    name: "Greek Salad",
    description: "Tomatoes, cucumber, feta cheese",
    price: 10.99,
    rating: 4.6,
    prep_time: "5-10 min",
    categories: { name: "salads" },
    restaurants: { name: "Green Garden", slug: "green-garden" },
  },
  {
    id: "33",
    name: "Chicken Avocado Salad",
    description: "Grilled chicken with avocado",
    price: 11.99,
    rating: 4.7,
    prep_time: "5-10 min",
    categories: { name: "salads" },
    restaurants: { name: "Green Garden", slug: "green-garden" },
  },
  {
    id: "34",
    name: "Quinoa Salad",
    description: "Healthy quinoa with veggies",
    price: 10.49,
    rating: 4.5,
    prep_time: "5-10 min",
    categories: { name: "salads" },
    restaurants: { name: "Green Garden", slug: "green-garden" },
  },
  {
    id: "35",
    name: "Fruit Salad",
    description: "Fresh mixed fruits",
    price: 8.99,
    rating: 4.6,
    prep_time: "5 min",
    categories: { name: "salads" },
    restaurants: { name: "Green Garden", slug: "green-garden" },
  },

  /* ================= DESSERTS ================= */
  {
    id: "36",
    name: "Chocolate Lava Cake",
    description: "Warm chocolate cake",
    price: 6.99,
    rating: 4.9,
    prep_time: "10-12 min",
    categories: { name: "desserts" },
    restaurants: { name: "Sweet Treats", slug: "sweet-treats" },
  },
  {
    id: "37",
    name: "Cheesecake",
    description: "Creamy New York cheesecake",
    price: 7.99,
    rating: 4.8,
    prep_time: "10 min",
    categories: { name: "desserts" },
    restaurants: { name: "Sweet Treats", slug: "sweet-treats" },
  },
  {
    id: "38",
    name: "Ice Cream Sundae",
    description: "Vanilla ice cream with toppings",
    price: 5.99,
    rating: 4.7,
    prep_time: "5 min",
    categories: { name: "desserts" },
    restaurants: { name: "Sweet Treats", slug: "sweet-treats" },
  },
  {
    id: "39",
    name: "Brownie Fudge",
    description: "Chocolate brownie with fudge",
    price: 6.49,
    rating: 4.6,
    prep_time: "10 min",
    categories: { name: "desserts" },
    restaurants: { name: "Sweet Treats", slug: "sweet-treats" },
  },
  {
    id: "40",
    name: "Apple Pie",
    description: "Warm baked apple pie",
    price: 6.99,
    rating: 4.7,
    prep_time: "10 min",
    categories: { name: "desserts" },
    restaurants: { name: "Sweet Treats", slug: "sweet-treats" },
  },

  /* ================= DRINKS ================= */
  {
    id: "41",
    name: "Iced Caramel Latte",
    description: "Espresso with milk and caramel",
    price: 4.99,
    rating: 4.6,
    prep_time: "5 min",
    categories: { name: "drinks" },
    restaurants: { name: "Cafe Brew", slug: "cafe-brew" },
  },
  {
    id: "42",
    name: "Milk Tea",
    description: "Classic brown sugar milk tea",
    price: 4.49,
    rating: 4.8,
    prep_time: "5 min",
    categories: { name: "drinks" },
    restaurants: { name: "Cafe Brew", slug: "cafe-brew" },
  },
  {
    id: "43",
    name: "Mango Smoothie",
    description: "Fresh mango blended smoothie",
    price: 5.49,
    rating: 4.7,
    prep_time: "5 min",
    categories: { name: "drinks" },
    restaurants: { name: "Cafe Brew", slug: "cafe-brew" },
  },
  {
    id: "44",
    name: "Coca Cola",
    description: "Chilled soft drink",
    price: 2.99,
    rating: 4.5,
    prep_time: "1 min",
    categories: { name: "drinks" },
    restaurants: { name: "Cafe Brew", slug: "cafe-brew" },
  },
  {
    id: "45",
    name: "Iced Lemon Tea",
    description: "Refreshing lemon iced tea",
    price: 3.99,
    rating: 4.6,
    prep_time: "3 min",
    categories: { name: "drinks" },
    restaurants: { name: "Cafe Brew", slug: "cafe-brew" },
  },
];

export default function MenuPage() {
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [category, setCategory] = useState<Category>("all");
  const handleCategoryChange = (categoryId: string) => {
    setCategory(categoryId as Category);
  };

  const { user, isEmailConfirmed } = useUser();
  const { data } = useSWR("/api/menu", fetcher);

  const menuItems: MenuItem[] = data?.length > 0 ? data : sampleMenuItems;

  /* =========================
     FINAL FIXED FILTER
========================= */
  const filteredItems =
    category === "all"
      ? menuItems
      : menuItems.filter(
          (item) => item.categories?.name === category
        );

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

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
    <div className="min-h-screen flex flex-col bg-background">
      <Header
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        onAuthClick={() => setAuthOpen(true)}
        user={user}
        isEmailConfirmed={isEmailConfirmed}
      />

      <main className="flex-1">
        <CategoryBar onCategoryChange={handleCategoryChange} />

        <MenuGrid
          items={filteredItems}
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

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={() => setAuthOpen(false)}
      />
    </div>
  );
}