import React from "react";
import "./style.css";
interface AppLayoutProps {
    middle?: React.ReactNode;
    right?: React.ReactNode;
    middleTitle?: string;
    middleSubtitle?: string;
    OtherComponents?: React.ReactNode;
    onAddClick?: () => void;
    showSwitchClick?: boolean;
}
export type LayoutOutletContext = {
    headerHost: HTMLDivElement | null;
    middleHost: HTMLDivElement | null;
    rightHost: HTMLDivElement | null;
    setRightVisible: (visible: boolean) => void;
    setShowSwitchClick?: (v: boolean) => void;
};
type UserTheme = {
    bgImage?: string;
    createIcon?: string;
    itemIcons?: string[];
};
interface ThemesContextType {
    theme: UserTheme | null;
    hasTheme: boolean;
    setTheme: React.Dispatch<React.SetStateAction<UserTheme | null>>;
    fetchTheme: () => Promise<void>;
    themed: <T>(v: T) => T | undefined;
}
export declare const ThemesContext: React.Context<ThemesContextType | undefined>;
declare const AppLayout: React.FC<AppLayoutProps>;
export default AppLayout;
