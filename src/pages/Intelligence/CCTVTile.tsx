import { useEffect, useRef, useState } from 'react';
import type { CCTVCamera } from '@/design-system/cctv';
import { Dot } from '@/components/ui/Dot';

interface CCTVTileProps {
  camera: CCTVCamera;
  compact?: boolean;
}

function formatClock(date: Date): string {
  return date.toLocaleTimeString('en-GB', { hour12: false });
}

export function CCTVTile({ camera, compact = false }: CCTVTileProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [noSignal, setNoSignal] = useState(false);
  const [clock, setClock] = useState(formatClock(new Date()));

  useEffect(() => {
    if (compact) return;
    const id = setInterval(() => setClock(formatClock(new Date())), 1000);
    return () => clearInterval(id);
  }, [compact]);

  useEffect(() => {
    const el = containerRef.current;
    const video = videoRef.current;
    if (!el || !video || noSignal) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [noSignal]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        aspectRatio: '16 / 9',
        background: '#0a0e14',
        borderRadius: 'var(--radius-sm)',
        overflow: 'hidden',
      }}
    >
      {!noSignal && (
        <video
          ref={videoRef}
          src={camera.file}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onEnded={(e) => {
            const v = e.currentTarget;
            v.currentTime = 0;
            void v.play().catch(() => {});
          }}
          onError={() => setNoSignal(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      )}

      {noSignal && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'repeating-linear-gradient(0deg, #0a0e14 0px, #0a0e14 2px, #0d1219 2px, #0d1219 4px)',
          }}
        >
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: compact ? 9 : 'var(--text-xs)',
            color: 'var(--co-text-muted)',
            letterSpacing: 'var(--tracking-widest)',
          }}>
            NO SIGNAL
          </span>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            color: 'var(--co-text-muted)',
            marginTop: 4,
            opacity: 0.6,
          }}>
            {camera.file}
          </span>
        </div>
      )}

      {/* HUD overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 28%, transparent 72%, rgba(0,0,0,0.55) 100%)',
      }} />

      <div style={{
        position: 'absolute',
        top: compact ? 4 : 6,
        left: compact ? 6 : 8,
        display: 'flex',
        alignItems: 'center',
        gap: 4,
      }}>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: compact ? 8 : 9,
          color: 'var(--co-cyan-400)',
          letterSpacing: 'var(--tracking-wide)',
        }}>
          {camera.id}
        </span>
      </div>

      <div style={{
        position: 'absolute',
        top: compact ? 4 : 6,
        right: compact ? 6 : 8,
        display: 'flex',
        alignItems: 'center',
        gap: 4,
      }}>
        {!compact && (
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 8,
            color: 'var(--co-red)',
            letterSpacing: 'var(--tracking-wide)',
          }}>
            REC
          </span>
        )}
        <Dot kind="alert" size={compact ? 5 : 6} blink />
      </div>

      <div style={{
        position: 'absolute',
        bottom: compact ? 4 : 6,
        left: compact ? 6 : 8,
        right: compact ? 6 : 8,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        gap: 8,
      }}>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: compact ? 8 : 9,
          color: 'rgba(255,255,255,0.85)',
          letterSpacing: 'var(--tracking-wide)',
          lineHeight: 1.2,
        }}>
          {camera.location}
        </span>
        {!compact && (
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            color: 'rgba(255,255,255,0.75)',
            letterSpacing: 'var(--tracking-wide)',
            flexShrink: 0,
          }}>
            {clock}
          </span>
        )}
      </div>
    </div>
  );
}
