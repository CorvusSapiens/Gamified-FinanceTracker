// TransactionTable.tsx
import type { ReactNode } from "react";
import { Table, Box, Flex, Heading, Button, Popover, CheckboxGroup, Fieldset, Checkbox, HStack, Spinner } from "@chakra-ui/react";
import { useEffect, useState } from "react";

export type Transaction = {
  id: string | number;
  type: string;
  icon?: ReactNode;
  note?: string;
  date: string;
  amount: number;
};

export function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth()+1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function toUiTransactions(dto: any): Transaction[] {
  const list = dto?.transactions ?? [];
  // console.log(list)
  return list.map((t: any, index: number) => ({
    id: t.id ?? `transaction-${index}`, // Fallback to index-based key if id is undefined
    type: String(t.category.name),                             
    note: t.name ?? "",                                 
    date: String(t.transactionDate ?? "").slice(0, 10), 
    amount: typeof t.amount === "number" ? t.amount : Number(t.amount),
  }));
}

export type TransactionTableProps = {
  title?: string;
  items?: Transaction[];
  showNote?: boolean;
  color?: "white" | "grey";
};

// const ITEMS: Transaction[] = [
//   { id: 1, type: "Grocery",  note: "Should not spend ...", date: "13 Dec 2020", amount: 75.67 },
//   { id: 2, type: "Delivery", note: "Spent too much",      date: "14 Dec 2020", amount: 250 },
//   { id: 3, type: "Food",     note: "Delicious",           date: "07 Dec 2020", amount: 19.5 },
//   { id: 4, type: "Gym",                                     date: "06 Dec 2020", amount: 5.5 },
//   { id: 5, type: "Pet",     note: "Poor thing",           date: "31 Nov 2020", amount: 430 },
// ];

export default function TransactionTable({
  title = "Transactions",
  items,
  showNote = true,
  color = "white"
}: TransactionTableProps) {
  const bgColor = color === "grey" ? "#F2F2F2" : "#FFF";

  const allTypes = Array.from(new Set(items?.map((i) => i.type)));
  const [selectedTypes, setSelectedTypes] = useState<string[]>(allTypes);

  useEffect(() => {
    setSelectedTypes((prev) => {
      if (prev.length === 0) return allTypes;
      const s = new Set(allTypes);
      const inter = prev.filter((t) => s.has(t));
      const newlyAdded = allTypes.filter(t => !prev.includes(t));
      return [...inter, ...newlyAdded];
    });
  }, [items]);

  const selectedSet = new Set(selectedTypes);
  const filteredItems = items?.filter((it) => selectedSet.has(it.type));

  if(!filteredItems) {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center">
            <Spinner size={"xl"} />
        </div>
    )
  }

  return (
    <Box style={{ backgroundColor: bgColor }} boxShadow="none" borderRadius="2xl" p={4}>
      <Flex align="center" justify="space-between" mb={3}>
        <Heading size="sm">{title}</Heading>

        <Popover.Root positioning={{ placement: "bottom-end" }}>
          <Popover.Trigger asChild>
            <Button size="xs" variant="outline">Category</Button>
          </Popover.Trigger>

          <Popover.Positioner>
            <Popover.Content w="260px">
              <Popover.Arrow />
              <Popover.Header fontWeight="semibold">Filter by Type</Popover.Header>
              <Popover.Body>

                <CheckboxGroup
                  value={selectedTypes}
                  onValueChange={(values: string[]) => setSelectedTypes(values)}
                  name="types"
                >
                  <Fieldset.Root>
                    <Fieldset.Legend srOnly>Types</Fieldset.Legend>
                    <Fieldset.Content display="grid" gap="2">
                      {allTypes.map((t) => (
                        <Checkbox.Root key={t} value={t}>
                          <Checkbox.HiddenInput />
                          <Checkbox.Control />
                          <Checkbox.Label>{t}</Checkbox.Label>
                        </Checkbox.Root>
                      ))}
                    </Fieldset.Content>
                  </Fieldset.Root>
                </CheckboxGroup>

                <HStack mt={3} justify="space-between">
                  <Button
                    size="xs"
                    variant="ghost"
                    onClick={() => setSelectedTypes(allTypes)}
                  >
                    Select all
                  </Button>
                  <Button
                    size="xs"
                    variant="ghost"
                    onClick={() => setSelectedTypes([])}
                  >
                    Clear
                  </Button>
                </HStack>
              </Popover.Body>
            </Popover.Content>
          </Popover.Positioner>
        </Popover.Root>
      </Flex>

      <Table.Root size="sm"
        variant="line"
        css={{
          "[data-table-column-header], & [data-table-cell]": {
            backgroundColor: "inherit !important",
          }
        }}
      >
        <Table.Header>
          <Table.Row bg="inherit">
            <Table.ColumnHeader>Type</Table.ColumnHeader>
            {showNote && <Table.ColumnHeader>Note</Table.ColumnHeader>}
            <Table.ColumnHeader>Date</Table.ColumnHeader>
            <Table.ColumnHeader textAlign="end">Amount</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {filteredItems.map((item, index) => (
            <Table.Row key={`${item.id}-${index}`} bg="inherit">
              <Table.Cell>{item.type}</Table.Cell>
              {showNote && <Table.Cell>{item.note ?? ""}</Table.Cell>}
              <Table.Cell>{item.date}</Table.Cell>
              <Table.Cell textAlign="end">{item.amount}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    
    </Box>
  );
}