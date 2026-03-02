import type {Meta, StoryObj} from '@storybook/react';

import { Button } from './Button.tsx';

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Hi: Story = {
  args: {
    type: 'hi',
    label: 'Plus haut',
  },
};

export const Lo: Story = {
  args: {
    type: 'lo',
    label: 'Plus bas',
  },
};

export const cashout: Story = {
  args: {
    label: 'Cash out',
  },
};

export const reload: Story = {
  args: {
    label: 'Recharger mon solde',
  },
};
