import { Image } from "@chakra-ui/react"
import COIN from "@/assets/icons/coin.png"

interface TokenProps {
    value?: number
    imgWidth?: number
}

const Token = ({ value, imgWidth }: TokenProps) => {
    const width = imgWidth! /5
    const height = width /3
    return (
        <div 
            style={{ 
                    width: `${width}px`, 
                    height: `${height}px`,
                    minWidth: 12,
                    minHeight: 4
            }}
            className="min-w-0 rounded-full outline-gray-300 outline-2 !px-2 bg-gray-50 flex justify-between items-center select-none">
            <div className="h-full flex items-center justify-center aspect-square">
                <Image
                    src={COIN}
                    alt="coin"
                    boxSize={`${height * 0.6}px`}
                    objectFit="contain"
                    p={0}
                />
            </div>
            <h1 className="text-right w-full">
                {value}
            </h1>
        </div>
    )
}

export default Token;