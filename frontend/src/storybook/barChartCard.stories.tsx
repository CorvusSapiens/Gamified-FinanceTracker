import type { Meta, StoryObj } from '@storybook/react-vite';
import BarChartCard from '@/components/barChartCard';

const meta: Meta<typeof BarChartCard> = {
  title: "Components/BarChartCard",
  component: BarChartCard,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof BarChartCard>;

export const Default: Story = {
  args: {
    title: "Expenses vs Budget",
  },
};