// import AppLayout from "@/components/pageLayout";
import { Button } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "@/components/pageLayout";

const Settings = () => {
    const { headerHost, middleHost, rightHost } = useOutletContext<LayoutOutletContext>();
    const middleTitle="Settings"
    const middleSubtitle="All the preferences you would like to alter are here. "

    const MiddleNode = (
        <Button onClick={() => signout()}>
            Sign out
        </Button>
    );

    const RightNode = (
        <></>
    );

    const HeaderNode = (
    <>
        <div>
        <h1 style={{
            marginBottom: 4,
            fontSize: "44px",
            fontFamily: '"Abril Fatface", serif',
            color: "var(--text-primary, #404040)"
        }}>
            {middleTitle}
        </h1>
        <p style={{
            marginLeft: 4,
            fontFamily: '"Readex Pro", sans-serif',
            fontSize: 16,
            fontWeight: 400,
            color: "#AEAEAE"
        }}>
            {middleSubtitle}
        </p>
        </div>
    </>
    );

    const navigate = useNavigate();

    const signout = () => {
        localStorage.clear();
        navigate('/login');
    }

    return (
        <>
        {headerHost && createPortal(HeaderNode, headerHost)}
        {middleHost && createPortal(MiddleNode, middleHost)}
        {rightHost  && createPortal(RightNode,  rightHost)}
        </>
    )
}

export default Settings;