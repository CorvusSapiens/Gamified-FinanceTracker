// import AppLayout from "@/components/pageLayout";
import { Button } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "@/components/pageLayout";
import HeaderNode from "@/components/layoutNodes/HeaderNode";
import { useEffect } from "react";

const Settings = () => {
    const { headerHost, middleHost, rightHost, setRightVisible, setShowSwitchClick } = useOutletContext<LayoutOutletContext>();
    const MiddleNode = (
        <Button onClick={() => signout()}>
            Sign out
        </Button>
    );

    const RightNode = (
        <></>
    );

    const headerNode = (<HeaderNode middleTitle={"Settings"} middleSubtitle={"All the preferences you would like to alter are here. "} />)

    useEffect(() => {
        setRightVisible(false);
        setShowSwitchClick?.(false);
    }, [setRightVisible, setShowSwitchClick]);

    const navigate = useNavigate();

    const signout = () => {
        localStorage.clear();
        navigate('/login');
    }

    return (
        <>
        {headerHost && createPortal(headerNode, headerHost)}
        {middleHost && createPortal(MiddleNode, middleHost)}
        </>
    )
}

export default Settings;