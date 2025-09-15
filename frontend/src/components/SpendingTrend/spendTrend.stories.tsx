import type { Meta, StoryObj } from '@storybook/react-vite';
import {ChakraProvider, defaultSystem} from "@chakra-ui/react";
import SpendTrend from './spendTrend';

const meta = {
    title: 'Components/SpendingTrend/spendTrend',
    component: SpendTrend,
    decorators: [
        (Story) => (
            <ChakraProvider value={defaultSystem}>
                <Story />
            </ChakraProvider>
        ),
    ],
};
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {

};