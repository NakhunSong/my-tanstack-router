import { createFileRoute, Link } from '@tanstack/react-router';

export const Route = createFileRoute('/_auth/dashboard/')({
  component: Dashboard,
});

function Dashboard() {
  return (
    <ul className="flex flex-row h-[240px] w-full">
      <li className="flex flex-1">
        <div className="h-[80px] flex-1 bg-gray-200">
          <div className="px-2 font-bold">
            <Link to="/dashboard/summary">Summary</Link>
          </div>
        </div>
      </li>
      <li className="flex flex-1">
        <div className="h-[80px] flex-1 bg-gray-300">
          <div className="px-2 font-bold">
            <Link to="/dashboard/settings" search={{ name: 'test' }}>
              Settings
            </Link>
          </div>
        </div>
      </li>
    </ul>
  );
}
