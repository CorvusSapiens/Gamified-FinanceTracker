// TransactionTable.tsx
import type { ReactNode } from "react";
import { Table, Card, Flex, Heading, Button, Popover, CheckboxGroup, Fieldset, Checkbox, For, HStack } from "@chakra-ui/react";
import { useEffect, useState } from "react";

export type Transaction = {
  id: string | number;
  type: string;
  icon?: ReactNode;
  note?: string;
  date: string;
  amount: number;
};

export type TransactionTableProps = {
  title?: string;
  items: Transaction[];
  showNote?: boolean;
};

export default function TransactionTable({
  title = "Transactions",
  items,
  showNote = true,
}: TransactionTableProps) {
  const allTypes = Array.from(new Set(items.map((i) => i.type)));
  const [selectedTypes, setSelectedTypes] = useState<string[]>(allTypes);

  // items 变化时与最新类型求交，防止用户选择被清空；若为空则回到全选
  useEffect(() => {
    setSelectedTypes((prev) => {
      if (prev.length === 0) return allTypes;
      const s = new Set(allTypes);
      const inter = prev.filter((t) => s.has(t));
      return inter.length ? inter : allTypes;
    });
  }, [items]);

  const selectedSet = new Set(selectedTypes);
  const filteredItems = items.filter((it) => selectedSet.has(it.type));

  return (
    <Card.Root w="100%" maxW="640px" boxShadow="md" borderRadius="2xl" p={4}>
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
                      <For each={allTypes}>
                        {(t) => (
                          <Checkbox.Root key={t} value={t}>
                            <Checkbox.HiddenInput />
                            <Checkbox.Control />
                            <Checkbox.Label>{t}</Checkbox.Label>
                          </Checkbox.Root>
                        )}
                      </For>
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

      <Table.Root size="sm">
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader>Type</Table.ColumnHeader>
            {showNote && <Table.ColumnHeader>Note</Table.ColumnHeader>}
            <Table.ColumnHeader>Date</Table.ColumnHeader>
            <Table.ColumnHeader textAlign="end">Amount</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {filteredItems.map((item) => (
            <Table.Row key={item.id}>
              <Table.Cell>{item.type}</Table.Cell>
              {showNote && <Table.Cell>{item.note ?? ""}</Table.Cell>}
              <Table.Cell>{item.date}</Table.Cell>
              <Table.Cell textAlign="end">{item.amount}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Card.Root>
  );
}