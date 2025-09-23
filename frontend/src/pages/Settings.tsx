import AppLayout from "@/components/pageLayout";
import { Button } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

const Settings = () => {
    const navigate = useNavigate();

    const signout = () => {
        localStorage.clear();
        navigate('/login');
    }

    return (
        <AppLayout
        middleTitle="Settings"
        middleSubtitle="All the preferences you would like to alter are here. "
        middle={
            <Button onClick={() => signout()}>
                Sign out
            </Button>
        } right={<></>}/>
    )
}

export default Settings;