import { createFileRoute, Link } from '@tanstack/react-router';

export const Route = createFileRoute('/_auth/dashboard/')({
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Dashboard Navigation Examples</h2>
      <p className="text-gray-600 mb-4">
        Click the links below to see TanStack Router's type-safe search
        parameters in action. Notice how TypeScript provides autocomplete and
        type checking for all parameters!
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gray-100 p-4 rounded">
          <h3 className="font-bold mb-3">Summary Routes</h3>
          <div className="space-y-2">
            <Link
              to="/dashboard/summary"
              className="block text-blue-600 hover:underline"
            >
              → Default Summary (month view)
            </Link>
            <Link
              to="/dashboard/summary"
              search={{ period: 'day', showDetails: true }}
              className="block text-blue-600 hover:underline"
            >
              → Daily Summary with Details
            </Link>
            <Link
              to="/dashboard/summary"
              search={{
                period: 'year',
                category: ['revenue', 'expenses'],
                startDate: '2024-01-01',
                endDate: '2024-12-31',
              }}
              className="block text-blue-600 hover:underline"
            >
              → Yearly Revenue & Expenses Report
            </Link>
            <Link
              to="/dashboard/summary"
              search={{
                period: 'week',
                category: ['sales', 'marketing', 'tech'],
                showDetails: false,
              }}
              className="block text-blue-600 hover:underline"
            >
              → Weekly Multi-category Summary
            </Link>
          </div>
        </div>

        <div className="bg-gray-100 p-4 rounded">
          <h3 className="font-bold mb-3">Settings Routes</h3>
          <div className="space-y-2">
            <Link
              to="/dashboard/settings"
              className="block text-blue-600 hover:underline"
            >
              → Default Settings (general tab)
            </Link>
            <Link
              to="/dashboard/settings"
              search={{ tab: 'security', debug: true }}
              className="block text-blue-600 hover:underline"
            >
              → Security Tab with Debug Mode
            </Link>
            <Link
              to="/dashboard/settings"
              search={{
                tab: 'api',
                userId: 12345,
                page: 2,
                sortBy: 'date',
                sortOrder: 'desc',
              }}
              className="block text-blue-600 hover:underline"
            >
              → API Settings (User 12345, Page 2, Sorted)
            </Link>
            <Link
              to="/dashboard/settings"
              search={{
                tab: 'notifications',
                filter: 'email',
                debug: false,
                page: 1,
              }}
              className="block text-blue-600 hover:underline"
            >
              → Filtered Notifications Settings
            </Link>
          </div>
        </div>

        <div className="bg-gray-100 p-4 rounded">
          <h3 className="font-bold mb-3">Products Routes</h3>
          <div className="space-y-2">
            <Link
              to="/dashboard/products"
              className="block text-blue-600 hover:underline"
            >
              → All Products
            </Link>
            <Link
              to="/dashboard/products"
              search={{
                search: 'laptop',
                minPrice: 500,
                maxPrice: 2000,
                inStock: true,
                sortBy: 'price',
              }}
              className="block text-blue-600 hover:underline"
            >
              → Laptops $500-$2000 (In Stock)
            </Link>
            <Link
              to="/dashboard/products"
              search={{
                category: ['electronics', 'accessories'],
                brands: ['apple', 'samsung'],
                page: 1,
                limit: 20,
              }}
              className="block text-blue-600 hover:underline"
            >
              → Electronics by Apple & Samsung
            </Link>
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded border border-blue-200">
          <h3 className="font-bold mb-2 text-blue-900">
            💡 Type Safety Features
          </h3>
          <ul className="text-sm space-y-1 text-blue-800">
            <li>• All search parameters are validated with Zod schemas</li>
            <li>• TypeScript provides full autocomplete for parameter names</li>
            <li>• Invalid parameter types are caught at compile time</li>
            <li>• Default values are automatically applied</li>
            <li>• Function-based search updates preserve existing params</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
