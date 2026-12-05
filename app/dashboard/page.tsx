import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { auth } from '@/auth';
import SprintDashboard from '@/components/SprintDashboard';

export const metadata: Metadata = {
  title: 'FocusStride Dashboard',
  description: 'Track Focus Sprints and session progress.',
};

async function ProtectedDashboardContent() {
  const session = await auth();

  if (!session?.user?.email) {
    redirect('/api/auth/signin?callbackUrl=/dashboard');
  }

  return <SprintDashboard userEmail={session.user.email} />;
}

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">FocusStride Sprint Workspace</h1>
        <p className="mt-2 text-gray-600">
          Run timed focus sprints and monitor your authenticated progress.
        </p>
      </div>
      <Suspense fallback={<div className="text-gray-500">Loading workspace session...</div>}>
        <ProtectedDashboardContent />
      </Suspense>
    </main>
  );
}
