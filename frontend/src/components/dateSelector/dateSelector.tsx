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
  `${d.getFullYear()}-${String(d.getMonth()).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

type Mode = "week" | "month" | "year";
export type MarkedDates = Set<string>;

export type DateHeaderPickerV3Props = {
  defaultMode?: Mode;
  defaultDate?: Date;
  markedDates?: MarkedDates;
  onChange?: (range: {begin: Date, end: Date}) => void;
};

const dayNames = ["M", "T", "W", "T", "F", "S", "S"];

export default function DateSelector({
  defaultMode = "week",
  defaultDate = new Date(),
  markedDates,
  onChange,
}: DateHeaderPickerV3Props) {
  const LS_KEY = "insights.dateSelector";
  const persisted = React.useMemo(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      return raw ? JSON.parse(raw) as {
        mode?: Mode;
        cursor?: string;           
        selectedWeekStart?: string;
      } : null;
    } catch {
      return null;
    }
  }, []);
  const [mode, setMode] = React.useState<Mode>(() =>
    (persisted?.mode as Mode) ?? defaultMode
  );
  const [cursor, setCursor] = React.useState<Date>(() =>
    persisted?.cursor ? new Date(persisted.cursor) : startOfDay(defaultDate)
  );
  const [selectedWeekStart, setSelectedWeekStart] = React.useState<Date>(() =>
    persisted?.selectedWeekStart ? new Date(persisted.selectedWeekStart) : startOfWeekMon(defaultDate)
  );
  const selectedWeekEnd = addDays(selectedWeekStart, 6);
  const [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    localStorage.setItem(
      LS_KEY,
      JSON.stringify({
        mode,
        cursor,            
        selectedWeekStart, 
      })
    );
    rangeChange(cursor);
  }, [LS_KEY, mode, cursor, selectedWeekStart]);
  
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

  const goPrev = (isPrev: boolean) => {
    let nextCursor: Date;
    if (mode === "week") {
      const nextWeekStart = addDays(selectedWeekStart, isPrev ? -7 : 7);
      setSelectedWeekStart(nextWeekStart);
      nextCursor = nextWeekStart;
    } else if (mode === "month") {
      nextCursor = addMonths(cursor, isPrev ? -1 : 1);
    } else {
      nextCursor = addMonths(cursor, isPrev ? -12 : 12);
    }
    setCursor(nextCursor);
    rangeChange(nextCursor);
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
      setCursor(ws)
    }
  };
  
  const rangeChange = (cursor: Date) => {
    let begin: Date;
    let end: Date;
    switch (mode) {
      case "week": {
        const dow = (cursor.getDay() + 6) % 7;
        begin = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() - dow);
        console.log("begin", begin);
        end   = new Date(begin.getFullYear(), begin.getMonth(), begin.getDate() + 6, 23, 59, 59, 999);
        console.log("end", end);
        break;
      }
      case "month": {
        begin = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
        end   = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0, 23, 59, 59, 999);
        break;
      }
      case "year": {
        begin = new Date(cursor.getFullYear(), 0, 1);
        end   = new Date(cursor.getFullYear() + 1, 0, 0, 23, 59, 59, 999);
        break;
      }
      // case "custom": {
      //   begin = customBegin!;
      //   end   = customEnd!;
      //   break;
      // }
    }
    onChange?.({ begin, end });
  }
  const handleOpenChange = React.useCallback(({ open }: { open: boolean }) => {
    setOpen(open);
    if (!open) {
      rangeChange(cursor);
    }
  }, [mode, cursor]);

  return (
    <Box>
      <HStack
        bg="white"
        _dark={{ bg: "whiteAlpha.100", borderColor: "whiteAlpha.300"}}
        border="1px"
        borderColor="gray.200"
        borderRadius="md"
        pr="3"
        // py="1.5"
        justify="space-between"
      >
        <Popover.Root positioning={{ placement: "bottom-start" }}  open={open} onOpenChange={handleOpenChange}>
            
          <Popover.Anchor asChild>
            <HStack
                px="2"
                py="1"
                borderRadius="md"
                cursor="pointer"
            >
                <IconButton aria-label="Prev" size="sm" variant="ghost" onClick={() => goPrev(true)} _hover={{ bg: "white"}}>
                    <ChevronLeft />
                </IconButton>
                <Text fontWeight="semibold" minW="8rem" textAlign="center">
                    {headerTitle}
                </Text>
                <IconButton aria-label="Prev" size="sm" variant="ghost" onClick={() => goPrev(false)} _hover={{ bg: "white"}}>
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
                    <Box pb="1" color="gray.500">
                      <Grid templateColumns="repeat(7, 1fr)" gap="1">
                        {dayNames.map((n, i) => (
                          <GridItem key={i}>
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
