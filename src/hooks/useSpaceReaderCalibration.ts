import { useCallback, useEffect, useState } from 'react';

export interface RoomGeometryPayload {
  room: {
    width_m: number;
    depth_m: number;
    height_m: number;
    wall_inset_m: number;
    sensor_height_m: number;
  };
  distances_m: {
    rx_1_rx_2: number;
    rx_2_rx_3: number;
    rx_3_rx_4: number;
    rx_4_rx_1: number;
  };
  nodes: Record<string, [number, number, number]>;
}

export const DEFAULT_GEOMETRY: RoomGeometryPayload = {
  room: {
    width_m: 4,
    depth_m: 4,
    height_m: 2.5,
    wall_inset_m: 0,
    sensor_height_m: 1.5,
  },
  distances_m: {
    rx_1_rx_2: 4,
    rx_2_rx_3: 4,
    rx_3_rx_4: 4,
    rx_4_rx_1: 4,
  },
  nodes: {},
};

function baseUrl(): string {
  const fromEnv = import.meta.env.VITE_SPACE_READER_HTTP_URL as string | undefined;
  if (fromEnv) return fromEnv.replace(/\/$/, '');
  return `${window.location.origin}/space-reader`;
}

export function distancesFromRoom(
  widthM: number,
  depthM: number,
  insetM: number,
): RoomGeometryPayload['distances_m'] {
  const spanW = Math.max(0.5, widthM - 2 * insetM);
  const spanD = Math.max(0.5, depthM - 2 * insetM);
  return {
    rx_1_rx_2: spanW,
    rx_2_rx_3: spanD,
    rx_3_rx_4: spanW,
    rx_4_rx_1: spanD,
  };
}

export function useSpaceReaderCalibration() {
  const [geometry, setGeometry] = useState<RoomGeometryPayload>(DEFAULT_GEOMETRY);
  const [error, setError] = useState<string | null>(null);

  const fetchGeometry = useCallback(async (): Promise<RoomGeometryPayload | null> => {
    try {
      const res = await fetch(`${baseUrl()}/calibrate/geometry`);
      if (!res.ok) return null;
      const data = (await res.json()) as RoomGeometryPayload;
      setGeometry(data);
      return data;
    } catch {
      return null;
    }
  }, []);

  useEffect(() => {
    void fetchGeometry();
  }, [fetchGeometry]);

  const saveGeometry = useCallback(async (payload: RoomGeometryPayload) => {
    setError(null);
    const res = await fetch(`${baseUrl()}/calibrate/geometry`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as RoomGeometryPayload & { ok?: boolean };
    setGeometry(data);
    return data;
  }, []);

  const start = useCallback(
    async (durationS = 30): Promise<string | null> => {
      setError(null);
      try {
        const res = await fetch(`${baseUrl()}/calibrate?duration_s=${durationS}`, {
          method: 'POST',
        });
        if (!res.ok) {
          let detail: { error?: string } | undefined;
          try {
            const body = await res.json();
            detail = body?.detail ?? body;
          } catch {
            /* ignore */
          }
          setError(detail?.error ?? `HTTP ${res.status}`);
          return null;
        }
        const data = (await res.json()) as {
          accepted: boolean;
          status: { session_id: string };
        };
        if (!data.accepted) {
          setError('calibration already running');
          return null;
        }
        return data.status.session_id;
      } catch (err) {
        setError(err instanceof Error ? err.message : 'calibration request failed');
        return null;
      }
    },
    [],
  );

  return {
    geometry,
    error,
    start,
    saveGeometry,
    refreshGeometry: fetchGeometry,
  };
}
