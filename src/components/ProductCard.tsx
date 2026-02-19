type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  rating: number;
};

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 p-5 flex flex-col">
      
      <div className="h-56 flex items-center justify-center mb-4 bg-gray-50 rounded-xl">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain"
        />
      </div>

      <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">
        {product.title}
      </h3>

      <p className="text-2xl font-bold text-indigo-600 mt-2">
        ₹{product.price}
      </p>

      <div className="text-sm text-yellow-500 mt-1">
        ⭐ {product.rating}
      </div>

      <button className="mt-5 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 active:scale-95 transition">
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
