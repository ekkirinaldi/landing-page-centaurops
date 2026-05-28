export interface CCTVCamera {
  id: string;
  label: string;
  location: string;
  file: string;
}

/** Demo analytic streams — exactly four looping feeds for Video Analytic UI. */
export const VIDEO_ANALYTIC_FEEDS: CCTVCamera[] = [
  {
    id: 'VA-01',
    label: 'Store Analytic',
    location: 'Pacific Place Mall · Retail L2',
    file: '/cctv/v1-store-analytic.mp4',
  },
  {
    id: 'VA-02',
    label: 'Product Ranking',
    location: 'Pacific Place Mall · Retail North',
    file: '/cctv/v2-product-ranking.mp4',
  },
  {
    id: 'VA-03',
    label: 'Trajectory Flow',
    location: 'Pacific Place Mall · Atrium',
    file: '/cctv/v3-trajectory-flow.mp4',
  },
  {
    id: 'VA-04',
    label: 'People Counting',
    location: 'Pacific Place Mall · Main Lobby',
    file: '/cctv/v4-people-counting.mp4',
  },
];

export function getCamerasFor(_buildingId?: string): CCTVCamera[] {
  return VIDEO_ANALYTIC_FEEDS;
}

export function getAnalyticFeed(index: number): CCTVCamera {
  return VIDEO_ANALYTIC_FEEDS[index % VIDEO_ANALYTIC_FEEDS.length];
}
