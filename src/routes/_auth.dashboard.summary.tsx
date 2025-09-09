import { createFileRoute, Link } from '@tanstack/react-router';
import { z } from 'zod';

const summarySearchSchema = z.object({
  period: z.enum(['day', 'week', 'month', 'year']).optional().default('month'),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  category: z.array(z.string()).optional().default([]),
  showDetails: z.boolean().optional().default(false),
});

export const Route = createFileRoute('/_auth/dashboard/summary')({
  component: Summary,
  validateSearch: summarySearchSchema,
});

function Summary() {
  const { period, startDate, endDate, category, showDetails } =
    Route.useSearch();

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Summary Dashboard</h2>

      <div className="bg-gray-100 p-4 rounded mb-4">
        <h3 className="font-semibold mb-2">Current Search Parameters:</h3>
        <ul className="space-y-1 text-sm">
          <li>
            Period:{' '}
            <span className="font-mono bg-white px-2 py-1 rounded">
              {period}
            </span>
          </li>
          <li>
            Start Date:{' '}
            <span className="font-mono bg-white px-2 py-1 rounded">
              {startDate || 'Not set'}
            </span>
          </li>
          <li>
            End Date:{' '}
            <span className="font-mono bg-white px-2 py-1 rounded">
              {endDate || 'Not set'}
            </span>
          </li>
          <li>
            Categories:{' '}
            <span className="font-mono bg-white px-2 py-1 rounded">
              {category.length > 0 ? category.join(', ') : 'None'}
            </span>
          </li>
          <li>
            Show Details:{' '}
            <span className="font-mono bg-white px-2 py-1 rounded">
              {showDetails ? 'Yes' : 'No'}
            </span>
          </li>
        </ul>
      </div>

      <div className="space-y-2">
        <h3 className="font-semibold">Quick Filters (Type-safe navigation):</h3>
        <div className="flex gap-2 flex-wrap">
          <Link
            to="/dashboard/summary"
            search={{ period: 'day', showDetails: true }}
            className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Daily View
          </Link>
          <Link
            to="/dashboard/summary"
            search={{ period: 'week', category: ['sales', 'marketing'] }}
            className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Weekly Sales & Marketing
          </Link>
          <Link
            to="/dashboard/summary"
            search={(prev) => ({ ...prev, showDetails: !prev.showDetails })}
            className="px-3 py-1 bg-purple-500 text-white rounded hover:bg-purple-600"
          >
            Toggle Details
          </Link>
          <Link
            to="/dashboard/summary"
            search={(prev) => ({
              ...prev,
              category: prev.category?.includes('tech')
                ? prev.category.filter((c) => c !== 'tech')
                : [...(prev.category || []), 'tech'],
            })}
            className="px-3 py-1 bg-orange-500 text-white rounded hover:bg-orange-600"
          >
            Toggle Tech Category
          </Link>
        </div>
      </div>
    </div>
  );
}
