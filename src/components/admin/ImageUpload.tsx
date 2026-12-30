'use client';

import { Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import toast from 'react-hot-toast';

const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const preset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

/** Sends photos straight to Cloudinary and hands back their addresses. */
export default function ImageUpload({ room, onAdd }: { room: number; onAdd: (url: string) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  if (room < 1) return null;
  if (!cloud || !preset) return <p className="text-sm text-warning">Photo uploads need the Cloudinary name and preset in Vercel.</p>;

  const send = async (files: File[]) => {
    setBusy(true);
    for (const file of files.slice(0, room)) {
      if (file.size > 10 * 1024 * 1024) { toast.error(`${file.name} is over 10 MB`); continue; }
      const form = new FormData();
      form.append('file', file);
      form.append('upload_preset', preset);
      try {
        const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: 'POST', body: form });
        const data = await res.json();
        if (res.ok && data.secure_url) onAdd(data.secure_url); else toast.error(data.error?.message || `${file.name} was not uploaded`);
      } catch { toast.error(`${file.name} was not uploaded`); }
    }
    setBusy(false);
  };
  return (
    <>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" multiple hidden onChange={(e) => { send(Array.from(e.target.files ?? [])); e.target.value = ''; }} />
      <button type="button" disabled={busy} onClick={() => input.current?.click()} className="flex items-center justify-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-lg font-medium hover:bg-accent/20 transition-colors border border-accent/20 disabled:opacity-50">
        <Upload size={16} /> {busy ? 'Uploading' : 'Upload photos'}
      </button>
    </>
  );
}
