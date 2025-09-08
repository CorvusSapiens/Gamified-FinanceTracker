import type { Meta, StoryObj } from '@storybook/react-vite';

import AchivementCard from './achivementCard';

const meta = {
  component: AchivementCard,
} satisfies Meta<typeof AchivementCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    icon: "🏆😅",
    title: "title"
  }
};