import * as React from "react";
import {
  Box,
  HStack,
  Text,
  Grid,
  GridItem,
  Button,
  IconButton,
  Popover,
  Tabs,
} from "@chakra-ui/react";
import { ChevronLeft, ChevronRight, Pencil } from "lucide-react";

/* ===== tools ===== */
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const addMonths = (d: Date, n: number) => { const x = new Date(d); x.setMonth(x.getMonth() + n); return x; };
const startOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1);
const weekIndexMonStart = (d: Date) => (d.getDay() + 6) % 7; // 0..6, 0=Mon
const startOfWeekMon = (d: Date) => addDays(startOfDay(d), -weekIndexMonStart(d));
const isBetween = (d: Date, a: Date, b: Date) =>
  startOfDay(d) >= startOfDay(a) && startOfDay(d) <= startOfDay(b);
const fmtYMD = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

type Mode = "week" | "month" | "year";
export type MarkedDates = Set<string>;

export type DateHeaderPickerV3Props = {
  defaultMode?: Mode;
  defaultDate?: Date;
  markedDates?: MarkedDates;
  onChange?: (
    p:
      | { mode: "week"; weekStart: Date; weekEnd: Date }
      | { mode: "month"; date: Date }
      | { mode: "year"; monthStart: Date }
  ) => void;
};

const dayNames = ["M", "T", "W", "T", "F", "S", "S"];

