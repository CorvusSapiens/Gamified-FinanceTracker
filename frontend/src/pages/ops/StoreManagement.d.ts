interface StoreManagementContextType {
    fetchGoodsList: () => Promise<void>;
}
export declare const StoreManagementContext: import("react").Context<StoreManagementContextType | undefined>;
declare const StoreManagement: () => import("react/jsx-runtime").JSX.Element;
export default StoreManagement;
