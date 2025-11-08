export default function Page() {
  return (
    <div className="space-y-6">
      <section className="card">
        <h1 className="text-2xl font-semibold mb-2">Welcome to your social HQ</h1>
        <p className="text-gray-300">Plan campaigns, generate posts with AI, organize assets, and schedule across platforms?all in one place.</p>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        <div className="card">
          <h2 className="font-medium mb-2">Quick Actions</h2>
          <div className="flex gap-2">
            <a className="btn" href="/generator">Generate content</a>
            <a className="btn" href="/scheduler">Open calendar</a>
          </div>
        </div>
        <div className="card">
          <h2 className="font-medium mb-2">Today</h2>
          <DashboardToday />
        </div>
        <div className="card">
          <h2 className="font-medium mb-2">Brand</h2>
          <BrandSummary />
        </div>
      </section>
    </div>
  );
}

function DashboardToday() {
  const posts = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('blc-posts') || '[]') : [];
  const upcoming = posts
    .filter((p: any) => p.scheduledAt && new Date(p.scheduledAt) > new Date())
    .sort((a: any, b: any) => +new Date(a.scheduledAt) - +new Date(b.scheduledAt))[0];
  return (
    <div className="text-sm text-gray-300">
      <div>Total queued: <span className="text-white font-medium">{posts.length}</span></div>
      <div>Next publish: <span className="text-white font-medium">{upcoming ? new Date(upcoming.scheduledAt).toLocaleString() : '?'}</span></div>
    </div>
  );
}

function BrandSummary() {
  const brand = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('blc-brand') || '{}') : {};
  return (
    <div className="text-sm text-gray-300 space-y-1">
      <div><span className="text-white">Voice:</span> {brand.tone || 'Caring, Professional, Trustworthy'}</div>
      <div><span className="text-white">Pillars:</span> {(brand.pillars || ['Preventive Care', 'Diagnostics', 'Wellness']).join(', ')}</div>
    </div>
  );
}
