import type {Meta, StoryObj} from '@storybook/react';
import {MainComponent} from "./MainComponent.tsx";

const meta = {
  title: 'Components/MainComponent',
  component: MainComponent,
  tags: ['autodocs'],
} satisfies Meta<typeof MainComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
