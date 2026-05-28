import { useEffect, useRef, useState } from 'react';

export interface NodeStatus {
  streaming: boolean;
  last_seen_s_ago: number | null;
  source_ip: string | null;
  buffer_len: number;
  packets_total: number;
}

export type CalibrationPhase =
  | 'idle'
  | 'starting'
  | 'warming'
  | 'running'
  | 'ready'
  | 'error';

export interface WsCalibrationState {
  state: CalibrationPhase;
  session_id: string;
  duration_s: number;
  elapsed_s: number;
  progress: number;
  samples: Record<string, number>;
  baseline: Record<string, number>;
  error: string | null;
}

export interface SpaceReaderState {
  scores: Record<string, number>;
  position: [number, number, number] | null;
  presence: boolean;
  active_nodes: string[];
  streaming_rx?: string[];
  node_status?: Record<string, NodeStatus>;
  calibration?: WsCalibrationState;
}

export type ConnectionStatus = 'connecting' | 'open' | 'closed';

function resolveWsUrl(override?: string): string {
  if (override) return override;
  const fromEnv = import.meta.env.VITE_SPACE_READER_WS_URL as string | undefined;
  if (fromEnv) return fromEnv;
  const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${proto}//${window.location.host}/space-reader/ws`;
}

export function useSpaceReader(url?: string) {
  const [state, setState] = useState<SpaceReaderState | null>(null);
  const [status, setStatus] = useState<ConnectionStatus>('connecting');
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectRef = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    const wsUrl = resolveWsUrl(url);

    const connect = () => {
      if (cancelled) return;
      setStatus('connecting');
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        if (!cancelled) setStatus('open');
      };
      ws.onmessage = (ev) => {
        if (cancelled) return;
        try {
          setState(JSON.parse(ev.data) as SpaceReaderState);
        } catch {
          /* ignore malformed frames */
        }
      };
      ws.onerror = () => { /* surface via onclose */ };
      ws.onclose = () => {
        if (cancelled) return;
        setStatus('closed');
        reconnectRef.current = window.setTimeout(connect, 2000);
      };
    };

    connect();

    return () => {
      cancelled = true;
      if (reconnectRef.current) window.clearTimeout(reconnectRef.current);
      wsRef.current?.close();
    };
  }, [url]);

  return { state, status };
}
