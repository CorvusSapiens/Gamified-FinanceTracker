import type { StoryObj } from '@storybook/react-vite';
import type { GoodsDetail } from './Goods';
declare const meta: {
    component: ({ detail, className, isMockMode, isOpsMode, ...props }: {
        detail: GoodsDetail;
        className?: string;
        isMockMode?: boolean;
        isOpsMode?: boolean;
        props?: React.ReactNode;
    }) => import("react/jsx-runtime").JSX.Element;
    parameters: {
        layout: string;
    };
    decorators: ((Story: any, context: any) => import("react/jsx-runtime").JSX.Element)[];
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const Purchased: Story;
export declare const Ops: Story;
