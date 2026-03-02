import {style} from '@vanilla-extract/css';
import './mainstyle.css';

export const container = style({
  padding: '1rem',
  background: 'var(--outside-bg-color)',
  color: 'white',
  textAlign: 'center' as const,
});

export const title = style({
  fontSize: '2.5rem',
  marginBottom: '1rem',
});
