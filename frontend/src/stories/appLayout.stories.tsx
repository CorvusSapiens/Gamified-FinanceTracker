import type { Meta, StoryObj } from '@storybook/react-vite';
import AppLayout from "../components/pageLayout";
import { Box, Text } from "@chakra-ui/react";

const meta: Meta<typeof AppLayout> = {
    title: "Layout/AppLayout",
    component: AppLayout,
    argTypes: {
        middle: { control: false },
        right: { control: false },
    },
};

export default meta;
type Story = StoryObj<typeof AppLayout>;

// Generate fake scrollable content
const generateContent = (label: string, count = 30) => (
    <Box>
        {Array.from({ length: count }).map((_, i) => (
        <Box
            key={i}
            p={3}
            mb={2}
            bg={i % 2 === 0 ? "gray.200" : "gray.300"}
            rounded="md"
        >
            <Text fontSize="sm">
            {label} item #{i + 1}
            </Text>
        </Box>
        ))}
    </Box>
);

export const Default: Story = {
    args: {
        middleTitle: "Transactions",
        middleSubtitle: "Your latest spending records",
        onAddClick: () => alert("Add button clicked!"),
        middle: generateContent("Middle", 40),
        right: generateContent("Right", 40),
    },
};