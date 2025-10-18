import { Grid, Heading } from "@chakra-ui/react";
import Token from "./Token";
import Goods from "./Goods";
import { mock } from "./Goods.stories";

const Store = () => {

    return (
        <div className="flex flex-col w-full h-full gap-10">
            <div className="flex justify-between">
                <Heading
                    mb={1}
                    fontSize="44px"
                    fontFamily='"Abril Fatface", serif'
                    color="var(--text-primary, #404040)"
                >
                    Store
                </Heading>
                <Token value={20} />
            </div>
            <Grid templateColumns={"repeat(2, 1fr)"} gap={5}>
                <Goods detail={mock} />
            </Grid>
        </div>
    )
}

export default Store;