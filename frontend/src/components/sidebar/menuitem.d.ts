interface MenuItemProps {
    text: string;
    icon: any;
    link?: string;
}
declare const MenuItem: ({ item, idx, currentPath, onNavigate, testMode, ...props }: {
    item: MenuItemProps;
    idx?: number;
    currentPath?: string;
    onNavigate?: (link?: string) => void;
    testMode?: boolean;
    props?: React.ReactNode;
}) => import("react/jsx-runtime").JSX.Element;
export default MenuItem;
