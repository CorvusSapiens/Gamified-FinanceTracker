import React from "react";
import { Box, Flex } from "@chakra-ui/react";

interface HomeSubpage {
  children?: React.ReactNode;
  // bottom?: React.ReactNode;
}

const HomeSubpage: React.FC<HomeSubpage> = ({ children }) => {
  return (
    <Flex
      p={8}
      w="100%"
      maxW="550px"
      h="100vh"
      direction="column"
      css={{
        "&::-webkit-scrollbar": { display: "none" }, // Chrome/Safari
        scrollbarWidth: "none",                      // Firefox
        msOverflowStyle: "none",                     // Edge/IE
      }}
      bg="white"
      overflow="auto"
    >
      {children}
    </Flex>
  );
};

export default HomeSubpage;