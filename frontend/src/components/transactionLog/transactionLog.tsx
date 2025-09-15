import React, { type ReactNode } from "react";
import {
  Stack,
  Table as CTable, // 给 alias，避免和我们自己的类型名冲突
} from "@chakra-ui/react";

// 列配置类型（泛型 T 是行数据类型）
export type Column<T> = {
  id: string;
  header: ReactNode;
  align?: "start" | "center" | "end";
  show?: boolean;                       // false 则隐藏
  render: (item: T) => ReactNode;       // 单元格渲染
  width?: string | number;              // 可选：列宽
};

// 组件 props
export type SlotTableProps<T> = {
  items: T[];
  columns?: Column<T>[];                // 使用列配置渲染（最常用）
  size?: "sm" | "md" | "lg";
  Empty?: ReactNode;
  Toolbar?: ReactNode;

  // “插槽式”完全自定义（可选；传了就覆盖 columns 的默认渲染）
  HeaderSlot?: ReactNode;               // 自己输出 <Table.Header> ... </Table.Header>
  RowSlot?: (item: T) => ReactNode;     // 自己输出 <Table.Row> ... </Table.Row>
};

export function SlotTable<T>({
  items,
  columns = [],
  size = "md",
  Empty,
  Toolbar,
  HeaderSlot,
  RowSlot,
}: SlotTableProps<T>) {
  const visibleCols = columns.filter((c) => c.show !== false);

  return (
    <Stack gap="4">
      {/* 头部工具栏（不是 Table.Header，纯装饰区域） */}
      {Toolbar ? <div style={{ display: "flex", justifyContent: "flex-end" }}>{Toolbar}</div> : null}

      <CTable.Root size={size}>
        {/* 表头：要么用 HeaderSlot 要么根据 columns 生成 */}
        {HeaderSlot ?? (
          <CTable.Header>
            <CTable.Row>
              {visibleCols.map((col) => (
                <CTable.ColumnHeader
                  key={col.id}
                  textAlign={col.align === "end" ? "end" : col.align === "center" ? "center" : "start"}
                  width={col.width}
                >
                  {col.header}
                </CTable.ColumnHeader>
              ))}
            </CTable.Row>
          </CTable.Header>
        )}

        <CTable.Body>
          {items.length === 0 ? (
            <CTable.Row>
              <CTable.Cell colSpan={visibleCols.length} textAlign="center">
                {Empty ?? "No data"}
              </CTable.Cell>
            </CTable.Row>
          ) : RowSlot ? (
            // 完全自定义行（插槽）
            items.map((item, idx) => <React.Fragment key={idx}>{RowSlot(item)}</React.Fragment>)
          ) : (
            // 根据列配置渲染行/单元格
            items.map((item, rIdx) => (
              <CTable.Row key={rIdx}>
                {visibleCols.map((col) => (
                  <CTable.Cell
                    key={col.id}
                    textAlign={col.align === "end" ? "end" : col.align === "center" ? "center" : "start"}
                  >
                    {col.render(item)}
                  </CTable.Cell>
                ))}
              </CTable.Row>
            ))
          )}
        </CTable.Body>
      </CTable.Root>
    </Stack>
  );
}