type GoodsDetail = {
    id?: number;
    title: string;
    description: string;
    imgurl?: string;
    price: number;
    purchased?: boolean;
};
declare const Goods: ({ detail, className, isMockMode, isOpsMode, ...props }: {
    detail: GoodsDetail;
    className?: string;
    isMockMode?: boolean;
    isOpsMode?: boolean;
    props?: React.ReactNode;
}) => import("react/jsx-runtime").JSX.Element;
export default Goods;
export type { GoodsDetail };
