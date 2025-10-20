import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    component: ({ value }: {
        value?: number;
    }) => import("react/jsx-runtime").JSX.Element;
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
