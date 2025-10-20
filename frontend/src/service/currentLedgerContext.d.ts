import type { ReactNode } from 'react';
interface CurrentLedgerContextType {
    currentLedgerId: number | null;
    setCurrentLedgerId: (id: number) => void;
    clearCurrentLedger: () => void;
    isLoading: boolean;
}
export declare function CurrentLedgerProvider({ children }: {
    children: ReactNode;
}): import("react/jsx-runtime").JSX.Element;
export declare function useCurrentLedger(): CurrentLedgerContextType;
export {};
