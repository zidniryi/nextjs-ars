import {notFound} from 'next/navigation';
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

const validCategories = ['electronics', 'sports', 'home'];

interface PageProps {
	params: Promise<{
		category: string;
	}>;
}

export default async function CategoryPage({params}: PageProps) {
	const {category} = await params;

	if (!validCategories.includes(category)) {
		notFound();
	}

	const categoryProducts = products.filter(product => product.category === category);
	const subcategories = [...new Set(categoryProducts.map(p => p.subcategory))];

	return (
		<div className="max-w-6xl mx-auto">
			<div className="learning-card">
				<span className="concept-badge">Dynamic Route: [category]</span>

				<div className="mb-6">
					<Link
						href="/products"
						className="text-orange-600 hover:text-orange-700 font-medium mb-4 inline-block"
					>
						← Back to Products
					</Link>
				</div>

				<h1 className="text-3xl font-bold mb-6 capitalize">
					{category} Products
				</h1>

				<p className="text-lg text-gray-600 mb-8">
					Browse our selection of {category} products. We have {categoryProducts.length} items in this category.
				</p>

				<div className="mb-8">
					<h2 className="text-xl font-semibold mb-4">Subcategories</h2>
					<div className="flex flex-wrap gap-3">
						{subcategories.map((subcategory) => (
							<Link
								key={subcategory}
								href={`/products/category/${category}/${subcategory}`}
								className="bg-orange-100 text-orange-800 px-4 py-2 rounded-full hover:bg-orange-200 transition-colors capitalize"
							>
								{subcategory}
							</Link>
						))}
					</div>
				</div>

				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
					{categoryProducts.map((product) => (
						<div key={product.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
							<Image
								src={product.image}
								alt={product.name}
								width={300}
								height={200}
								className="w-full h-48 object-cover"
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
								<div className="mt-3">
									<span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded capitalize">
										{product.subcategory}
									</span>
								</div>
							</div>
						</div>
					))}
				</div>

				<div className="mt-8 p-4 bg-green-50 rounded-lg border border-green-200">
					<h3 className="font-semibold text-green-800 mb-2">Route Information:</h3>
					<div className="text-green-700 text-sm space-y-1">
						<p><strong>Route Pattern:</strong> /products/category/[category]</p>
						<p><strong>Current Category:</strong> {category}</p>
						<p><strong>Access Method:</strong> const {category} = await params</p>
						<p><strong>Type:</strong> Nested dynamic route</p>
						<p><strong>Products Found:</strong> {categoryProducts.length}</p>
					</div>
				</div>
			</div>
		</div>
	);
}
