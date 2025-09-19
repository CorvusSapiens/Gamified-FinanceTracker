// components/layout/HomeSubpageGrid.tsx
import React from "react";
import { Box } from "@chakra-ui/react";

interface HomeSubpage {
  top?: React.ReactNode;
  bottom?: React.ReactNode;
}

const HomeSubpage: React.FC<HomeSubpage> = ({ top, bottom }) => {
  return (
    <div style={{ display: "grid", 
    gridTemplateRows: `40vh 1fr`, 
    height: "100vh", 
    width: "100%" , 
    maxWidth: "500px",
    backgroundColor: "white",
    overflow: "auto",

    }}>

      <Box  p={6} h='100%' maxH='400px' >
        {top}
      </Box>
      <Box p={6} h="100%">
        <Box
          bg="gray.50"
          p={4}
          rounded="xl"
          shadow="sm"
          border="1px solid"
          maxW="600px"
          w="100%"
          h="100%"
          borderColor="gray.100"
          display="flex"
          flexDirection="column"
        >
          {bottom}
        </Box>
      </Box>
    </div>
  );
};

export default HomeSubpage;
