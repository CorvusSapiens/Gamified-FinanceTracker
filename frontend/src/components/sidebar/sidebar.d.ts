import type React from 'react';
interface SideBarProps {
    className?: string;
    testMode?: boolean;
    catEvent?: void;
    props?: React.ReactNode;
    showCat?: boolean;
    hasTheme?: boolean;
}
declare const SideBar: ({ className, testMode, catEvent, showCat, ...props }: SideBarProps) => import("react/jsx-runtime").JSX.Element;
export default SideBar;
