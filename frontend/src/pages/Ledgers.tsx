import { Stack } from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";

const Ledgers = () => {
    return (
        <AppLayout 
            middleTitle="Ledgers"
            middleSubtitle="Get an overview of your ledgers and manage sharing here."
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

export default Ledgers;