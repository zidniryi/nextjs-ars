import Link from 'next/link';
import Image from 'next/image';

// Mock product data
const products = [
	{
		id: 1,
		name: "Wireless Headphones",
		category: "electronics",
		subcategory: "audio",
		price: 199.99,
		image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop",
		description: "High-quality wireless headphones with noise cancellation"
	},
	{
		id: 2,
		name: "Smartphone",
		category: "electronics",
		subcategory: "phones",
		price: 899.99,
		image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop",
		description: "Latest generation smartphone with advanced features"
	},
	{
		id: 3,
		name: "Running Shoes",
		category: "sports",
		subcategory: "footwear",
		price: 129.99,
		image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=200&fit=crop",
		description: "Comfortable running shoes for all terrains"
	},
	{
		id: 4,
		name: "Laptop",
		category: "electronics",
		subcategory: "computers",
		price: 1299.99,
		image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop",
		description: "High-performance laptop for work and gaming"
	},
	{
		id: 5,
		name: "Yoga Mat",
		category: "sports",
		subcategory: "fitness",
		price: 49.99,
		image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop",
		description: "Premium yoga mat for comfortable practice"
	},
	{
		id: 6,
		name: "Coffee Maker",
		category: "home",
		subcategory: "kitchen",
		price: 79.99,
		image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=200&fit=crop",
		description: "Automatic coffee maker for perfect morning brew"
	}
];

export default function Products() {
	const categories = [...new Set(products.map(p => p.category))];

	return (
		<div className="max-w-6xl mx-auto">
			<div className="learning-card">
				<span className="concept-badge">Dynamic Routing</span>
				<h1 className="text-3xl font-bold mb-6">Products - Dynamic Routing</h1>

				<div className="mb-8">
					<p className="text-lg text-gray-600 mb-4">
						This page demonstrates various dynamic routing patterns in Next.js. Click on products to see different routing examples.
					</p>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
						<div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
							<h3 className="font-semibold text-blue-800 mb-2">Single Dynamic Route</h3>
							<p className="text-blue-700 text-sm">/products/[id]</p>
							<p className="text-blue-600 text-xs mt-1">Access: params.id</p>
						</div>
						<div className="bg-green-50 p-4 rounded-lg border border-green-200">
							<h3 className="font-semibold text-green-800 mb-2">Catch-all Route</h3>
							<p className="text-green-700 text-sm">/products/[...slug]</p>
							<p className="text-green-600 text-xs mt-1">Access: params.slug (array)</p>
						</div>
						<div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
							<h3 className="font-semibold text-purple-800 mb-2">Optional Catch-all</h3>
							<p className="text-purple-700 text-sm">/products/[[...slug]]</p>
							<p className="text-purple-600 text-xs mt-1">Access: params.slug (optional)</p>
						</div>
					</div>
				</div>

				<h2 className="text-2xl font-semibold mb-6">Browse by Category</h2>
				<div className="flex flex-wrap gap-4 mb-8">
					{categories.map((category) => (
						<Link
							key={category}
							href={`/products/category/${category}`}
							className="bg-orange-100 text-orange-800 px-4 py-2 rounded-full hover:bg-orange-200 transition-colors"
						>
							{category.charAt(0).toUpperCase() + category.slice(1)}
						</Link>
					))}
				</div>

				<h2 className="text-2xl font-semibold mb-6">All Products</h2>
				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
					{products.map((product) => (
						<div key={product.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
							<Image
								src={product.image}
								alt={product.name}
								className="w-full h-48 object-cover"
								width={300}
								height={200}
							/>
							<div className="p-4">
								<h3 className="text-lg font-semibold text-gray-900 mb-2">
									<Link
										href={`/products/${product.id}`}
										className="hover:text-orange-600 transition-colors"
									>
										{product.name}
									</Link>
								</h3>
								<p className="text-gray-600 text-sm mb-3">{product.description}</p>
								<div className="flex justify-between items-center">
									<span className="text-xl font-bold text-orange-600">
										${product.price}
									</span>
									<Link
										href={`/products/${product.id}`}
										className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors text-sm"
									>
										View Details
									</Link>
								</div>
								<div className="mt-3 flex gap-2">
									<Link
										href={`/products/category/${product.category}`}
										className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
									>
										{product.category}
									</Link>
									<Link
										href={`/products/category/${product.category}/${product.subcategory}`}
										className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
									>
										{product.subcategory}
									</Link>
								</div>
							</div>
						</div>
					))}
				</div>

				<div className="mt-8 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
					<h3 className="font-semibold text-yellow-800 mb-2">Dynamic Routing Examples:</h3>
					<ul className="text-yellow-700 text-sm space-y-1">
						<li>• <Link href="/products/1" className="underline">Single product</Link> - /products/[id]</li>
						<li>• <Link href="/products/category/electronics" className="underline">Category</Link> - /products/category/[category]</li>
						<li>• <Link href="/products/category/electronics/audio" className="underline">Subcategory</Link> - /products/category/[category]/[subcategory]</li>
						<li>• <Link href="/products/search/wireless/headphones" className="underline">Search</Link> - /products/search/[...terms]</li>
					</ul>
				</div>
			</div>
		</div>
	);
}
