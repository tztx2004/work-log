import { style } from '@vanilla-extract/css';

export const container = style({
  display: 'flex',
  minHeight: '100vh',
  backgroundColor: '#0a0a0a',
  width: '100%',
});

export const mainContent = style({
  marginLeft: '240px', // 사이드바 너비만큼 왼쪽 마진
  flex: 1,
  padding: '32px',
  display: 'flex',
  gap: '24px',

  alignItems: 'flex-start',

  '@media': {
    '(max-width: 1100px)': {
      flexWrap: 'wrap',
    },
  },
});
