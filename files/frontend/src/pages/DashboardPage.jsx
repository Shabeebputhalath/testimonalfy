import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  Badge,
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../components/ui';

const WORKSPACE_MODULES = [
  {
    title: 'Projects',
    description: 'Register websites and manage project embed keys.',
    to: '/dashboard/projects',
    status: 'Scaffolded',
  },
  {
    title: 'Testimonial Designs',
    description: 'Browse and select widget layout templates.',
    to: '/dashboard/templates',
    status: 'Scaffolded',
  },
  {
    title: 'Testimonials',
    description: 'Add, review, and organize customer testimonials.',
    to: '/dashboard/testimonials',
    status: 'Scaffolded',
  },
  {
    title: 'Widget Builder & Embed',
    description: 'Customize widget appearance and generate embed.js snippets.',
    to: '/dashboard/embed',
    status: 'Scaffolded',
  },
];

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-ink-900">
          Workspace Overview
        </h1>
        <p className="text-sm text-ink-500">
          Core modules are wired and ready for feature implementation.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {WORKSPACE_MODULES.map((item) => (
          <Card key={item.to} className="flex flex-col justify-between">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>{item.title}</CardTitle>
                <Badge>{item.status}</Badge>
              </div>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
            <CardFooter>
              <Link
                to={item.to}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700"
              >
                Open module
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
