interface TransactionsContextType {
    fetchTransactionList: () => Promise<void>;
}
export declare const TransactionsContext: import("react").Context<TransactionsContextType | undefined>;
declare const Home: () => import("react/jsx-runtime").JSX.Element;
export default Home;
