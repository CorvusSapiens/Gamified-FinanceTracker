import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    title: string;
    component: ({ color, startDate, endDate }: {
        color?: "white" | "grey";
        startDate?: Date;
        endDate?: Date;
    }) => import("react/jsx-runtime").JSX.Element;
    decorators: ((Story: import("storybook/internal/csf").PartialStoryFn<import("@storybook/react").ReactRenderer, {
        color?: "white" | "grey" | undefined;
        startDate?: Date | undefined;
        endDate?: Date | undefined;
    }>) => import("react/jsx-runtime").JSX.Element)[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
