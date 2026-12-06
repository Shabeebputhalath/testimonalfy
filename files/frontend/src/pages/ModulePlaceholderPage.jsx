import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../components/ui';

export function ModulePlaceholderPage({ title, description, endpointHint }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
            {title}
          </h1>
          <p className="mt-1 text-sm text-ink-500">{description}</p>
        </div>
        <Badge variant="brand">Foundation Ready</Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Module boundary prepared</CardTitle>
          <CardDescription>
            This route is registered inside the dashboard layout and ready for
            data integration in upcoming steps.
          </CardDescription>
        </CardHeader>
        {endpointHint && (
          <CardContent>
            <p className="text-xs text-ink-500">
              Target backend contract:{' '}
              <code className="px-1.5 py-0.5 rounded bg-surface-100 text-ink-700">
                {endpointHint}
              </code>
            </p>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
