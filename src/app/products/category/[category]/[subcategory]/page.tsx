import {notFound} from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

// Mock product data (same as other pages)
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
		price: 89.99,
		image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=200&fit=crop",
		description: "Automatic coffee maker for perfect morning brew"
	},
	{
		id: 7,
		name: "T-Shirt",
		category: "clothing",
		subcategory: "shirts",
		price: 24.99,
		image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=200&fit=crop",
		description: "Comfortable cotton t-shirt in various colors"
	},
	{
		id: 8,
		name: "Jeans",
		category: "clothing",
		subcategory: "pants",
		price: 79.99,
		image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=200&fit=crop",
		description: "Classic denim jeans with perfect fit"
	}
];

interface PageProps {
	params: Promise<{
		category: string;
		subcategory: string;
	}>;
}

export default async function SubcategoryPage({params}: PageProps) {
	const {category, subcategory} = await params;

	// Filter products by both category and subcategory
	const filteredProducts = products.filter(
		product => product.category === category && product.subcategory === subcategory
	);

	if (filteredProducts.length === 0) {
		notFound();
	}

	return (
		<div className="max-w-6xl mx-auto">
			<div className="learning-card">
				<span className="concept-badge">Nested Dynamic Routes</span>

				<div className="mb-6">
					<Link
						href="/products"
						className="text-orange-600 hover:text-orange-700 font-medium mb-4 inline-block"
					>
						← Back to Products
					</Link>
					<Link
						href={`/products/category/${category}`}
						className="text-orange-600 hover:text-orange-700 font-medium mb-4 inline-block ml-4"
					>
						← Back to {category.charAt(0).toUpperCase() + category.slice(1)}
					</Link>
				</div>

				<h1 className="text-3xl font-bold mb-2">
					{category.charAt(0).toUpperCase() + category.slice(1)} - {subcategory.charAt(0).toUpperCase() + subcategory.slice(1)}
				</h1>
				<p className="text-gray-600 mb-8">
					Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} in {subcategory}
				</p>

				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
					{filteredProducts.map((product) => (
						<div key={product.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
							<Image
								src={product.image}
								alt={product.name}
								width={300}
								height={200}
								className="w-full h-48 object-cover"
							/>
							<div className="p-4">
								<h3 className="text-lg font-semibold mb-2">{product.name}</h3>
								<p className="text-gray-600 text-sm mb-3">{product.description}</p>
								<div className="flex justify-between items-center">
									<span className="text-xl font-bold text-orange-600">${product.price}</span>
									<Link
										href={`/products/${product.id}`}
										className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 transition-colors"
									>
										View Details
									</Link>
								</div>
								<div className="flex gap-2 mt-3">
									<Link
										href={`/products/category/${product.category}`}
										className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
									>
										{product.category}
									</Link>
									<span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 rounded">
										{product.subcategory}
									</span>
								</div>
							</div>
						</div>
					))}
				</div>

				<div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
					<h3 className="font-semibold text-blue-800 mb-2">Route Information:</h3>
					<p className="text-blue-700 text-sm">
						<strong>Current Route:</strong> /products/category/[category]/[subcategory]
					</p>
					<p className="text-blue-700 text-sm">
						<strong>Category:</strong> {category} | <strong>Subcategory:</strong> {subcategory}
					</p>
				</div>

				<div className="mt-4 p-4 bg-orange-50 rounded-lg border border-orange-200">
					<h3 className="font-semibold text-orange-800 mb-2">This Page Demonstrates:</h3>
					<ul className="text-orange-700 text-sm space-y-1">
						<li>• Nested dynamic routes with multiple parameters</li>
						<li>• Filtering data by multiple criteria</li>
						<li>• Breadcrumb navigation</li>
						<li>• 404 handling for invalid combinations</li>
					</ul>
				</div>
			</div>
		</div>
	);
}

// Generate static params for all category/subcategory combinations
export async function generateStaticParams() {
	const categorySubcategoryPairs = [
		{category: 'electronics', subcategory: 'audio'},
		{category: 'electronics', subcategory: 'phones'},
		{category: 'electronics', subcategory: 'computers'},
		{category: 'sports', subcategory: 'footwear'},
		{category: 'sports', subcategory: 'fitness'},
		{category: 'home', subcategory: 'kitchen'},
		{category: 'clothing', subcategory: 'shirts'},
		{category: 'clothing', subcategory: 'pants'},
	];

	return categorySubcategoryPairs;
}
