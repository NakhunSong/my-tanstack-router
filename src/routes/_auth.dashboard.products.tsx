import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { z } from 'zod';

const productsSearchSchema = z.object({
  search: z.string().optional(),
  category: z.array(z.string()).optional().default([]),
  brands: z.array(z.string()).optional().default([]),
  minPrice: z.number().min(0).optional(),
  maxPrice: z.number().min(0).optional(),
  inStock: z.boolean().optional(),
  sortBy: z
    .enum(['name', 'price', 'rating', 'date'])
    .optional()
    .default('name'),
  page: z.number().min(1).optional().default(1),
  limit: z.number().min(1).max(100).optional().default(10),
});

type ProductsSearch = z.infer<typeof productsSearchSchema>;

export const Route = createFileRoute('/_auth/dashboard/products')({
  component: Products,
  validateSearch: productsSearchSchema,
});

function Products() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });

  const mockProducts = [
    {
      id: 1,
      name: 'Laptop Pro',
      price: 1299,
      category: 'electronics',
      brand: 'apple',
    },
    {
      id: 2,
      name: 'Wireless Mouse',
      price: 29,
      category: 'accessories',
      brand: 'logitech',
    },
    {
      id: 3,
      name: 'USB-C Hub',
      price: 59,
      category: 'accessories',
      brand: 'anker',
    },
    {
      id: 4,
      name: 'Monitor 4K',
      price: 599,
      category: 'electronics',
      brand: 'samsung',
    },
    {
      id: 5,
      name: 'Keyboard Mechanical',
      price: 149,
      category: 'accessories',
      brand: 'keychron',
    },
  ];

  const filteredProducts = mockProducts.filter((product) => {
    if (
      search.search &&
      !product.name.toLowerCase().includes(search.search.toLowerCase())
    ) {
      return false;
    }
    if (search.minPrice && product.price < search.minPrice) return false;
    if (search.maxPrice && product.price > search.maxPrice) return false;
    if (
      search.category.length > 0 &&
      !search.category.includes(product.category)
    ) {
      return false;
    }
    if (search.brands.length > 0 && !search.brands.includes(product.brand)) {
      return false;
    }
    return true;
  });

  const handlePriceFilter = (min: number, max: number) => {
    navigate({
      search: (prev) => ({ ...prev, minPrice: min, maxPrice: max, page: 1 }),
    });
  };

  const toggleCategory = (category: string) => {
    navigate({
      search: (prev) => ({
        ...prev,
        category: prev.category?.includes(category)
          ? prev.category.filter((c) => c !== category)
          : [...(prev.category || []), category],
        page: 1,
      }),
    });
  };

  const toggleBrand = (brand: string) => {
    navigate({
      search: (prev) => ({
        ...prev,
        brands: prev.brands?.includes(brand)
          ? prev.brands.filter((b) => b !== brand)
          : [...(prev.brands || []), brand],
        page: 1,
      }),
    });
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Products</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="md:col-span-1">
          <div className="bg-gray-100 p-4 rounded">
            <h3 className="font-semibold mb-3">Filters</h3>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Search</label>
              <input
                type="text"
                value={search.search || ''}
                onChange={(e) =>
                  navigate({
                    search: (prev) => ({
                      ...prev,
                      search: e.target.value,
                      page: 1,
                    }),
                  })
                }
                className="w-full px-3 py-1 border rounded"
                placeholder="Search products..."
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">
                Categories
              </label>
              {['electronics', 'accessories'].map((cat) => (
                <label key={cat} className="flex items-center gap-2 mb-1">
                  <input
                    type="checkbox"
                    checked={search.category.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                  />
                  <span className="text-sm">{cat}</span>
                </label>
              ))}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Brands</label>
              {['apple', 'samsung', 'logitech', 'anker', 'keychron'].map(
                (brand) => (
                  <label key={brand} className="flex items-center gap-2 mb-1">
                    <input
                      type="checkbox"
                      checked={search.brands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                    />
                    <span className="text-sm">{brand}</span>
                  </label>
                ),
              )}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">
                Price Range
              </label>
              <div className="space-y-2">
                <button
                  onClick={() => handlePriceFilter(0, 50)}
                  className="block w-full text-left px-2 py-1 text-sm hover:bg-gray-200 rounded"
                >
                  Under $50
                </button>
                <button
                  onClick={() => handlePriceFilter(50, 200)}
                  className="block w-full text-left px-2 py-1 text-sm hover:bg-gray-200 rounded"
                >
                  $50 - $200
                </button>
                <button
                  onClick={() => handlePriceFilter(200, 1000)}
                  className="block w-full text-left px-2 py-1 text-sm hover:bg-gray-200 rounded"
                >
                  $200 - $1000
                </button>
                <button
                  onClick={() => handlePriceFilter(1000, 10000)}
                  className="block w-full text-left px-2 py-1 text-sm hover:bg-gray-200 rounded"
                >
                  Over $1000
                </button>
              </div>
            </div>

            <div className="mb-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={search.inStock || false}
                  onChange={(e) =>
                    navigate({
                      search: (prev) => ({
                        ...prev,
                        inStock: e.target.checked,
                        page: 1,
                      }),
                    })
                  }
                />
                <span className="text-sm">In Stock Only</span>
              </label>
            </div>
          </div>
        </div>

        <div className="md:col-span-3">
          <div className="bg-white p-4 rounded border">
            <div className="flex justify-between items-center mb-4">
              <div className="text-sm text-gray-600">
                Showing {filteredProducts.length} products
                {search.search && ` for "${search.search}"`}
              </div>
              <select
                value={search.sortBy}
                onChange={(e) =>
                  navigate({
                    search: (prev) => ({
                      ...prev,
                      sortBy: e.target.value as ProductsSearch['sortBy'],
                    }),
                  })
                }
                className="px-3 py-1 border rounded"
              >
                <option value="name">Sort by Name</option>
                <option value="price">Sort by Price</option>
                <option value="rating">Sort by Rating</option>
                <option value="date">Sort by Date</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="border rounded p-4 hover:shadow-lg transition-shadow"
                >
                  <h4 className="font-semibold">{product.name}</h4>
                  <p className="text-lg font-bold text-green-600">
                    ${product.price}
                  </p>
                  <p className="text-sm text-gray-600">
                    Category: {product.category}
                  </p>
                  <p className="text-sm text-gray-600">
                    Brand: {product.brand}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center mt-6">
              <button
                onClick={() =>
                  navigate({
                    search: (prev) => ({
                      ...prev,
                      page: Math.max(1, prev.page - 1),
                    }),
                  })
                }
                disabled={search.page === 1}
                className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
              >
                Previous
              </button>
              <span>Page {search.page}</span>
              <button
                onClick={() =>
                  navigate({
                    search: (prev) => ({ ...prev, page: prev.page + 1 }),
                  })
                }
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 p-4 rounded border border-yellow-200 mt-4">
        <h3 className="font-semibold mb-2">🔍 Active Search Parameters</h3>
        <pre className="text-xs bg-white p-2 rounded overflow-x-auto">
          {JSON.stringify(search, null, 2)}
        </pre>
      </div>
    </div>
  );
}
