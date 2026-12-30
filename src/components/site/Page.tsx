import { ViewTransition, type ReactNode } from 'react';

/** Fades page content across a navigation while the shared photo moves. */
export default function Page({ children }: { children: ReactNode }) {
  return <ViewTransition enter="page" exit="page" default="none">{children}</ViewTransition>;
}
