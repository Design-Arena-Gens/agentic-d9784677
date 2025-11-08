"use client";

import { useEffect, useState } from 'react';

export default function AssetsPage() {
  const [assets, setAssets] = useState<string[]>([]);
  const [url, setUrl] = useState('');

  useEffect(() => {
    setAssets(JSON.parse(localStorage.getItem('blc-assets') || '[]'));
  }, []);

  function add() {
    if (!url) return;
    const next = [...assets, url];
    setAssets(next);
    localStorage.setItem('blc-assets', JSON.stringify(next));
    setUrl('');
  }

  function remove(u: string) {
    const next = assets.filter(a => a !== u);
    setAssets(next);
    localStorage.setItem('blc-assets', JSON.stringify(next));
  }

  return (
    <div className="space-y-4">
      <div className="card space-y-3">
        <h1 className="text-xl font-semibold">Assets</h1>
        <div className="flex gap-2">
          <input className="input" placeholder="Paste image URL (CDN or public)" value={url} onChange={e=>setUrl(e.target.value)} />
          <button className="btn" onClick={add}>Add</button>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {assets.map(u => (
          <div key={u} className="card space-y-2">
            <img src={u} alt="asset" className="w-full h-40 object-cover rounded" />
            <div className="text-xs text-gray-400 break-all">{u}</div>
            <button className="btn bg-red-500 hover:bg-red-600" onClick={()=>remove(u)}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}
