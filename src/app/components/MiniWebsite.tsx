interface MiniWebsiteProps {
  view: "home" | "product" | "category";
}

export function MiniWebsite({ view }: MiniWebsiteProps) {
  if (view === "home") {
    return (
      <div className="w-full h-full bg-white">
        {/* Mini Header */}
        <div className="bg-black text-white px-4 py-3 flex items-center justify-between">
          <div className="font-bold text-sm">FurniDesign</div>
          <div className="flex gap-3 text-xs">
            <span>Home</span>
            <span>Products</span>
            <span>About</span>
          </div>
        </div>

        {/* Hero Section */}
        <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center px-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Modern Furniture</h1>
            <p className="text-xs text-gray-600 mb-3">Transform your space</p>
            <button className="bg-black text-white px-4 py-1.5 text-xs rounded-full">
              Shop Now
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="px-4 py-6">
          <h2 className="text-sm font-bold mb-3">Shop by Category</h2>
          <div className="grid grid-cols-2 gap-3">
            {["Living Room", "Bedroom", "Dining", "Office"].map((cat) => (
              <div key={cat} className="bg-gray-50 rounded-lg p-3 text-center">
                <div className="w-8 h-8 bg-black rounded-full mx-auto mb-2"></div>
                <p className="text-xs font-medium">{cat}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Products */}
        <div className="px-4 pb-6">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-sm font-bold">Featured</h2>
            <span className="text-xs underline">View All</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[1, 2].map((i) => (
              <div key={i} className="bg-gray-100 rounded-lg overflow-hidden">
                <div className="aspect-square bg-gray-300"></div>
                <div className="p-2">
                  <p className="text-xs font-medium">Modern Sofa</p>
                  <p className="text-xs font-bold">$899</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (view === "product") {
    return (
      <div className="w-full h-full bg-white">
        {/* Header */}
        <div className="bg-white border-b px-4 py-3 flex items-center justify-between">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <div className="font-bold text-sm">Product Details</div>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </div>

        {/* Product Image */}
        <div className="aspect-square bg-gradient-to-br from-gray-200 to-gray-300"></div>

        {/* Product Info */}
        <div className="px-4 py-4">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h1 className="text-lg font-bold">Minimal Sofa</h1>
              <p className="text-xs text-gray-500">Living Room Collection</p>
            </div>
            <p className="text-lg font-bold">$899</p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg key={star} className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 20 20">
                <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
              </svg>
            ))}
            <span className="text-xs text-gray-600 ml-1">(128)</span>
          </div>

          {/* Description */}
          <p className="text-xs text-gray-600 mb-4 leading-relaxed">
            Elegant minimalist sofa with premium fabric upholstery. Features solid wood frame and comfortable cushions.
          </p>

          {/* Color Options */}
          <div className="mb-4">
            <p className="text-xs font-medium mb-2">Color</p>
            <div className="flex gap-2">
              <div className="w-6 h-6 rounded-full bg-gray-800 border-2 border-black"></div>
              <div className="w-6 h-6 rounded-full bg-gray-400 border border-gray-300"></div>
              <div className="w-6 h-6 rounded-full bg-blue-900 border border-gray-300"></div>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button className="w-full bg-black text-white py-3 rounded-full text-sm font-medium">
            Add to Cart
          </button>
        </div>
      </div>
    );
  }

  // Category view
  return (
    <div className="w-full h-full bg-white">
      {/* Header */}
      <div className="bg-white border-b px-4 py-3 flex items-center justify-between">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        <div className="font-bold text-sm">Living Room</div>
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </div>

      {/* Filters */}
      <div className="px-4 py-3 border-b">
        <div className="flex gap-2 overflow-x-auto">
          {["All", "Sofas", "Chairs", "Tables", "Storage"].map((filter) => (
            <button
              key={filter}
              className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap ${
                filter === "All" ? "bg-black text-white" : "bg-gray-100"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="p-4">
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white rounded-lg overflow-hidden border border-gray-200">
              <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200"></div>
              <div className="p-2">
                <p className="text-xs font-medium mb-0.5">Modern Item {i}</p>
                <p className="text-xs text-gray-500 mb-1">Living Room</p>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold">${499 + i * 100}</p>
                  <div className="flex gap-0.5">
                    <svg className="w-2.5 h-2.5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                    <span className="text-xs text-gray-600">4.5</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
