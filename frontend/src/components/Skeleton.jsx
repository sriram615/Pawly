import React from 'react';
import { motion } from 'framer-motion';

export default function Skeleton({ width = '100%', height = '20px', borderRadius = '8px', style = {} }) {
  return (
    <motion.div
      initial={{ opacity: 0.5, backgroundColor: 'var(--bg3)' }}
      animate={{ opacity: [0.5, 0.8, 0.5], backgroundColor: ['var(--bg3)', 'var(--border)', 'var(--bg3)'] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      style={{ width, height, borderRadius, ...style }}
    />
  );
}

export function BlockSkeleton({ lines = 3, height = '20px' }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: '20px 0' }}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} width={i === lines - 1 ? '60%' : '100%'} height={height} />
      ))}
    </div>
  );
}
