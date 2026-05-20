export type AlertSev = 'alert' | 'warn' | 'ok' | 'info' | 'wait';

export interface AlertTicker {
  sev: AlertSev;
  code: string;
  bld: string;
  msg: string;
  t: string;
}

export interface AgentFeedItem {
  t: string;
  agent: string;
  action: string;
  impact: string;
  sev: AlertSev;
}
