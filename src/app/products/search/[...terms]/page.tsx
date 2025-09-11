import Image from "next/image";
import Link from 'next/link';

// Mock product data
const products = [
	{
		id: 1,
		name: "Wireless Headphones",
		category: "electronics",
		subcategory: "audio",
		price: 199.99,
		image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop",
		description: "High-quality wireless headphones with noise cancellation",
		tags: ["wireless", "headphones", "audio", "noise-cancellation"]
	},
	{
		id: 2,
		name: "Smartphone",
		category: "electronics",
		subcategory: "phones",
		price: 899.99,
		image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=200&fit=crop",
		description: "Latest generation smartphone with advanced features",
		tags: ["smartphone", "phone", "mobile", "electronics"]
	},
	{
		id: 3,
		name: "Running Shoes",
		category: "sports",
		subcategory: "footwear",
		price: 129.99,
		image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=200&fit=crop",
		description: "Comfortable running shoes for all terrains",
		tags: ["shoes", "running", "sports", "footwear"]
	},
	{
		id: 4,
		name: "Laptop",
		category: "electronics",
		subcategory: "computers",
		price: 1299.99,
		image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop",
		description: "High-performance laptop for work and gaming",
		tags: ["laptop", "computer", "electronics", "gaming"]
	},
	{
		id: 5,
		name: "Yoga Mat",
		category: "sports",
		subcategory: "fitness",
		price: 49.99,
		image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=200&fit=crop",
		description: "Premium yoga mat for comfortable practice",
		tags: ["yoga", "mat", "fitness", "sports"]
	},
	{
		id: 6,
		name: "Coffee Maker",
		category: "home",
		subcategory: "kitchen",
		price: 79.99,
		image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=200&fit=crop",
		description: "Automatic coffee maker for perfect morning brew",
		tags: ["coffee", "maker", "kitchen", "home"]
	}
];

interface PageProps {
	params: Promise<{
		terms: string[];
	}>;
}

export default async function SearchResults({params}: PageProps) {
	const {terms} = await params;
	const searchQuery = terms.join(' ').toLowerCase();

	// Simple search logic - in a real app, you'd use a proper search engine
	const searchResults = products.filter(product => {
		const searchableText = [
			product.name,
			product.description,
			product.category,
			product.subcategory,
			...product.tags
		].join(' ').toLowerCase();

		return terms.some(term =>
			searchableText.includes(term.toLowerCase())
		);
	});

	return (
		<div className="max-w-6xl mx-auto">
			<div className="learning-card">
				<span className="concept-badge">Catch-all Route: [...terms]</span>

				<div className="mb-6">
					<Link
						href="/products"
						className="text-orange-600 hover:text-orange-700 font-medium mb-4 inline-block"
					>
						← Back to Products
					</Link>
				</div>

				<h1 className="text-3xl font-bold mb-6">Search Results</h1>

				<div className="mb-8">
					<p className="text-lg text-gray-600 mb-4">
						Search results for: <span className="font-semibold text-orange-600">&ldquo;{searchQuery}&rdquo;</span>
					</p>
					<p className="text-gray-600">
						Found {searchResults.length} product{searchResults.length !== 1 ? 's' : ''} matching your search.
					</p>
				</div>

				{searchResults.length > 0 ? (
					<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
						{searchResults.map((product) => (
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
									<div className="mt-3 flex flex-wrap gap-1">
										{product.tags.map((tag) => (
											<span
												key={tag}
												className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
											>
												{tag}
											</span>
										))}
									</div>
								</div>
							</div>
						))}
					</div>
				) : (
					<div className="text-center py-12">
						<div className="text-gray-400 text-6xl mb-4">🔍</div>
						<h2 className="text-2xl font-semibold text-gray-600 mb-2">No products found</h2>
						<p className="text-gray-500 mb-6">
							Try adjusting your search terms or browse our categories.
						</p>
						<Link
							href="/products"
							className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors"
						>
							Browse All Products
						</Link>
					</div>
				)}

				<div className="mt-8 p-4 bg-purple-50 rounded-lg border border-purple-200">
					<h3 className="font-semibold text-purple-800 mb-2">Catch-all Route Information:</h3>
					<div className="text-purple-700 text-sm space-y-1">
						<p><strong>Route Pattern:</strong> /products/search/[...terms]</p>
						<p><strong>Search Terms:</strong> {terms.join(', ')}</p>
						<p><strong>Access Method:</strong> const {terms} = await params</p>
						<p><strong>Type:</strong> Catch-all dynamic route</p>
						<p><strong>Example URLs:</strong></p>
						<ul className="ml-4 space-y-1">
							<li>• /products/search/wireless</li>
							<li>• /products/search/wireless/headphones</li>
							<li>• /products/search/electronics/audio/headphones</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
	);
}
