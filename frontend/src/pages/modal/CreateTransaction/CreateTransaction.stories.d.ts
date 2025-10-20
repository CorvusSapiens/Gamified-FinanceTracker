import type { StoryObj } from '@storybook/react-vite';
declare const meta: {
    component: ({ MockData, onDataReady }: {
        MockData?: any;
        onDataReady?: (isReady: boolean) => void;
    }) => import("react/jsx-runtime").JSX.Element;
    parameters: {
        layout: string;
    };
    decorators: ((Story: any, context: any) => import("react/jsx-runtime").JSX.Element)[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
