import React from "react";
import { Box } from "@chakra-ui/react";


interface HomeMainpage {
  children?: React.ReactNode;
}
const HomeMainpage: React.FC<HomeMainpage> = ({ children }) =>  {
  return (
    <div style={{ 
       
    height: "100vh", 
    width: "100%" , 
    backgroundColor: "white",
    overflow: "auto",

    }}>
      {children}
  
    </div>
  );
};

export default HomeMainpage;