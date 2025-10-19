import { Grid, Heading } from "@chakra-ui/react";
import Token from "./Token";
import Goods from "./Goods";
import type { GoodsDetail } from "./Goods";
import { createContext, useEffect, useState } from "react";
import { userAPI } from "@/service/api";

interface StoreContextType {
    token: number,
    setToken: React.Dispatch<React.SetStateAction<number>>
}

export const StoreContext = createContext<StoreContextType | undefined>(
    {
        token: 0,
        setToken: () => { }
    }
);

const Store = () => {
    const [storeInfo, setStoreInfo] = useState<{ tokenBalance: number, storeGoods: GoodsDetail[] }>();
    const [token, setToken] = useState(0);

    const fetchGoodsList = async () => {
        const data = await userAPI.getAllGoods();
        setStoreInfo(data);
        setToken(data.tokenBalance ?? 0);
    }

    useEffect(() => {
        fetchGoodsList();
    }, [])

    const contextValue = {
        token,
        setToken,
    }

    return (
        <StoreContext value={contextValue}>
            <div className="flex flex-col w-full h-full gap-10">
                <div className="flex justify-between !mt-7">
                    <Heading
                        mb={1}
                        fontSize="44px"
                        fontFamily='"Abril Fatface", serif'
                        color="var(--text-primary, #404040)"
                    >
                        Store
                    </Heading>
                    <Token value={token} />
                </div>
                <Grid templateColumns={{
                    base: "repeat(1, 1fr)",
                    sm: "repeat(1, 1fr)",
                    lg: "repeat(2, 1fr)",
                    "2xl": "repeat(3, 1fr)"
                }}>
                    {
                        storeInfo &&
                        storeInfo?.storeGoods.map((item, index) => (
                            <Goods detail={item} key={item.id} />
                        ))
                    }
                </Grid>
            </div>
        </StoreContext>
    )
}

export default Store;