import { Button, Card, Image } from "@chakra-ui/react"

type GoodsDetail = {
    title: string,
    description: string,
    imgurl?: string,
    price: number,
    purchased?: boolean
}

const Goods = ({ detail, className, ...props }: { detail: GoodsDetail, className?: string, props? : React.ReactNode }) => {

    return (
        <Card.Root size="sm" className={`${className} `}>
            <Card.Body>
                {detail.imgurl != undefined ? (
                    <Image width={"full"} aspectRatio={"square"} src={detail.imgurl} fit={"contain"} alt={detail.title}/>
                ) : (<></>)}
            </Card.Body>
            <Card.Title px={4}>
                {detail.title}
            </Card.Title>
            <Card.Description px={4}>
                {detail.description}
            </Card.Description>
            <Card.Footer pt={4} justifyContent={"right"}>
                <Button disabled={detail.purchased} variant={"surface"}>
                    {detail.purchased ? "Purchased" : (
                        <div className="flex gap-2 h-5 items-center">
                            <div className="h-4 aspect-square rounded-full outline-1 outline-gray-400 select-none bg-slate-200 flex flex-col items-center justify-center">
                                <h3 className="!text-xs text-gray-600">
                                    T
                                </h3>
                            </div>
                            <h1 className="text-right w-full">
                                {detail.price}
                            </h1>
                        </div>
                    )}</Button>
            </Card.Footer>
        </Card.Root>
    )
}

export default Goods
export type { GoodsDetail as Goods }