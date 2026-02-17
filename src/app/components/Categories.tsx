import { Sofa, Bed, UtensilsCrossed, Laptop, Trees } from "lucide-react";

const categories = [
  { name: "Living Room", icon: Sofa },
  { name: "Bedroom", icon: Bed },
  { name: "Dining", icon: UtensilsCrossed },
  { name: "Office", icon: Laptop },
  { name: "Outdoor", icon: Trees },
];

export function Categories() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.name}
                className="flex flex-col items-center justify-center p-8 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <Icon className="h-12 w-12 mb-4 text-gray-700" />
                <p className="font-semibold">{category.name}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
