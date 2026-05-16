export function RestaurantCard({ restaurant }: any) {
  return (
    <div className="border rounded-xl p-4 shadow hover:shadow-md transition cursor-pointer">
      <h2 className="text-lg font-bold">{restaurant.name}</h2>
      <p className="text-sm text-gray-500">{restaurant.description}</p>
    </div>
  );
}