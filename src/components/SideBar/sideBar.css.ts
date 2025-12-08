import { style } from '@vanilla-extract/css';

// 색상 토큰
const colors = {
  background: '#0a0a0a',
  border: '#1f1f1f',
  text: '#a1a1a1',
  textHover: '#ffffff',
  accent: '#3b82f6',
  accentHover: '#60a5fa',
};

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  width: '240px',
  height: '100vh',
  backgroundColor: colors.background,
  borderRight: `1px solid ${colors.border}`,
  padding: '24px 0',
  position: 'fixed',
  left: 0,
  top: 0,
});

export const logo = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '0 24px',
  marginBottom: '32px',
  fontSize: '24px',
  fontWeight: '700',
  color: colors.textHover,
  letterSpacing: '-0.02em',
});

export const navigation = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  padding: '0 16px',
  flex: 1,
});

export const navItem = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '10px 12px',
  color: colors.text,
  fontSize: '14px',
  fontWeight: '500',
  borderRadius: '6px',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  textDecoration: 'none',

  ':hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    color: colors.textHover,
  },
});

export const navItemActive = style({
  backgroundColor: 'rgba(59, 130, 246, 0.1)',
  color: colors.accent,

  ':hover': {
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    color: colors.accentHover,
  },
});

export const icon = style({
  width: '20px',
  height: '20px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});
