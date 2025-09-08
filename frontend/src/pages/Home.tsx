import { Box, Heading, Text, Button, VStack } from "@chakra-ui/react"

const Home = () => {
    return (
        <Box
            minH="100vh"
            display="flex"
            alignItems="center"
            justifyContent="center"
            bg="gray.50"
        >
            <VStack gap={6}>
                <Heading color="teal.600">Welcome to Your Project</Heading>
                <Text fontSize="lg" color="gray.600">
                    This is a simple test page built with Chakra UI
                </Text>
                <Button colorScheme="teal" size="lg">
                    Get Started
                </Button>
            </VStack>
        </Box>
    )
}

export default Home