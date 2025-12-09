import { style } from '@vanilla-extract/css';
import { colors } from './todoList.css';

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
