import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import * as echarts from 'echarts/core';
import { CENTAUROPS_THEME } from '@/components/charts/echartsTheme';
import './index.css';
import App from './App.tsx';

echarts.registerTheme('centaurops', CENTAUROPS_THEME);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
