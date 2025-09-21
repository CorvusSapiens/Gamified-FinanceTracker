import type { Meta, StoryObj } from '@storybook/react-vite';

import OverviewCard from './budgetOverview';

const meta = {
  component: OverviewCard,
} satisfies Meta<typeof OverviewCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {

};