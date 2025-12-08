import { style } from '@vanilla-extract/css';

// 색상 토큰
const colors = {
  background: '#0a0a0a',
  cardBackground: '#111111',
  border: '#1f1f1f',
  text: '#a1a1a1',
  textPrimary: '#ffffff',
  accent: '#3b82f6',
  accentHover: '#60a5fa',
  danger: '#ef4444',
  dangerHover: '#f87171',
};

export const container = style({
  backgroundColor: colors.cardBackground,
  border: `1px solid ${colors.border}`,
  borderRadius: '12px',
  padding: '24px',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
  display: 'flex',
  flexDirection: 'column',
  gap: '24px',
  minWidth: '320px',
  width: '100%',
});

export const header = style({
  fontSize: '18px',
  fontWeight: '600',
  color: colors.textPrimary,
  paddingBottom: '16px',
  borderBottom: `1px solid ${colors.border}`,
});

export const progressContainer = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '32px 0',
});

export const progressCircle = style({
  position: 'relative',
  width: '240px',
  height: '240px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
});

export const svgWrapper = style({
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
});

export const timeDisplay = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  zIndex: 1,
});

export const timeText = style({
  fontSize: '40px',
  fontWeight: '700',
  color: colors.textPrimary,
  fontVariantNumeric: 'tabular-nums',
  letterSpacing: '-0.02em',
});

export const timeLabel = style({
  fontSize: '14px',
  color: colors.text,
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
});

export const inputGroup = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
});

export const inputRow = style({
  display: 'flex',
  gap: '8px',
  alignItems: 'center',
});

export const inputField = style({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
});

export const inputLabel = style({
  fontSize: '12px',
  color: colors.text,
  fontWeight: '500',
});

export const input = style({
  backgroundColor: colors.background,
  border: `1px solid ${colors.border}`,
  borderRadius: '6px',
  padding: '8px 12px',
  color: colors.textPrimary,
  fontSize: '14px',
  outline: 'none',
  transition: 'all 0.2s ease',

  ':focus': {
    borderColor: colors.accent,
    boxShadow: `0 0 0 3px rgba(59, 130, 246, 0.1)`,
  },
});

export const controls = style({
  display: 'flex',
  gap: '8px',
  flexWrap: 'wrap',
});

export const button = style({
  flex: 1,
  minWidth: '100px',
  padding: '10px 16px',
  borderRadius: '6px',
  fontSize: '14px',
  fontWeight: '500',
  cursor: 'pointer',
  border: 'none',
  transition: 'all 0.2s ease',
  outline: 'none',

  ':disabled': {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
});

export const buttonPrimary = style({
  backgroundColor: colors.accent,
  color: colors.textPrimary,

  ':hover': {
    backgroundColor: colors.accentHover,
  },

  ':active': {
    transform: 'scale(0.98)',
  },
});

export const buttonSecondary = style({
  backgroundColor: 'rgba(255, 255, 255, 0.05)',
  color: colors.text,
  border: `1px solid ${colors.border}`,

  ':hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    color: colors.textPrimary,
  },

  ':active': {
    transform: 'scale(0.98)',
  },
});

export const buttonDanger = style({
  backgroundColor: 'rgba(239, 68, 68, 0.1)',
  color: colors.danger,
  border: `1px solid ${colors.danger}`,

  ':hover': {
    backgroundColor: colors.danger,
    color: colors.textPrimary,
  },

  ':active': {
    transform: 'scale(0.98)',
  },
});

export const buttonFull = style({
  width: '100%',
  minWidth: 'auto',
});
