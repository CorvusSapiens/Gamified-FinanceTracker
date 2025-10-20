import { EmptyState, Flex } from "@chakra-ui/react";
import { HiOutlineHandRaised } from 'react-icons/hi2';

const Unauthorised = () => {

    return (
        <Flex minH={"100vh"} direction={"column"} justifyContent={"center"} justifyItems={"center"}>
            <EmptyState.Root>
                <EmptyState.Content >
                    <EmptyState.Indicator> 
                        <HiOutlineHandRaised />
                    </EmptyState.Indicator>
                    <EmptyState.Title>
                        Unauthorised
                    </EmptyState.Title>
                    <EmptyState.Description>
                        Sorry, this page is not open for you. Please go back or contact the customer service. 
                    </EmptyState.Description>
                </EmptyState.Content>
            </EmptyState.Root>
        </Flex>
    )
}

export default Unauthorised;