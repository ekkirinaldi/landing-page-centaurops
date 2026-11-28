import type { ReactNode } from 'react';
import s from './landing.module.css';

interface Props {
  /** Shown in the fake address bar. */
  url: string;
  children: ReactNode;
  /** Animated scan line over the content. */
  scan?: boolean;
}

/** Browser-style console chrome around a platform screenshot or video. */
export function ScreenFrame({ url, children, scan = false }: Props) {
  return (
    <div className={s.frame}>
      <div className={s.frameBar}>
        <i />
        <i />
        <i />
        <span className={s.frameUrl}>{url}</span>
        <span className={s.frameLive}>Live</span>
      </div>
      {children}
      {scan && <div className={s.scan} aria-hidden />}
    </div>
  );
}
