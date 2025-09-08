import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_auth/dashboard/summary')({
  component: Summary,
});

function Summary() {
  return <div>Summary</div>;
}
