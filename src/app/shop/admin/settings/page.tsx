'use client';

import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch('/api/settings')
      .then(r => r.json())
      .then(d => setSettings(d.settings || {}))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ delivery_free_above: settings.delivery_free_above, delivery_charge: settings.delivery_charge }),
      });
      if (res.ok) toast.success('Settings saved!'); else toast.error('Not saved');
    } catch {
      toast.error('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const updateSetting = (key: string, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  if (loading) return <div className="space-y-4">{Array(4).fill(null).map((_, i) => <div key={i} className="skeleton h-24 rounded-2xl" />)}</div>;

  return (
    <div className="space-y-6 max-w-3xl">
      <h1 className="font-display text-3xl text-text-primary">SETTINGS</h1>
      <p className="text-text-secondary">The WhatsApp number, story, team and address are part of the website itself. Ask your developer to change them.</p>

      {/* Delivery */}
      <div className="bg-bg-surface rounded-2xl border border-border p-6 space-y-4">
        <h2 className="font-display text-lg text-text-primary tracking-wider">DELIVERY CHARGES</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-text-secondary mb-1 block">Free Delivery Above (₹)</label>
            <input type="number" value={settings.delivery_free_above || ''} onChange={(e) => updateSetting('delivery_free_above', e.target.value)}
              className="w-full bg-bg-primary border border-border rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-accent/50" />
          </div>
          <div>
            <label className="text-sm text-text-secondary mb-1 block">Delivery Charge (₹)</label>
            <input type="number" value={settings.delivery_charge || ''} onChange={(e) => updateSetting('delivery_charge', e.target.value)}
              className="w-full bg-bg-primary border border-border rounded-xl px-4 py-3 text-text-primary focus:outline-none focus:border-accent/50" />
          </div>
        </div>
      </div>

      {/* Save */}
      <button onClick={handleSave} disabled={saving}
        className="flex items-center gap-2 bg-accent text-bg-primary px-8 py-3.5 rounded-xl font-semibold hover:bg-accent-hover transition-colors disabled:opacity-50">
        <Save size={18} /> {saving ? 'Saving...' : 'Save Settings'}
      </button>
    </div>
  );
}
