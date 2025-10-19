import AppLayout from "@/components/pageLayout";
import type { GoodsDetail } from '@/components/store/Goods'
import Goods from "@/components/store/Goods";
import { opsAPI } from "@/service/api";
import { Flex, Grid } from "@chakra-ui/react";
import { createContext, useEffect, useState } from "react";
import CreateStoreGoodsDialog from "../modal/CreateStoreGoods/CreateStoreGoodsDialog";

interface StoreManagementContextType {
    fetchGoodsList: () => Promise<void>;
}

export const StoreManagementContext = createContext<StoreManagementContextType | undefined>(undefined);

const StoreManagement = () => {
    const [goodsList, setGoodsList] = useState<GoodsDetail[]>();
    const [dialogOpen, setDialogOpen] = useState<boolean>(false);

    const fetchGoodsList = async () => {
        const data = await opsAPI.getAllGoods();
        setGoodsList(data);
    }

    useEffect(()=> {
        fetchGoodsList();
    }, [])

    const contextValue = {
        fetchGoodsList
    }

    return (
        <StoreManagementContext value={contextValue}>
            <CreateStoreGoodsDialog isOpen={dialogOpen} setIsOpen={setDialogOpen} />
            <AppLayout middleTitle="Store Goods Management" middle={
                <Grid templateColumns={{
                    base: "repeat(1, 1fr)",
                    sm: "repeat(2, 1fr)",
                    md: "repeat(2, 1fr)",
                    lg: "repeat(3, 1fr)",
                    xl: "repeat(4, 1fr)"
                }}>
                    {
                        goodsList &&
                        goodsList?.map((item, index) => (
                            <Goods detail={item} key={item.id} isOpsMode={true}/>
                        ))
                    }
                </Grid>
            } 
            onAddClick={()=>setDialogOpen(true)}
            />
        </StoreManagementContext>
    )
}

export default StoreManagement;