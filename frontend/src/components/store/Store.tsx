import { Grid, Flex, Box } from "@chakra-ui/react";
import Token from "./Token";
import Goods from "./Goods";
import type { GoodsDetail } from "./Goods";
import { createContext, useEffect, useState, useCallback } from "react";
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

interface StoreProps {
    imgHeight?: number
    imgWidth?: number
}

const Store = ({imgHeight = 964, imgWidth = 457}: StoreProps) => {
    const pt = imgHeight / 11
    const pl = imgWidth / 11
    const [storeInfo, setStoreInfo] = useState<{ tokenBalance: number, storeGoods: GoodsDetail[] }>();
    const [token, setToken] = useState(0);

    const fetchGoodsList = useCallback(async () => {
        try {
            const data = await userAPI.getAllGoods();
            // Filter out purchased goods - only show unpurchased goods in the store
            const unpurchasedGoods = data.storeGoods.filter((good: GoodsDetail & { purchased?: boolean }) => !good.purchased);
            setStoreInfo({
                ...data,
                storeGoods: unpurchasedGoods
            });
            setToken(data.tokenBalance ?? 0);
        } catch (error) {
            console.error("Error fetching goods list:", error);
        }
    }, []);

    useEffect(() => {
        fetchGoodsList();
    }, [fetchGoodsList]);

    useEffect(() => {
        // Listen for store refresh events
        const handleStoreRefresh = () => {
            console.log("Store refresh event received");
            fetchGoodsList();
        };
        
        window.addEventListener('storeRefresh', handleStoreRefresh);
        
        return () => {
            window.removeEventListener('storeRefresh', handleStoreRefresh);
        };
    }, [fetchGoodsList])

    const contextValue = {
        token,
        setToken,
    }

    return (
        <StoreContext.Provider value={contextValue}>
            <Box 
                w="full" 
                minH="100vh" 
                position="relative"
                >
                    <Box pt={pt} pb={6} pl={pl}>
                        <Token 
                            value={token} 
                            imgWidth={imgWidth}
                            />
                    </Box>
                <Flex justify="center">
                        <Grid 
                            pt={8}
                            gap={6}
                            w="85%"
                            templateColumns={{
                            base: "repeat(1, 1fr)",
                            sm: "repeat(2, 1fr)",
                            lg: "repeat(3, 1fr)",
                            "2xl": "repeat(4, 1fr)"
                        }}>
                            {
                                storeInfo &&
                                storeInfo?.storeGoods.map((item) => (
                                    <Goods detail={item} key={item.id} />
                                ))
                            }
                        </Grid>
                </Flex>
            </Box>
        </StoreContext.Provider>
    )
}

export default Store;