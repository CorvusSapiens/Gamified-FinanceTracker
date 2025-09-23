import React from "react";
import { Box, Text, HStack, Flex } from "@chakra-ui/react";
import DateSelector from "@/components/dateSelector/dateSelector";


interface HomeMainpage {
  title: string;
  subtitle: string;
  children?: React.ReactNode;
  dateSelect?: boolean;
}
const HomeMainpage: React.FC<HomeMainpage> = ({ title, subtitle, children, dateSelect }) =>  {
  return (
    <Box
      css={{
        "&::-webkit-scrollbar": { display: "none" }, // Chrome/Safari
        scrollbarWidth: "none",                      // Firefox
        msOverflowStyle: "none",                     // Edge/IE
      }}
      h="100vh"
      w="100%"
      overflow="auto"
    >
      {/* title */}
      <Box
        position="sticky"
        top={0}
        zIndex={1}
        bg="gray.50"
        px={6}
        pt={5} pb={2}
        borderBottom="1px solid"
        borderColor="gray.200"
      >
        <HStack align="start" justify="space-between">
          <Box>
            <Text fontSize="3xl" fontWeight="bold" color="black">
              {title}
            </Text>
            {subtitle && (
              <Text mt={1} fontSize="sm" color="gray.600">
                {subtitle}
              </Text>
            )}
          </Box>
        </HStack>
        <Box mt={5}>
          {dateSelect && <DateSelector/>}
        </Box>
      </Box>
      <Flex p={8} w="100%" h="100vh" direction="column">
        {children}
      </Flex>
    </Box>
  );
};

export default HomeMainpage;