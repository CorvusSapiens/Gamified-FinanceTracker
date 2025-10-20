import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: ({ color }: {
        color?: "white" | "grey";
    }) => import("react/jsx-runtime").JSX.Element;
    decorators: ((Story: any) => import("react/jsx-runtime").JSX.Element)[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
