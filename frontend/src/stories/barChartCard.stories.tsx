import type { Meta, StoryObj } from '@storybook/react-vite';
import { SimpleBarChartCard as BarChartCard } from '@/components/barChartCards';

const meta: Meta<typeof BarChartCard> = {
  title: "Components/BarChartCard",
  component: BarChartCard,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof BarChartCard>;

// mock
const mockReport = {
  reportDate: "2025-08-30",
  weeklyFloat: -0.2,
  dailyBudget: 100,
  daily: [
    { date: "2025-08-25", day: "Mon", spent: 60, ratio: 0.6 },
    { date: "2025-08-26", day: "Tue", spent: 120, ratio: 1.2 },
    { date: "2025-08-27", day: "Wed", spent: 70, ratio: 0.7 },
    { date: "2025-08-28", day: "Thu", spent: 95, ratio: 0.95 },
    { date: "2025-08-29", day: "Fri", spent: 80, ratio: 0.8 },
    { date: "2025-08-30", day: "Sat", spent: 110, ratio: 1.1 },
    { date: "2025-08-24", day: "Sun", spent: 90, ratio: 0.9 },
  ],
};

const mockReportWed = {
  reportDate: "2025-08-30",
  weeklyFloat: -0.2,
  dailyBudget: 100,
  daily: [
    { date: "2025-08-25", day: "Mon", spent: 60, ratio: 0.6 },
    { date: "2025-08-26", day: "Tue", spent: 120, ratio: 1.2 },
    { date: "2025-08-27", day: "Wed", spent: 70, ratio: 0.7 },
  ],
};

export const Default: Story = {
  args: {
    report: mockReport,
  },
};

export const Wednesday: Story = {
  args: {
    report: mockReportWed,
  },
};