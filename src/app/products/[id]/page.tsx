import {notFound} from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

// Mock product data
const products = {
  "1": {
    id: 1,
    name: "Wireless Headphones",
    category: "electronics",
    subcategory: "audio",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=400&fit=crop",
    description: "High-quality wireless headphones with noise cancellation",
    features: [
      "Active Noise Cancellation",
      "30-hour battery life",
      "Quick charge (5 min = 3 hours)",
      "Premium sound quality",
      "Comfortable over-ear design"
    ],
    specifications: {
      "Battery Life": "30 hours",
      "Charging Time": "2 hours",
      "Connectivity": "Bluetooth 5.0",
      "Weight": "250g",
      "Warranty": "2 years"
    }
  },
  "2": {
    id: 2,
    name: "Smartphone",
    category: "electronics",
    subcategory: "phones",
    price: 899.99,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=400&fit=crop",
    description: "Latest generation smartphone with advanced features",
    features: [
      "6.7-inch OLED display",
      "Triple camera system",
      "5G connectivity",
      "128GB storage",
      "Face ID and Touch ID"
    ],
    specifications: {
      "Display": "6.7-inch OLED",
      "Storage": "128GB",
      "Camera": "Triple 12MP",
      "Battery": "4000mAh",
      "OS": "iOS 17"
    }
  },
  "3": {
    id: 3,
    name: "Running Shoes",
    category: "sports",
    subcategory: "footwear",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=400&fit=crop",
    description: "Comfortable running shoes for all terrains",
    features: [
      "Breathable mesh upper",
      "Responsive cushioning",
      "Durable rubber outsole",
      "Lightweight design",
      "Available in multiple colors"
    ],
    specifications: {
      "Weight": "280g",
      "Drop": "8mm",
      "Upper": "Mesh",
      "Sole": "Rubber",
      "Sizes": "6-12"
    }
  },
  "4": {
    id: 4,
    name: "Laptop",
    category: "electronics",
    subcategory: "computers",
    price: 1299.99,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&h=400&fit=crop",
    description: "High-performance laptop for work and gaming",
    features: [
      "Intel i7 processor",
      "16GB RAM",
      "512GB SSD",
      "15.6-inch 4K display",
      "NVIDIA RTX graphics"
    ],
    specifications: {
      "Processor": "Intel i7-12700H",
      "RAM": "16GB DDR4",
      "Storage": "512GB SSD",
      "Display": "15.6-inch 4K",
      "Graphics": "NVIDIA RTX 3060"
    }
  },
  "5": {
    id: 5,
    name: "Yoga Mat",
    category: "sports",
    subcategory: "fitness",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&h=400&fit=crop",
    description: "Premium yoga mat for comfortable practice",
    features: [
      "Non-slip surface",
      "Extra thick (6mm)",
      "Eco-friendly materials",
      "Easy to clean",
      "Carrying strap included"
    ],
    specifications: {
      "Thickness": "6mm",
      "Length": "183cm",
      "Width": "61cm",
      "Weight": "1.2kg",
      "Material": "TPE"
    }
  },
  "6": {
    id: 6,
    name: "Coffee Maker",
    category: "home",
    subcategory: "kitchen",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&h=400&fit=crop",
    description: "Automatic coffee maker for perfect morning brew",
    features: [
      "Programmable timer",
      "12-cup capacity",
      "Auto shut-off",
      "Permanent filter",
      "Glass carafe"
    ],
    specifications: {
      "Capacity": "12 cups",
      "Power": "1000W",
      "Timer": "24-hour",
      "Filter": "Permanent",
      "Material": "Stainless steel"
    }
  }
};

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductDetail({params}: PageProps) {
  const {id} = await params;
  const product = products[id as keyof typeof products];

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="learning-card">
        <span className="concept-badge">Dynamic Route: [id]</span>

        <div className="mb-6">
          <Link
            href="/products"
            className="text-orange-600 hover:text-orange-700 font-medium mb-4 inline-block"
          >
            ← Back to Products
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <Image
              src={product.image}
              alt={product.name}
              className="w-full h-96 object-cover rounded-lg"
              width={500}
              height={400}
            />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
            <p className="text-xl text-orange-600 font-bold mb-4">${product.price}</p>
            <p className="text-gray-600 mb-6">{product.description}</p>

            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-3">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <span className="text-orange-500 mr-2">✓</span>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4">
              <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors">
                Add to Cart
              </button>
              <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
                Add to Wishlist
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Specifications</h2>
            <div className="space-y-3">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between py-2 border-b border-gray-200">
                  <span className="font-medium text-gray-700">{key}</span>
                  <span className="text-gray-600">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-4">Related Categories</h2>
            <div className="space-y-3">
              <Link
                href={`/products/category/${product.category}`}
                className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <h3 className="font-medium text-gray-900 capitalize">{product.category}</h3>
                <p className="text-sm text-gray-600">Browse all {product.category}</p>
              </Link>
              <Link
                href={`/products/category/${product.category}/${product.subcategory}`}
                className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <h3 className="font-medium text-gray-900 capitalize">{product.subcategory}</h3>
                <p className="text-sm text-gray-600">Browse {product.subcategory} products</p>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-blue-800 mb-2">Route Information:</h3>
          <div className="text-blue-700 text-sm space-y-1">
            <p><strong>Route Pattern:</strong> /products/[id]</p>
            <p><strong>Current ID:</strong> {id}</p>
            <p><strong>Access Method:</strong> const {id} = await params</p>
            <p><strong>Type:</strong> Single dynamic segment</p>
          </div>
        </div>
      </div>
    </div>
  );
}
