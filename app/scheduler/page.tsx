"use client";

import { useEffect, useMemo, useState } from 'react';

function usePosts() {
  const [posts, setPosts] = useState<any[]>([]);
  useEffect(() => {
    const raw = localStorage.getItem('blc-posts');
    setPosts(raw ? JSON.parse(raw) : []);
  }, []);
  function update(next: any[]) {
    setPosts(next);
    localStorage.setItem('blc-posts', JSON.stringify(next));
  }
  return { posts, update };
}

export default function SchedulerPage() {
  const { posts, update } = usePosts();
  const [selected, setSelected] = useState<any | null>(null);

  const grouped = useMemo(() => {
    const byDay: Record<string, any[]> = {};
    for (const p of posts) {
      const key = p.scheduledAt ? new Date(p.scheduledAt).toDateString() : 'Unscheduled';
      byDay[key] = byDay[key] || [];
      byDay[key].push(p);
    }
    return byDay;
  }, [posts]);

  function scheduleNow(post: any) {
    const next = posts.map(p => p.id === post.id ? { ...p, scheduledAt: new Date().toISOString() } : p);
    update(next);
  }

  function scheduleAt(post: any, dateStr: string) {
    const next = posts.map(p => p.id === post.id ? { ...p, scheduledAt: dateStr } : p);
    update(next);
  }

  function remove(post: any) {
    update(posts.filter(p => p.id !== post.id));
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 card">
        <h1 className="text-xl font-semibold mb-4">Calendar & Queue</h1>
        <div className="space-y-6">
          {Object.keys(grouped).sort((a,b)=> (a==='Unscheduled'?1:0) - (b==='Unscheduled'?1:0) || +new Date(a)-+new Date(b)).map(day => (
            <div key={day} className="space-y-2">
              <div className="text-sm text-gray-400">{day}</div>
              <div className="grid gap-3">
                {grouped[day].map((p:any) => (
                  <div key={p.id} className="bg-white/5 border border-white/10 rounded-lg p-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-xs text-gray-400">{p.platform}</div>
                        <div className="text-white font-medium line-clamp-2">{p.content}</div>
                        {p.hashtags?.length ? (
                          <div className="text-xs text-gray-400 mt-1">{p.hashtags.map((h:string)=>`#${h}`).join(' ')}</div>
                        ) : null}
                      </div>
                      <div className="flex gap-2">
                        <button className="btn" onClick={()=>scheduleNow(p)}>Schedule now</button>
                        <button className="btn" onClick={()=>setSelected(p)}>Set time</button>
                        <button className="btn bg-red-500 hover:bg-red-600" onClick={()=>remove(p)}>Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="card">
        <h2 className="font-medium mb-2">Details</h2>
        {selected ? (
          <div className="space-y-3">
            <div className="text-sm text-gray-300">{selected.platform} ? {selected.topic}</div>
            <input type="datetime-local" className="input" onChange={(e)=>scheduleAt(selected, new Date(e.target.value).toISOString())} />
            <button className="btn" onClick={()=>setSelected(null)}>Done</button>
          </div>
        ) : (
          <div className="text-sm text-gray-400">Select a post to schedule at a specific time.</div>
        )}
      </div>
    </div>
  );
}
