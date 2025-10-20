interface StoreContextType {
    token: number;
    setToken: React.Dispatch<React.SetStateAction<number>>;
}
export declare const StoreContext: import("react").Context<StoreContextType | undefined>;
declare const Store: () => import("react/jsx-runtime").JSX.Element;
export default Store;
