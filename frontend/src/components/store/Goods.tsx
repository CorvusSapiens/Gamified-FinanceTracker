import { Button, Card, Flex, Image, ProgressCircle, Spinner } from "@chakra-ui/react"
import { IoEllipsisHorizontalSharp } from "react-icons/io5" 
import { API_CONFIG } from "@/config/api"
import { useContext, useEffect, useState } from "react"
import { StoreContext } from "./Store"
import { userAPI } from "@/service/api"
import { data } from "react-router-dom"
import { Small } from "@/stories/Button.stories"
import COIN from "@/assets/icons/coin.png"

type GoodsDetail = {
    id?: number,
    title: string,
    description: string,
    imgurl?: string,
    price: number,
    purchased?: boolean
}

const PriceIndicator = ({ className, price }: { className?: string; price?: number }) => {
    return (
        <div className={`${className} flex gap-2 items-center`}>
            <div className="h-4 aspect-square flex items-center justify-center">
                <Image src={COIN} alt="coin" boxSize="16px" objectFit="contain" />
            </div>
            <h1 className="text-right w-full">
                {price ?? ''}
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
                    // Dispatch event to notify Settings page to refresh log button themes and Store to refresh list
                    window.dispatchEvent(new Event('goodsPurchased'));
                    window.dispatchEvent(new Event('storeRefresh'));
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
        <Card.Root 
            size="sm" 
            className={`${className} `} 
            maxHeight="200px"
            maxWidth="600px"
            borderRadius={10}
            >
            <Card.Body p={0}>
                {goods!.imgurl != undefined ? (
                    <Flex justify="center" align="center">
                        <Image 
                            w="100%"
                            maxHeight="100px"
                            maxWidth="100px"
                            aspectRatio="square" 
                            src={isMockMode ? goods!.imgurl : API_CONFIG.BASE_URL + goods!.imgurl} 
                            fit="contain" 
                            alt={goods!.title} 
                        />
                    </Flex>
                ) : (<></>)}
            </Card.Body>
            <Card.Title px={4} fontSize={14}>
                {goods!.title}
            </Card.Title>
            <Card.Description px={4} fontSize={10}>
                <span className="select-none line-clamp-2">{goods!.description}</span>
            </Card.Description>
            <Card.Footer py={2} px={2} justifyContent={"right"}>
                {!isOpsMode ?
                    (<Button 
                        disabled={goods!.purchased || token < goods!.price} 
                        variant={"surface"} 
                        maxHeight="24px"
                        maxWidth="90px"
                        borderRadius={100}
                        onClick={()=>purchaseGoods({goodsId: goods?.id})}>
                        {goods!.purchased ? "Purchased" : (
                            <PriceIndicator price={goods!.price} />
                        )}</Button>) : (
                        <Flex w={"full"} justifyContent={"space-between"} justifyItems={"center"}>
                            <PriceIndicator price={goods!.price}/>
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
export { PriceIndicator }
export type { GoodsDetail }