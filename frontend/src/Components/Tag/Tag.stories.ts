import type {Meta, StoryObj} from '@storybook/react';
import {Tag} from "./Tag.tsx";

const meta = {
  title: 'Components/Tag',
  component: Tag,
  tags: ['autodocs'],
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    type: 'solde',
    value: 0
  }
};

export const rich: Story = {
  args: {
    type: 'solde',
    value: 1234
  },
};

export const betHi: Story = {
  args: {
    type: 'bet',
    bet: 'hi',
    value: 1.85
  },
};

export const betLo: Story = {
  args: {
    type: 'bet',
    bet: 'lo',
    value: 2.10
  },
};