export default function DateSelector({
  defaultMode = "week",
  defaultDate = new Date(),
  markedDates,
  onChange,
}: DateHeaderPickerV3Props) {
  const [mode, setMode] = React.useState<Mode>(defaultMode);
  const [cursor, setCursor] = React.useState<Date>(startOfDay(defaultDate));
  const [selectedWeekStart, setSelectedWeekStart] = React.useState<Date>(startOfWeekMon(defaultDate));
  const [selectedMonth, setSelectedMonth] = React.useState<Date>(defaultDate);
  const selectedWeekEnd = addDays(selectedWeekStart, 6);
  
  const labelFor = (m: Mode, cursor: Date) =>
    m === "week"
        ? `${cursor.toLocaleString("en-US", { month: "long" })} ${cursor.getFullYear()}`
        : `${cursor.getFullYear()}`;
  const stepCursor = React.useCallback(
    (dir: 1 | -1) =>
        setCursor(prev =>
        mode === "week"
            ? new Date(prev.getFullYear(), prev.getMonth() + dir, 1)    // ± month
            : new Date(prev.getFullYear() + dir, prev.getMonth(), 1)    // ± year
        ),
    [mode, setCursor]
    );

  const monthMatrix = React.useMemo(() => {
    const first = startOfMonth(cursor);
    const start = startOfWeekMon(first);
    return Array.from({ length: 35 }, (_, i) => addDays(start, i));
  }, [cursor]);

  const isThisMonth = (d: Date) => d.getMonth() === cursor.getMonth();

  const goPrev = () => {
    if (mode === "week") {
      const ws = addDays(selectedWeekStart, -7);
      setSelectedWeekStart(ws);
      setCursor(ws);
      onChange?.({ mode: "week", weekStart: ws, weekEnd: addDays(ws, 6) });
    } else if (mode === "month") {
      setCursor((c) => addMonths(c, -1));
    } else {
      setCursor((c) => addMonths(c, -12));
    }
  };
  const goNext = () => {
    if (mode === "week") {
      const ws = addDays(selectedWeekStart, 7);
      setSelectedWeekStart(ws);
      setCursor(ws);
      onChange?.({ mode: "week", weekStart: ws, weekEnd: addDays(ws, 6) });
    } else if (mode === "month") {
      setCursor((c) => addMonths(c, 1));
    } else {
      setCursor((c) => addMonths(c, 12));
    }
  };

  const headerTitle = React.useMemo(() => {
    if (mode === "week") {
      const today = new Date();
      const thisWs = startOfWeekMon(today);
      const thisWe = addDays(thisWs, 6);
      const isThis = isBetween(selectedWeekStart, thisWs, thisWe);
      if (isThis) return "This Week";
      const s = selectedWeekStart;
      const e = selectedWeekEnd;
      const opt: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
      return `${s.toLocaleDateString('en-US', opt)} – ${e.toLocaleDateString('en-US', opt)}`;
    }
    if (mode === "month") {
      return `${cursor.getFullYear()}  ${cursor.toLocaleString('en-US', { month: "long" })}`;
    }
    return `${cursor.getFullYear()}`;
  }, [mode, cursor, selectedWeekStart, selectedWeekEnd]);

  // select
  const onDayClick = (d: Date) => {
    if (mode === "week") {
      const ws = startOfWeekMon(d);
      setSelectedWeekStart(ws);
      onChange?.({ mode: "week", weekStart: ws, weekEnd: addDays(ws, 6) });
    } else if (mode === "month") {
      setSelectedMonth(d);
      onChange?.({ mode: "month", date: d });
    }
  };

  return (
    <Box>
      <HStack
        bg="gray.100"
        _dark={{ bg: "whiteAlpha.100", borderColor: "whiteAlpha.300"}}
        border="1px"
        borderColor="gray.200"
        borderRadius="md"
        // px="3"
        // py="1.5"
        justify="space-between"
      >
        <Popover.Root positioning={{ placement: "bottom-start" }}>
            
          <Popover.Anchor asChild>
            <HStack
                px="2"
                py="1"
                borderRadius="md"
                cursor="pointer"
            >
                <IconButton aria-label="Prev" size="sm" variant="ghost" onClick={goPrev} _hover={{ bg: "white"}}>
                    <ChevronLeft />
                </IconButton>
                <Text fontWeight="semibold" minW="8rem" textAlign="center">
                    {headerTitle}
                </Text>
                <IconButton aria-label="Prev" size="sm" variant="ghost" onClick={goNext} _hover={{ bg: "white"}}>
                    <ChevronRight />
                </IconButton>
            </HStack>
          </Popover.Anchor>
          <Popover.Trigger asChild>
            <IconButton aria-label="Edit" size="sm" variant="ghost">
              <Pencil />
            </IconButton>
          </Popover.Trigger>

          <Popover.Positioner>
            <Popover.Content w="sm">
              <Popover.Body pt="0">
                <Tabs.Root
                  value={mode}
                  onValueChange={(e) => setMode((e.value as Mode) || "week")}
                  variant="line"
                >
                  <Tabs.List>
                    <Tabs.Trigger value="week">Week</Tabs.Trigger>
                    <Tabs.Trigger value="month">Month</Tabs.Trigger>
                    <Tabs.Trigger value="year">Year</Tabs.Trigger>
                  </Tabs.List>
                
                  <HStack justify="space-between" mb="2" mt="20px">
                    <IconButton aria-label="Prev month" size="xs" variant="ghost"
                                onClick={() => stepCursor(-1)}>
                        <ChevronLeft />
                    </IconButton>

                    <Text fontWeight="semibold">{labelFor(mode, cursor)}</Text>

                    <IconButton aria-label="Next month" size="xs" variant="ghost"
                                onClick={() => stepCursor(1)}>
                        <ChevronRight />
                    </IconButton>
                  </HStack>

                  <Tabs.Content value="week" p="0">
                    <Box px="1" pb="1" color="gray.500">
                      <Grid templateColumns="repeat(7, 1fr)" gap="1" px="1">
                        {dayNames.map((n) => (
                          <GridItem key={n}>
                            <Text textAlign="center" fontSize="sm" fontWeight="medium">
                              {n}
                            </Text>
                          </GridItem>
                        ))}
                      </Grid>
                    </Box>
                    <Grid templateColumns="repeat(7, 1fr)" gap="1">
                      {monthMatrix.map((d: Date) => {
                        const inRange = isBetween(d, selectedWeekStart, selectedWeekEnd);
                        const underline = markedDates?.has(fmtYMD(d));
                        const faded = !isThisMonth(d);
                        return (
                            <GridItem key={fmtYMD(d)}>
                                <Button
                                onClick={() => onDayClick(d)}
                                size="sm"
                                variant="ghost"
                                w="100%"
                                h="40px"
                                position="relative"
                                bg={inRange ? "blue.50" : "transparent"}
                                _dark={{ bg: inRange ? "blue.900" : "transparent" }}
                                _hover={{ bg: "gray.100", _dark: { bg: "whiteAlpha.200" } }}
                                borderRadius="md"
                                aria-current={inRange ? "date" : undefined}
                                >
                                <Text
                                    fontWeight={inRange ? "bold" : "medium"}
                                    color={faded ? "gray.300" : "gray.700"}
                                >
                                    {d.getDate()}
                                </Text>

                                {underline && (
                                    <Box
                                    position="absolute"
                                    left="10%"
                                    right="10%"
                                    bottom="4px"
                                    height="2px"
                                    bg="green.400"
                                    borderRadius="full"
                                    />
                                )}
                                </Button>
                            </GridItem>
                        )
                      })}
                    </Grid>
                  </Tabs.Content>

                  <Tabs.Content value="month" p="0">
                    <Grid templateColumns="repeat(4, 1fr)" gap="2" mt="2">
                        {Array.from({ length: 12 }).map((_, i) => {
                            const m = new Date(cursor.getFullYear(), i, 1);
                            const active = m.getMonth() === cursor.getMonth();
                            return (
                            <Button
                                key={i}
                                variant={active ? "solid" : "ghost"}
                                onClick={() => {
                                setCursor(m);
                                setMode("month");
                                onChange?.({ mode: "year", monthStart: m });
                                }}
                            >
                                {m.toLocaleString('en-US', { month: "short" })}
                            </Button>
                            );
                        })}
                    </Grid>
                  </Tabs.Content>

                  {/* <Tabs.Content value="year">
                  </Tabs.Content> */}
                </Tabs.Root>
              </Popover.Body>
            </Popover.Content>
          </Popover.Positioner>
        </Popover.Root>
      </HStack>
    </Box>
  );
}
