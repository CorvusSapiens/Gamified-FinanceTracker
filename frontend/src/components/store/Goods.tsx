import { Button, Card, Flex, Image, ProgressCircle, Spinner } from "@chakra-ui/react"
import { IoEllipsisHorizontalSharp } from "react-icons/io5" 
import { API_CONFIG } from "@/config/api"
import { useContext, useEffect, useState } from "react"
import { StoreContext } from "./Store"
import { userAPI } from "@/service/api"
import { data } from "react-router-dom"

type GoodsDetail = {
    id?: number,
    title: string,
    description: string,
    imgurl?: string,
    price: number,
    purchased?: boolean
}

const PriceIndicator = ({className, price }: {className?:string, price?: number }) => {
    return (
        <div className={`${className} flex gap-2 h-5 items-center`}>
            <div className="h-4 aspect-square rounded-full outline-1 outline-gray-400 select-none bg-slate-200 flex flex-col items-center justify-center">
                <h3 className="!text-xs text-gray-600">
                    T
                </h3>
            </div>
            <h1 className="text-right w-full">
                {price ?? 0}
            </h1>
        </div>
    )
}

const Goods = ({ detail, className, isMockMode, isOpsMode, ...props }: { detail: GoodsDetail, className?: string, isMockMode?:boolean, isOpsMode?: boolean, props?: React.ReactNode }) => {
    const { token, setToken } = useContext(StoreContext)!;
    const [goods, setGoods] = useState<GoodsDetail>();
    const [dataReady, setDataReady] = useState(false);

    const purchaseGoods = async({goodsId} : {goodsId? : number}) => {
        if(goodsId != undefined) {
            try {
                const data = await userAPI.purchaseGoods(goodsId);
                setToken(data.tokenBalance);
                if(data.id === detail.id) {
                    setGoods(prev => {return {
                        ...prev!,
                        purchased: data.purchased
                    }})
                }
            } catch (error) {
                console.error(error);
            }
        }
    }

    useEffect(()=> {
        if(detail) {
            setGoods(detail);
            setDataReady(true);
        }
    }, [detail])

    if(!dataReady) {
        return (
            <Card.Root size="sm" className={`${className} `}>
                <Card.Body>
                    <Spinner />
                </Card.Body>
            </Card.Root>
        )
    }

    return (
        <Card.Root size="sm" className={`${className} `}>
            <Card.Body>
                {goods!.imgurl != undefined ? (
                    <Image width={"full"} aspectRatio={"square"} src={isMockMode ? goods!.imgurl : API_CONFIG.BASE_URL + goods!.imgurl} fit={"contain"} alt={goods!.title} />
                ) : (<></>)}
            </Card.Body>
            <Card.Title px={4}>
                {goods!.title}
            </Card.Title>
            <Card.Description px={4}>
                {goods!.description}
            </Card.Description>
            <Card.Footer pt={4} justifyContent={"right"}>
                {!isOpsMode ?
                    (<Button disabled={goods!.purchased || token < goods!.price} variant={"surface"} onClick={()=>purchaseGoods({goodsId: goods?.id})}>
                        {goods!.purchased ? "Purchased" : (
                            <PriceIndicator price={goods!.price} />
                        )}</Button>) : (
                        <Flex w={"full"} justifyContent={"space-between"} justifyItems={"center"}>
                            <PriceIndicator price={goods!.price} />
                            <Button variant={"surface"} rounded={"full"} p={0} w={5} h={5} gap={0} minW={0} minH={0}>
                                    <IoEllipsisHorizontalSharp className="!w-3 !h-3 !p-0 !m-0" />
                                </Button>
                        </Flex>
                    )}
            </Card.Footer>
        </Card.Root>
    )
}

export default Goods
export type { GoodsDetail }