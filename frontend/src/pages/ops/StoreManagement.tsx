import AppLayout, { type LayoutOutletContext } from "@/components/pageLayout";
import type { GoodsDetail } from '@/components/store/Goods'
import Goods from "@/components/store/Goods";
import { opsAPI } from "@/service/api";
import { Flex, Grid } from "@chakra-ui/react";
import { createContext, useEffect, useState } from "react";
import CreateStoreGoodsDialog from "../modal/CreateStoreGoods/CreateStoreGoodsDialog";
import HeaderNode from "@/components/layoutNodes/HeaderNode";
import { createPortal } from "react-dom";
import { useOutletContext } from "react-router-dom";

interface StoreManagementContextType {
    fetchGoodsList: () => Promise<void>;
}

export const StoreManagementContext = createContext<StoreManagementContextType | undefined>(undefined);

const StoreManagement = () => {
    const [goodsList, setGoodsList] = useState<GoodsDetail[]>();
    const [dialogOpen, setDialogOpen] = useState<boolean>(false);
    const { headerHost, middleHost, rightHost } = useOutletContext<LayoutOutletContext>();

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

    const headerNode = (<HeaderNode middleTitle="Store Goods Management" onAddClick={()=>setDialogOpen(true)} />);

    const middleNode = (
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
    );

    return (
        <StoreManagementContext value={contextValue}>
            <CreateStoreGoodsDialog isOpen={dialogOpen} setIsOpen={setDialogOpen} />
            {headerHost && createPortal(headerNode, headerHost)}
            {middleHost && createPortal(middleNode, middleHost)}
            
        </StoreManagementContext>
    )
}

export default StoreManagement;