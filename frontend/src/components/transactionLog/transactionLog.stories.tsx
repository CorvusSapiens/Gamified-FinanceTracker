import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { ChakraProvider, Box, Button, Table as CTable } from "@chakra-ui/react";

import { SlotTable, type Column } from "./transactionLog";

type Item = { id: number; name: string; category: string; price: number; note?: string };

const ITEMS: Item[] = [
  { id: 1, name: "Laptop",       category: "Electronics",      price: 999.99, note: "Back-to-school discount" },
  { id: 2, name: "Coffee Maker", category: "Home Appliances",  price: 49.99 },
  { id: 3, name: "Desk Chair",   category: "Furniture",        price: 150.0,  note: "Ergonomic" },
  { id: 4, name: "Smartphone",   category: "Electronics",      price: 799.99 },
  { id: 5, name: "Headphones",   category: "Accessories",      price: 199.99 },
];

// const withChakra = (Story: React.ComponentType) => (
//   <ChakraProvider>
//     <Box p={6} minH="100vh">
//       <Story />
//     </Box>
//   </ChakraProvider>
// );

const meta = {
  component: SlotTable<Item> as any
} satisfies Meta<typeof SlotTable>;
export default meta;

type Story = StoryObj<typeof SlotTable<Item>>;

export const WithNoteColumn: Story = {
  render: () => {
    const columns: Column<Item>[] = [
      { id: "name", header: "Product", render: (x) => x.name },
      { id: "category", header: "Category", render: (x) => x.category },
      { id: "note", header: "Note", show: true, width: 260, render: (x) => x.note ?? "-" },
      { id: "price", header: "Price", align: "end", render: (x) => x.price.toFixed(2) },
    ];
    return (
      <Box maxW="960px" mx="auto" borderWidth="1px" borderRadius="2xl" boxShadow="sm" overflow="hidden">
        <SlotTable<Item> items={ITEMS} columns={columns} size="md" Toolbar={<Button size="sm" variant="outline">Filter</Button>} />
      </Box>
    );
  },
};

export const WithoutNoteColumn: Story = {
  render: () => {
    const columns: Column<Item>[] = [
      { id: "name", header: "Product", render: (x) => x.name },
      { id: "category", header: "Category", render: (x) => x.category },
      { id: "note", header: "Note", show: false, width: 260, render: (x) => x.note ?? "-" },
      { id: "price", header: "Price", align: "end", render: (x) => x.price.toFixed(2) },
    ];
    return (
      <Box maxW="960px" mx="auto" borderWidth="1px" borderRadius="2xl" boxShadow="sm" overflow="hidden">
        <SlotTable<Item> items={ITEMS} columns={columns} size="md" />
      </Box>
    );
  },
};

export const RowSlotCustom: Story = {
  render: () => (
    <Box maxW="960px" mx="auto" borderWidth="1px" borderRadius="2xl" boxShadow="sm" overflow="hidden">
      <SlotTable<Item>
        items={ITEMS}
        HeaderSlot={
          <CTable.Header>
            <CTable.Row>
              <CTable.ColumnHeader>Product</CTable.ColumnHeader>
              <CTable.ColumnHeader>Category</CTable.ColumnHeader>
              <CTable.ColumnHeader textAlign="end">Price</CTable.ColumnHeader>
            </CTable.Row>
          </CTable.Header>
        }
        RowSlot={(x) => (
          <CTable.Row key={x.id}>
            <CTable.Cell>{x.name}</CTable.Cell>
            <CTable.Cell>{x.category}</CTable.Cell>
            <CTable.Cell textAlign="end">{x.price.toFixed(2)}</CTable.Cell>
          </CTable.Row>
        )}
      />
    </Box>
  ),
};

// export const EmptyState: Story = {
//   render: () => {
//     const columns: Column<Item>[] = [
//       { id: "name", header: "Product", render: (x) => x.name },
//       { id: "category", header: "Category", render: (x) => x.category },
//       { id: "price", header: "Price", align: "end", render: (x) => x.price.toFixed(2) },
//     ];
//     return (
//       <Box maxW="960px" mx="auto" borderWidth="1px" borderRadius="2xl" boxShadow="sm" overflow="hidden">
//         <SlotTable<Item>
//           items={[]}
//           columns={columns}
//           Empty={<Box py={8} textAlign="center">No items</Box>}
//         />
//       </Box>
//     );
//   },
// };