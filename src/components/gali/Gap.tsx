import { isLive } from '@/lib/site';

/** Marks a missing detail on preview links. The live site shows nothing. */
export default function Gap({ show = true, children }: { show?: boolean; children: React.ReactNode }) {
  return show && !isLive ? <> <span className="gap">To add: {children}</span></> : null;
}
