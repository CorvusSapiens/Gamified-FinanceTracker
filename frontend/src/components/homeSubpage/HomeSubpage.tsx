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
        
        
          {bottom}
        </Box>
  
    </div>
  );
};

export default HomeSubpage;