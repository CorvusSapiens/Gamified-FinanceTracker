type Mode = "week" | "month" | "year";
export type MarkedDates = Set<string>;
export type DateHeaderPickerV3Props = {
    defaultMode?: Mode;
    defaultDate?: Date;
    markedDates?: MarkedDates;
    onChange?: (range: {
        begin: Date;
        end: Date;
    }) => void;
};
export default function DateSelector({ defaultMode, defaultDate, markedDates, onChange, }: DateHeaderPickerV3Props): import("react/jsx-runtime").JSX.Element;
export {};
