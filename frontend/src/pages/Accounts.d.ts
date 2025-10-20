interface AccountsContextType {
    fetchAccountList: () => Promise<void>;
}
export declare const AccountsContext: import("react").Context<AccountsContextType | undefined>;
declare const Accounts: () => import("react/jsx-runtime").JSX.Element;
export default Accounts;
