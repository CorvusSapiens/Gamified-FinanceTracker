import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    component: import("react").FC<{
        data?: import("./spendingCategory").SpendingData[];
        valueSuffix?: string;
        colors?: string[];
    }>;
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
