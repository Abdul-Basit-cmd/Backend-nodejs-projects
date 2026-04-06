export default function ProductCard({ product }) {
  return (
    <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:scale-105 transition">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="h-48 w-full object-cover"
      />

      <div className="p-4 space-y-2">
        <h2 className="text-lg font-semibold">{product.name}</h2>
        <p className="text-gray-500 text-sm">{product.description}</p>

        <div className="flex justify-between items-center">
          <span className="font-bold text-green-600">
            Rs {product.price}
          </span>
          <span className="text-xs bg-gray-200 px-3 py-1 rounded-full">
            {product.category?.name}
          </span>
        </div>
      </div>
    </div>
  );
}