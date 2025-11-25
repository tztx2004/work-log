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
  success: '#10b981',
};

export const container = style({
  backgroundColor: colors.cardBackground,
  border: `1px solid ${colors.border}`,
  borderRadius: '12px',
  padding: '24px',
  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  minWidth: '320px',
  maxWidth: '500px',
  minHeight: '544px',
});

export const header = style({
  fontSize: '18px',
  fontWeight: '600',
  color: colors.textPrimary,
  paddingBottom: '16px',
  borderBottom: `1px solid ${colors.border}`,
});

export const inputForm = style({
  display: 'flex',
  gap: '8px',
});

export const input = style({
  flex: 1,
  backgroundColor: colors.background,
  border: `1px solid ${colors.border}`,
  borderRadius: '6px',
  padding: '10px 12px',
  color: colors.textPrimary,
  fontSize: '14px',
  outline: 'none',
  transition: 'all 0.2s ease',

  ':focus': {
    borderColor: colors.accent,
    boxShadow: `0 0 0 3px rgba(59, 130, 246, 0.1)`,
  },

  '::placeholder': {
    color: colors.text,
  },
});

export const addButton = style({
  padding: '10px 16px',
  borderRadius: '6px',
  fontSize: '14px',
  fontWeight: '500',
  cursor: 'pointer',
  border: 'none',
  backgroundColor: colors.accent,
  color: colors.textPrimary,
  transition: 'all 0.2s ease',

  ':hover': {
    backgroundColor: colors.accentHover,
  },

  ':active': {
    transform: 'scale(0.98)',
  },
});

export const todoList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  flex: 1, // 남은 공간을 모두 차지
  overflowY: 'auto',
  overflowX: 'hidden',
  maxHeight: '430px',

  // 스크롤바 스타일
  '::-webkit-scrollbar': {
    width: '6px',
  },

  '::-webkit-scrollbar-track': {
    backgroundColor: 'transparent',
  },

  '::-webkit-scrollbar-thumb': {
    backgroundColor: colors.border,
    borderRadius: '3px',
  },
});

export const emptyState = style({
  padding: '32px 0',
  textAlign: 'center',
  color: colors.text,
  fontSize: '14px',
});

export const todoItem = style({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '12px',
  backgroundColor: 'rgba(255, 255, 255, 0.03)',
  border: `1px solid ${colors.border}`,
  borderRadius: '6px',
  transition: 'all 0.2s ease',

  ':hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
});

export const todoItemCompleted = style({
  opacity: 0.6,
});

export const checkboxWrapper = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0,
});

export const checkbox = style({
  width: '18px',
  height: '18px',
  cursor: 'pointer',
  accentColor: colors.accent,
});

export const todoText = style({
  flex: 1,
  color: colors.textPrimary,
  fontSize: '14px',
  lineHeight: '1.5',
  wordBreak: 'break-word',
});

export const todoTextCompleted = style({
  textDecoration: 'line-through',
  color: colors.text,
});

export const deleteButton = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '28px',
  height: '28px',
  padding: 0,
  border: 'none',
  borderRadius: '4px',
  backgroundColor: 'transparent',
  color: colors.text,
  cursor: 'pointer',
  flexShrink: 0,
  transition: 'all 0.2s ease',

  ':hover': {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    color: colors.danger,
  },

  ':active': {
    transform: 'scale(0.95)',
  },
});
