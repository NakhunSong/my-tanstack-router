import { createFileRoute, useNavigate } from '@tanstack/react-router';
import z from 'zod';

const settingsSearchSchema = z.object({
  tab: z
    .enum(['general', 'security', 'notifications', 'api'])
    .optional()
    .default('general'),
  userId: z.number().optional(),
  debug: z.boolean().optional().default(false),
  filter: z.string().optional(),
  page: z.number().min(1).optional().default(1),
  sortBy: z.enum(['name', 'date', 'status']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional().default('asc'),
});

type SettingsSearch = z.infer<typeof settingsSearchSchema>;

export const Route = createFileRoute('/_auth/dashboard/settings')({
  component: Settings,
  validateSearch: settingsSearchSchema,
});

function Settings() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });

  const handleTabChange = (tab: SettingsSearch['tab']) => {
    navigate({
      search: (prev) => ({ ...prev, tab, page: 1 }),
    });
  };

  const handleSort = (field: SettingsSearch['sortBy']) => {
    navigate({
      search: (prev) => ({
        ...prev,
        sortBy: field,
        sortOrder:
          prev.sortBy === field && prev.sortOrder === 'asc' ? 'desc' : 'asc',
      }),
    });
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Settings</h2>

      <div className="mb-4">
        <div className="flex gap-2 mb-4">
          {(['general', 'security', 'notifications', 'api'] as const).map(
            (tab) => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={`px-4 py-2 rounded ${
                  search.tab === tab
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 hover:bg-gray-300'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ),
          )}
        </div>
      </div>

      <div className="bg-gray-100 p-4 rounded mb-4">
        <h3 className="font-semibold mb-2">Active Search Parameters:</h3>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            Tab: <span className="font-mono">{search.tab}</span>
          </div>
          <div>
            Page: <span className="font-mono">{search.page}</span>
          </div>
          <div>
            User ID:{' '}
            <span className="font-mono">{search.userId || 'None'}</span>
          </div>
          <div>
            Debug:{' '}
            <span className="font-mono">{search.debug ? 'ON' : 'OFF'}</span>
          </div>
          <div>
            Filter: <span className="font-mono">{search.filter || 'None'}</span>
          </div>
          <div>
            Sort:{' '}
            <span className="font-mono">
              {search.sortBy || 'None'} {search.sortOrder}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="font-semibold">Sort Options:</h3>
        <div className="flex gap-2">
          {(['name', 'date', 'status'] as const).map((field) => (
            <button
              key={field}
              onClick={() => handleSort(field)}
              className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
            >
              Sort by {field}
              {search.sortBy === field && (
                <span className="ml-1">
                  {search.sortOrder === 'asc' ? '↑' : '↓'}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={search.debug}
            onChange={(e) =>
              navigate({
                search: (prev) => ({ ...prev, debug: e.target.checked }),
              })
            }
          />
          <span>Enable Debug Mode</span>
        </label>
      </div>
    </div>
  );
}
