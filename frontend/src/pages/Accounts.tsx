import { Stack } from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";

const Accounts = () => {
    return (
        <AppLayout 
            middleTitle="Accounts"
            middleSubtitle="Get an overview of your accounts and balances here."
            onAddClick={() => alert("Add button clicked!")}
            middle={
                <Stack spaceY={4}>

                </Stack>
            }
            right={
                <Stack spaceY={4}>

                </Stack>
            }
        />
    );
};

export default Accounts;