import { createFileRoute } from '@tanstack/react-router';
import z from 'zod';

export const Route = createFileRoute('/_auth/dashboard/settings')({
  component: Settings,
  validateSearch: z.object({
    name: z.string().optional(),
  }),
});

function Settings() {
  const { name } = Route.useSearch();
  return <div>Settings {name}</div>;
}
