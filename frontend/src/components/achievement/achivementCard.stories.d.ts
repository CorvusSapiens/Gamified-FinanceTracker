import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    component: import("react").FC<{
        icon: React.ReactNode;
        title: string;
        description?: string;
    }>;
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
