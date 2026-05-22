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
    id: "b1",
    name: "Classic Cheeseburger",
    description: "Juicy beef patty, cheddar, lettuce, tomato, special sauce",
    price: 12.99,
    rating: 4.8,
    prep_time: "15-20 min",
    categories: { name: "burgers" },
    restaurants: { name: "Burger Palace", slug: "burger-palace" },
    image_url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
  },
  {
  id: "b2",
  name: "BBQ Bacon Burger",
  description: "Smoky BBQ sauce, crispy bacon, cheddar cheese",
  price: 14.99,
  rating: 4.7,
  prep_time: "15-20 min",
  categories: { name: "burgers" },
  restaurants: { name: "Burger Palace", slug: "burger-palace" },
  image_url: "https://images.unsplash.com/photo-1550547660-d9450f859349"
},
{
  id: "b3",
  name: "Double Smash Burger",
  description: "Two smashed beef patties with melted cheese",
  price: 15.99,
  rating: 4.9,
  prep_time: "15-20 min",
  categories: { name: "burgers" },
  restaurants: { name: "Burger Palace", slug: "burger-palace" },
  image_url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
},
{
  id: "b4",
  name: "Chicken Burger",
  description: "Crispy chicken fillet with mayo and lettuce",
  price: 11.99,
  rating: 4.6,
  prep_time: "15-20 min",
  categories: { name: "burgers" },
  restaurants: { name: "Burger Palace", slug: "burger-palace" },
  image_url: "https://images.unsplash.com/photo-1606755962773-d324e0a13086"
},
{
  id: "b5",
  name: "Spicy Jalapeño Burger",
  description: "Beef patty with jalapeños and spicy sauce",
  price: 13.99,
  rating: 4.7,
  prep_time: "15-20 min",
  categories: { name: "burgers" },
  restaurants: { name: "Burger Palace", slug: "burger-palace" },
  image_url: "https://images.unsplash.com/photo-1553979459-d2229ba7433b"
},

  // ================= PIZZA =================
  {
  id: "p1",
  name: "Margherita Pizza",
  description: "Fresh mozzarella, basil, tomato sauce",
  price: 16.99,
  rating: 4.9,
  prep_time: "20-25 min",
  categories: { name: "pizza" },
  restaurants: { name: "Pizza Heaven", slug: "pizza-heaven" },
  image_url: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002"
},
{
  id: "p2",
  name: "Pepperoni Pizza",
  description: "Classic pepperoni pizza",
  price: 17.99,
  rating: 4.8,
  prep_time: "20-25 min",
  categories: { name: "pizza" },
  restaurants: { name: "Pizza Heaven", slug: "pizza-heaven" },
  image_url: "https://images.unsplash.com/photo-1628840042765-356cda07504e"
},
{
  id: "p3",
  name: "Hawaiian Pizza",
  description: "Ham, pineapple, mozzarella cheese",
  price: 17.49,
  rating: 4.6,
  prep_time: "20-25 min",
  categories: { name: "pizza" },
  restaurants: { name: "Pizza Heaven", slug: "pizza-heaven" },
  image_url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"
},
{
  id: "p4",
  name: "Four Cheese Pizza",
  description: "Mozzarella, cheddar, parmesan, blue cheese",
  price: 18.99,
  rating: 4.8,
  prep_time: "20-25 min",
  categories: { name: "pizza" },
  restaurants: { name: "Pizza Heaven", slug: "pizza-heaven" },
  image_url: "https://images.unsplash.com/photo-1732223229355-95a1433404bf"
},
{
  id: "p5",
  name: "BBQ Chicken Pizza",
  description: "Chicken, BBQ sauce, onions, mozzarella",
  price: 18.49,
  rating: 4.7,
  prep_time: "20-25 min",
  categories: { name: "pizza" },
  restaurants: { name: "Pizza Heaven", slug: "pizza-heaven" },
  image_url: "https://images.unsplash.com/photo-1655471264223-b07ce84d521c"
},

  // ================= SUSHI =================
 {
  id: "s1",
  name: "Spicy Tuna Roll",
  description: "Fresh tuna with spicy mayo",
  price: 14.99,
  rating: 4.7,
  prep_time: "10-15 min",
  categories: { name: "sushi" },
  restaurants: { name: "Sushi Master", slug: "sushi-master" },
  image_url: "https://images.unsplash.com/photo-1648146299257-080ffe5968f8"
},
{
  id: "s2",
  name: "California Roll",
  description: "Crab, avocado, cucumber",
  price: 13.99,
  rating: 4.6,
  prep_time: "10-15 min",
  categories: { name: "sushi" },
  restaurants: { name: "Sushi Master", slug: "sushi-master" },
  image_url: "https://images.unsplash.com/photo-1559410545-0bdcd187e0a6"
},
{
  id: "s3",
  name: "Salmon Nigiri",
  description: "Fresh salmon over rice",
  price: 15.99,
  rating: 4.8,
  prep_time: "10-15 min",
  categories: { name: "sushi" },
  restaurants: { name: "Sushi Master", slug: "sushi-master" },
  image_url: "https://images.unsplash.com/photo-1562158074-d49fbeffcc91"
},
{
  id: "s4",
  name: "Dragon Roll",
  description: "Eel, avocado, cucumber, topped with sauce",
  price: 16.99,
  rating: 4.9,
  prep_time: "10-15 min",
  categories: { name: "sushi" },
  restaurants: { name: "Sushi Master", slug: "sushi-master" },
  image_url: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351"
},
{
  id: "s5",
  name: "Tempura Roll",
  description: "Crispy shrimp tempura roll",
  price: 14.49,
  rating: 4.5,
  prep_time: "10-15 min",
  categories: { name: "sushi" },
  restaurants: { name: "Sushi Master", slug: "sushi-master" },
  image_url: "https://images.unsplash.com/photo-1607301405390-d831c242f59b"
},

  // ================= MEXICAN =================
{
  id: "m1",
  name: "Chicken Tacos",
  description: "Soft tacos with grilled chicken",
  price: 11.99,
  rating: 4.6,
  prep_time: "15-20 min",
  categories: { name: "mexican" },
  restaurants: { name: "Taco Fiesta", slug: "taco-fiesta" },
  image_url: "https://images.unsplash.com/photo-1601050690597-df0568f70950"
},
{
  id: "m2",
  name: "Beef Burrito",
  description: "Rice, beans, beef wrapped in tortilla",
  price: 13.99,
  rating: 4.7,
  prep_time: "15-20 min",
  categories: { name: "mexican" },
  restaurants: { name: "Taco Fiesta", slug: "taco-fiesta" },
  image_url: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f"
},
{
  id: "m3",
  name: "Quesadilla",
  description: "Cheese melted in grilled tortilla",
  price: 10.99,
  rating: 4.4,
  prep_time: "10-15 min",
  categories: { name: "mexican" },
  restaurants: { name: "Taco Fiesta", slug: "taco-fiesta" },
  image_url: "https://images.unsplash.com/photo-1618040996337-56904b7850b9"
},
{
  id: "m4",
  name: "Nachos Supreme",
  description: "Cheese, beef, jalapeños, salsa",
  price: 10.99,
  rating: 4.5,
  prep_time: "10-15 min",
  categories: { name: "mexican" },
  restaurants: { name: "Taco Fiesta", slug: "taco-fiesta" },
  image_url: "https://images.unsplash.com/photo-1582170090097-b251ddbbf7f3"
},
{
  id: "m5",
  name: "Chicken Enchiladas",
  description: "Rolled tortillas with spicy sauce",
  price: 12.99,
  rating: 4.6,
  prep_time: "15-20 min",
  categories: { name: "mexican" },
  restaurants: { name: "Taco Fiesta", slug: "taco-fiesta" },
  image_url: "https://images.unsplash.com/photo-1600891964092-4316c288032e"
},

  // ================= THAI =================
{
  id: "t1",
  name: "Pad Thai",
  description: "Stir-fried noodles with shrimp and peanuts",
  price: 13.99,
  rating: 4.8,
  prep_time: "20-25 min",
  categories: { name: "thai" },
  restaurants: { name: "Thai Orchid", slug: "thai-orchid" },
  image_url: "https://images.unsplash.com/photo-1637806930600-37fa8892069d"
},
{
  id: "t2",
  name: "Green Curry",
  description: "Spicy coconut curry with chicken",
  price: 14.99,
  rating: 4.7,
  prep_time: "20-25 min",
  categories: { name: "thai" },
  restaurants: { name: "Thai Orchid", slug: "thai-orchid" },
  image_url: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398"
},
{
  id: "t3",
  name: "Tom Yum Soup",
  description: "Hot and sour shrimp soup",
  price: 12.99,
  rating: 4.6,
  prep_time: "15-20 min",
  categories: { name: "thai" },
  restaurants: { name: "Thai Orchid", slug: "thai-orchid" },
  image_url: "https://images.unsplash.com/photo-1571809839227-b2ac3d261257"
},
{
  id: "t4",
  name: "Thai Fried Rice",
  description: "Jasmine rice with vegetables",
  price: 11.99,
  rating: 4.5,
  prep_time: "15-20 min",
  categories: { name: "thai" },
  restaurants: { name: "Thai Orchid", slug: "thai-orchid" },
  image_url: "https://images.unsplash.com/photo-1603133872878-684f208fb84b"
},
{
  id: "t5",
  name: "Mango Sticky Rice",
  description: "Sweet coconut rice with mango",
  price: 9.99,
  rating: 4.9,
  prep_time: "10 min",
  categories: { name: "thai" },
  restaurants: { name: "Thai Orchid", slug: "thai-orchid" },
  image_url: "https://images.unsplash.com/photo-1705234384751-84081009588e"
},
{
  id: "g1",
  name: "Caesar Salad",
  description: "Romaine lettuce, parmesan, croutons",
  price: 9.99,
  rating: 4.5,
  prep_time: "5-10 min",
  categories: { name: "salads" },
  restaurants: { name: "Green Garden", slug: "green-garden" },
  image_url: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9"
},
{
  id: "g2",
  name: "Greek Salad",
  description: "Tomatoes, cucumber, feta cheese",
  price: 10.99,
  rating: 4.6,
  prep_time: "5-10 min",
  categories: { name: "salads" },
  restaurants: { name: "Green Garden", slug: "green-garden" },
  image_url: "https://images.unsplash.com/photo-1540420773420-3366772f4999"
},
{
  id: "g3",
  name: "Chicken Avocado Salad",
  description: "Grilled chicken with avocado",
  price: 11.99,
  rating: 4.7,
  prep_time: "5-10 min",
  categories: { name: "salads" },
  restaurants: { name: "Green Garden", slug: "green-garden" },
  image_url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
},
{
  id: "g4",
  name: "Quinoa Power Bowl",
  description: "Healthy quinoa with vegetables",
  price: 10.49,
  rating: 4.5,
  prep_time: "5-10 min",
  categories: { name: "salads" },
  restaurants: { name: "Green Garden", slug: "green-garden" },
  image_url: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"
},
{
  id: "g5",
  name: "Fruit Salad",
  description: "Fresh seasonal fruits",
  price: 8.99,
  rating: 4.6,
  prep_time: "5 min",
  categories: { name: "salads" },
  restaurants: { name: "green-garden", slug: "green-garden" },
  image_url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"
},
{
  id: "i1",
  name: "Chicken Tikka Masala",
  description: "Creamy tomato curry chicken",
  price: 15.99,
  rating: 4.9,
  prep_time: "25-30 min",
  categories: { name: "indian" },
  restaurants: { name: "Spice Route", slug: "spice-route" },
  image_url: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398"
},
{
  id: "i2",
  name: "Butter Chicken",
  description: "Rich creamy chicken curry",
  price: 16.49,
  rating: 4.8,
  prep_time: "25-30 min",
  categories: { name: "indian" },
  restaurants: { name: "Spice Route", slug: "spice-route" },
  image_url: "https://images.unsplash.com/photo-1603496987351-f84a3ba5ec85"
},
{
  id: "i3",
  name: "Biryani Rice",
  description: "Spiced basmati rice with chicken",
  price: 14.99,
  rating: 4.7,
  prep_time: "25-30 min",
  categories: { name: "indian" },
  restaurants: { name: "Spice Route", slug: "spice-route" },
  image_url: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a"
},
{
  id: "i4",
  name: "Palak Paneer",
  description: "Spinach curry with cheese",
  price: 13.99,
  rating: 4.6,
  prep_time: "20-25 min",
  categories: { name: "indian" },
  restaurants: { name: "Spice Route", slug: "spice-route" },
  image_url: "https://images.unsplash.com/photo-1601050690597-df0568f70950"
},
{
  id: "i5",
  name: "Chicken Curry",
  description: "Traditional spicy curry",
  price: 15.49,
  rating: 4.7,
  prep_time: "25-30 min",
  categories: { name: "indian" },
  restaurants: { name: "Spice Route", slug: "spice-route" },
  image_url: "https://images.unsplash.com/photo-1708782344490-9026aaa5eec7"
},
{
  id: "c1",
  name: "Chicken Fried Rice",
  description: "Wok-fried rice with chicken",
  price: 10.99,
  rating: 4.6,
  prep_time: "10-15 min",
  categories: { name: "chinese" },
  restaurants: { name: "Dragon Wok", slug: "dragon-wok" },
  image_url: "https://images.unsplash.com/photo-1603133872878-684f208fb84b"
},
{
  id: "c2",
  name: "Sweet and Sour Pork",
  description: "Crispy pork with sauce",
  price: 12.99,
  rating: 4.7,
  prep_time: "15-20 min",
  categories: { name: "chinese" },
  restaurants: { name: "Dragon Wok", slug: "dragon-wok" },
  image_url: "https://images.unsplash.com/photo-1623689046286-01d812cc8bad"
},
{
  id: "c3",
  name: "Kung Pao Chicken",
  description: "Spicy chicken with peanuts",
  price: 13.49,
  rating: 4.8,
  prep_time: "15-20 min",
  categories: { name: "chinese" },
  restaurants: { name: "Dragon Wok", slug: "dragon-wok" },
  image_url: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143"
},
{
  id: "c4",
  name: "Beef Broccoli",
  description: "Stir-fried beef with broccoli",
  price: 12.49,
  rating: 4.5,
  prep_time: "10-15 min",
  categories: { name: "chinese" },
  restaurants: { name: "Dragon Wok", slug: "dragon-wok" },
  image_url: "https://images.unsplash.com/photo-1760504526069-ff0f8bf6e4ca"
},
{
  id: "c5",
  name: "Lo Mein Noodles",
  description: "Soft noodles with vegetables",
  price: 11.99,
  rating: 4.6,
  prep_time: "10-15 min",
  categories: { name: "chinese" },
  restaurants: { name: "Dragon Wok", slug: "dragon-wok" },
  image_url: "https://images.unsplash.com/photo-1585032226651-759b368d7246"
},
{
  id: "d1",
  name: "Chocolate Lava Cake",
  description: "Warm molten chocolate cake",
  price: 6.99,
  rating: 4.9,
  prep_time: "10-12 min",
  categories: { name: "desserts" },
  restaurants: { name: "Sweet Treats", slug: "sweet-treats" },
  image_url: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c"
},
{
  id: "d2",
  name: "Cheesecake",
  description: "Creamy New York cheesecake",
  price: 7.99,
  rating: 4.8,
  prep_time: "10 min",
  categories: { name: "desserts" },
  restaurants: { name: "Sweet Treats", slug: "sweet-treats" },
  image_url: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad"
},
{
  id: "d3",
  name: "Ice Cream Sundae",
  description: "Vanilla ice cream with toppings",
  price: 5.99,
  rating: 4.7,
  prep_time: "5 min",
  categories: { name: "desserts" },
  restaurants: { name: "Sweet Treats", slug: "sweet-treats" },
  image_url: "https://images.unsplash.com/photo-1563805042-7684c019e1cb"
},
{
  id: "d4",
  name: "Brownie Fudge",
  description: "Chocolate brownie with fudge",
  price: 6.49,
  rating: 4.6,
  prep_time: "10 min",
  categories: { name: "desserts" },
  restaurants: { name: "Sweet Treats", slug: "sweet-treats" },
  image_url: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c"
},
{
  id: "d5",
  name: "Apple Pie",
  description: "Warm baked apple pie",
  price: 6.99,
  rating: 4.7,
  prep_time: "10 min",
  categories: { name: "desserts" },
  restaurants: { name: "Sweet Treats", slug: "sweet-treats" },
  image_url: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13"
},
{
    id: "dr1",
    name: "Iced Caramel Latte",
    description: "Espresso with milk and caramel",
    price: 4.99,
    rating: 4.6,
    prep_time: "5 min",
    categories: { name: "drinks" },
    restaurants: { name: "Cafe Brew", slug: "cafe-brew" },
    image_url: "https://images.unsplash.com/photo-1511920170033-f8396924c348"
  },
  {
    id: "dr2",
    name: "Milk Tea",
    description: "Classic brown sugar milk tea",
    price: 4.49,
    rating: 4.8,
    prep_time: "5 min",
    categories: { name: "drinks" },
    restaurants: { name: "Cafe Brew", slug: "cafe-brew" },
    image_url: "https://images.unsplash.com/photo-1558857563-b371033873b8"
  },
  {
    id: "dr3",
    name: "Mango Smoothie",
    description: "Fresh mango blended smoothie",
    price: 5.49,
    rating: 4.7,
    prep_time: "5 min",
    categories: { name: "drinks" },
    restaurants: { name: "Cafe Brew", slug: "cafe-brew" },
    image_url: "https://images.unsplash.com/photo-1505252585461-04db1eb84625"
  },
  {
    id: "dr4",
    name: "Coca Cola",
    description: "Chilled soft drink",
    price: 2.99,
    rating: 4.5,
    prep_time: "1 min",
    categories: { name: "drinks" },
    restaurants: { name: "Cafe Brew", slug: "cafe-brew" },
    image_url: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97"
  },
  {
    id: "dr5",
    name: "Iced Lemon Tea",
    description: "Refreshing lemon iced tea",
    price: 3.99,
    rating: 4.6,
    prep_time: "3 min",
    categories: { name: "drinks" },
    restaurants: { name: "Cafe Brew", slug: "cafe-brew" },
    image_url: "https://images.unsplash.com/photo-1556679343-c7306c1976bc"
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