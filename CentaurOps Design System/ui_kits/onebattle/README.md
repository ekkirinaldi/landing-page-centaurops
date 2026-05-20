# CentaurOps OneBattle UI Kit

High-fidelity recreation of the OneBattle BMS tactical interface.

## Components

- `TopBar.jsx` — System status bar with live clock, threat level, crypto status
- `AgentLog.jsx` — Left panel: real-time agent communication log
- `TacticalMap.jsx` — Center panel: animated radar/map with drone positions
- `AssetPanel.jsx` — Right panel: drone asset roster with signal/fuel bars

## Usage

Open `index.html` for the full interactive BMS prototype.

## Design Notes

- Full dark HUD, monospace terminal throughout (`Share Tech Mono`)
- Three-panel layout: log | map | assets
- Color-coded status: green=active, amber=standby, red=alert/threat
- Animated canvas radar sweep in tactical map
- Sharp 0–2px border radius, glow-only shadows
