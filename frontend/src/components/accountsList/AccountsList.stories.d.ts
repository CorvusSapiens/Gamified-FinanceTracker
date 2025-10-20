import type { StoryObj } from '@storybook/react-vite';
import type { AccountListItem } from './AccountsCard';
declare const meta: {
    component: ({ data, selectedId, onSelect }: {
        data?: AccountListItem[];
        selectedId?: number;
        onSelect: (id: number) => void;
    }) => import("react/jsx-runtime").JSX.Element;
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
