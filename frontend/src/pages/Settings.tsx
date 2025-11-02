import { useState, useEffect, useContext } from "react";
import { 
    Stack, 
    Card, 
    Button, 
    Field, 
    Input, 
    InputGroup,
    IconButton,
    Text, 
    Flex,
    Tabs,
    Box,
    RadioCard,
    Image,
    Grid,
    VStack
} from "@chakra-ui/react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "@/components/pageLayout";
import HeaderNode from "@/components/layoutNodes/HeaderNode";
import { useUser } from "@/service/userContext";
import { userAPI } from "@/service/api";
import { API_CONFIG } from "@/config/api"
import { ThemesContext } from "@/components/pageLayout";
import showAchievementToast from "@/components/achievement/achivementToast";

type GoodsDetail = {
    id?: number,
    title: string,
    imgurl?: string
}

type UserTheme = {
    id?: number,
    name?: string;
    bgImage?: string;
    createIcon?: string;
    itemIcons?: string[];
    headerColor?: string;
    subTitleColor?: string;
};

const DEFAULT_THEME: GoodsDetail = {
  id: 0,
  title: "Default",
};

const Settings = () => {
    const { headerHost, middleHost, rightHost, setRightVisible, setShowSwitchClick } = useOutletContext<LayoutOutletContext>();
    const { user, refreshUserInfo } = useUser();
    const navigate = useNavigate();

    // Email management states
    const [email, setEmail] = useState("");
    const [isEmailLoading, setIsEmailLoading] = useState(false);
    const [emailMessage, setEmailMessage] = useState("");

    // Password change states
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isPasswordLoading, setIsPasswordLoading] = useState(false);
    const [passwordMessage, setPasswordMessage] = useState("");
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Data export states
    const [isExporting, setIsExporting] = useState(false);
    const [exportMessage, setExportMessage] = useState("");

    // Personalized theme states
    const [userThemes, setUserThemes] = useState<GoodsDetail[]>([]);
    const [userSelectedTheme, setUserSelectedTheme] = useState<UserTheme | null>(null);
    const {setTheme, setHasTheme} = useContext(ThemesContext)!;
    const fetchAllTheme = async () => {
        const themes = await userAPI.getAllThemes();
        const userSelectedTheme = await userAPI.getTheme();
        const merged = [DEFAULT_THEME, ...themes];
        setUserThemes(merged);
        setUserSelectedTheme(userSelectedTheme);
    }

    useEffect(() => {
    const storedAchievements = localStorage.getItem("pendingAchievements");
    if (storedAchievements) {
      const achievements = JSON.parse(storedAchievements);
      achievements.forEach((achievement: any, index: number) => {
        setTimeout(() => {
          showAchievementToast(achievement);
        }, index * 1000);
      });
      localStorage.removeItem("pendingAchievements");
    }
    }, []);


    useEffect(() => {
        setRightVisible(false);
        setShowSwitchClick?.(false);
    }, [setRightVisible, setShowSwitchClick]);

    // Initialize email from user context
    useEffect(() => {
        if (user) {
            setEmail(user.email || "");
            fetchAllTheme();
        }
    }, [user]);

    const handleEmailUpdate = async () => {
        if (!email.trim()) {
            setEmailMessage("Email cannot be empty");
            return;
        }

        setIsEmailLoading(true);
        setEmailMessage("");

        try {
            await userAPI.updateEmail(email.trim());
            setEmailMessage("Email updated successfully");
            // Refresh user info to update the email in context
            await refreshUserInfo();
        } catch (error: any) {
            setEmailMessage(error.response?.data?.error || "Failed to update email");
        } finally {
            setIsEmailLoading(false);
        }
    };

    const handlePasswordChange = async () => {
        if (!currentPassword || !newPassword || !confirmPassword) {
            setPasswordMessage("All fields are required");
            return;
        }

        if (newPassword !== confirmPassword) {
            setPasswordMessage("New passwords do not match");
            return;
        }

        if (newPassword.length < 6) {
            setPasswordMessage("New password must be at least 6 characters");
            return;
        }

        setIsPasswordLoading(true);
        setPasswordMessage("");

        try {
            await userAPI.changePassword(currentPassword, newPassword);
            setPasswordMessage("Password changed successfully");
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");
        } catch (error: any) {
            setPasswordMessage(error.response?.data?.error || "Failed to change password");
        } finally {
            setIsPasswordLoading(false);
        }
    };

    const handleDataExport = async (format: 'csv' | 'pdf') => {
        setIsExporting(true);
        setExportMessage("");

        try {
            // Get transaction data
            const transactionData = await userAPI.getTransactionLog();
            
            if (format === 'csv') {
                exportToCSV(transactionData);
            } else {
                exportToPDF(transactionData);
            }
            
            setExportMessage(`Data exported as ${format.toUpperCase()} successfully`);
        } catch (error: any) {
            setExportMessage("Failed to export data");
        } finally {
            setIsExporting(false);
        }
    };

    const exportToCSV = (data: any) => {
        data = data.transactions;
        const csvContent = "data:text/csv;charset=utf-8," + 
            "Date,Amount,Category,Description\n" +
            data.map((transaction: any) => 
                `${transaction.transactionDate},${transaction.amount},${transaction.category.name},${transaction.description}`
            ).join("\n");
        
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `transactions_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const exportToPDF = (data: any) => {
        // Simple PDF generation using browser's print functionality
        data = data.transactions;
        const printWindow = window.open('', '_blank');
        if (printWindow) {
            const htmlContent = `
                <html>
                    <head><title>Transaction Report</title></head>
                    <body>
                        <h1>Transaction Report</h1>
                        <p>Generated on: ${new Date().toLocaleDateString()}</p>
                        <table border="1" style="width:100%; border-collapse: collapse;">
                            <tr>
                                <th>Date</th>
                                <th>Amount</th>
                                <th>Category</th>
                                <th>Description</th>
                            </tr>
                            ${data.map((transaction: any) => `
                                <tr>
                                    <td>${transaction.transactionDate}</td>
                                    <td>${transaction.amount}</td>
                                    <td>${transaction.category.name}</td>
                                    <td>${transaction.description}</td>
                                </tr>
                            `).join('')}
                        </table>
                    </body>
                </html>
            `;
            printWindow.document.write(htmlContent);
            printWindow.document.close();
            printWindow.print();
        }
    };

    const handleThemeChange = async (nextValue: number) => {
        if (nextValue === userSelectedTheme?.id) return;            
        try {
            const updatedTheme = await userAPI.setTheme(nextValue);
            setUserSelectedTheme(updatedTheme);
            setTheme(updatedTheme)
            setHasTheme(updatedTheme.id != 0)
            // toast.success('Change successfully');
        } catch (e) {
            setUserSelectedTheme(userSelectedTheme);
            console.error(e);
        }
    };

    const signout = () => {
        localStorage.clear();
        navigate('/login');
    };

    const MiddleNode = (
        <Box p={6}>
            <Tabs.Root defaultValue="profile" variant="enclosed">
                <Tabs.List bg="white" p={1}>
                    <Tabs.Trigger 
                        value="profile"
                        _selected={{ bg: "black", color: "white" }}
                    >
                        Profile
                    </Tabs.Trigger>
                    <Tabs.Trigger 
                        value="security"
                        _selected={{ bg: "black", color: "white" }}
                    >
                        Security
                    </Tabs.Trigger>
                    <Tabs.Trigger 
                        value="data"
                        _selected={{ bg: "black", color: "white" }}
                    >
                        Data
                    </Tabs.Trigger>
                    <Tabs.Trigger 
                        value="theme"
                        _selected={{ bg: "black", color: "white" }}
                    >
                        Theme
                    </Tabs.Trigger>
                    <Tabs.Trigger 
                        value="account"
                        _selected={{ bg: "#8B0000", color: "white" }}
                    >
                        Account
                    </Tabs.Trigger>
                </Tabs.List>

                <Tabs.Content value="profile" pl={0} py={6}>
                    <Card.Root borderRadius="2xl">
                        <Card.Header>
                            <Card.Title>User Profile</Card.Title>
                            <Card.Description>Manage your personal information</Card.Description>
                        </Card.Header>
                        <Card.Body>
                            <Stack spaceY={4}>
                                <Field.Root>
                                    <Field.Label>Username</Field.Label>
                                    <Input value={user?.username || ""} disabled />
                                </Field.Root>
                                
                                <Field.Root>
                                    <Field.Label>Email</Field.Label>
                                    <Flex gap={2}>
                                        <Input 
                                            value={email} 
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Enter your email"
                                        />
                                        <Button 
                                            onClick={handleEmailUpdate}
                                            loading={isEmailLoading}
                                            size="sm"
                                        >
                                            Update
                                        </Button>
                                    </Flex>
                                    {emailMessage && (
                                        <Text color={emailMessage.includes("success") ? "green.500" : "red.500"} fontSize="sm">
                                            {emailMessage}
                                        </Text>
                                    )}
                                </Field.Root>
                            </Stack>
                        </Card.Body>
                    </Card.Root>
                </Tabs.Content>

                <Tabs.Content value="security" pl={0} py={6}>
                    <Card.Root borderRadius="2xl">
                        <Card.Header>
                            <Card.Title>Account Security</Card.Title>
                            <Card.Description>Change your password</Card.Description>
                        </Card.Header>
                        <Card.Body>
                            <Stack spaceY={4}>
                                <Field.Root>
                                    <Field.Label>Current Password</Field.Label>
                                    <InputGroup endElement={
                                        <IconButton
                                            aria-label={showCurrentPassword ? "Hide password" : "Show password"}
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                        >
                                            {showCurrentPassword ? <FaEyeSlash /> : <FaEye />}
                                        </IconButton>
                                    }>
                                        <Input 
                                            type={showCurrentPassword ? "text" : "password"}
                                            value={currentPassword}
                                            onChange={(e) => setCurrentPassword(e.target.value)}
                                            placeholder="Enter current password"
                                        />
                                    </InputGroup>
                                </Field.Root>
                                
                                <Field.Root>
                                    <Field.Label>New Password</Field.Label>
                                    <InputGroup endElement={
                                        <IconButton
                                            aria-label={showNewPassword ? "Hide password" : "Show password"}
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => setShowNewPassword(!showNewPassword)}
                                        >
                                            {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                                        </IconButton>
                                    }>
                                        <Input 
                                            type={showNewPassword ? "text" : "password"}
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            placeholder="Enter new password"
                                        />
                                    </InputGroup>
                                </Field.Root>
                                
                                <Field.Root>
                                    <Field.Label>Confirm New Password</Field.Label>
                                    <InputGroup endElement={
                                        <IconButton
                                            aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        >
                                            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                                        </IconButton>
                                    }>
                                        <Input 
                                            type={showConfirmPassword ? "text" : "password"}
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            placeholder="Confirm new password"
                                        />
                                    </InputGroup>
                                </Field.Root>
                                
                                <Button 
                                    onClick={handlePasswordChange}
                                    loading={isPasswordLoading}
                                    colorPalette="blue"
                                >
                                    Change Password
                                </Button>
                                
                                {passwordMessage && (
                                    <Text color={passwordMessage.includes("success") ? "green.500" : "red.500"} fontSize="sm">
                                        {passwordMessage}
                                    </Text>
                                )}
                            </Stack>
                        </Card.Body>
                    </Card.Root>
                </Tabs.Content>

                <Tabs.Content value="data" pl={0} py={6}>
                    <Card.Root borderRadius="2xl">
                        <Card.Header>
                            <Card.Title>Data Management</Card.Title>
                            <Card.Description>Export your transaction data</Card.Description>
                        </Card.Header>
                        <Card.Body>
                            <Stack spaceY={4}>
                                <Text fontSize="sm" color="gray.600">
                                    Download your transaction history in various formats
                                </Text>
                                
                                <Flex gap={3}>
                                    <Button 
                                        onClick={() => handleDataExport('csv')}
                                        loading={isExporting}
                                        variant="outline"
                                        colorPalette="green"
                                    >
                                        Export as CSV
                                    </Button>
                                    
                                    <Button 
                                        onClick={() => handleDataExport('pdf')}
                                        loading={isExporting}
                                        variant="outline"
                                        colorPalette="red"
                                    >
                                        Export as PDF
                                    </Button>
                                </Flex>
                                
                                {exportMessage && (
                                    <Text color={exportMessage.includes("success") ? "green.500" : "red.500"} fontSize="sm">
                                        {exportMessage}
                                    </Text>
                                )}
                            </Stack>
                        </Card.Body>
                    </Card.Root>
                </Tabs.Content>

                <Tabs.Content value="theme" pl={0} py={6}>
                    <Card.Root borderRadius="2xl">
                        <Card.Header>
                            <Card.Title>Personalized Dressing</Card.Title>
                            <Card.Description>Choose your personalized dressing</Card.Description>
                        </Card.Header>
                        <Card.Body>
                            <RadioCard.Root 
                                value={String(userSelectedTheme? userSelectedTheme.id : 0)}
                                onValueChange={(val: any) => {
                                    if (val != null) handleThemeChange(val.value);
                                }}
                            >
                                <RadioCard.Label>Select theme</RadioCard.Label>
                        
                                <Grid templateColumns="repeat(auto-fit, minmax(200px, max-content))" gap="4" justifyContent="start">
                                    {userThemes.map((theme) => (
                                    <RadioCard.Item key={theme.id} value={String(theme.id)} asChild>
                                        <Box
                                        w="220px"
                                        p="3"
                                        borderRadius="lg"
                                        position="relative"
                                        overflow="hidden"
                                        as="label" 
                                        >
                                        <RadioCard.ItemHiddenInput />
                        
                                        <RadioCard.ItemControl position="absolute" top="0" right="0">
                                        <RadioCard.ItemIndicator />
                                        </RadioCard.ItemControl>
                        
                                        <RadioCard.ItemContent>
                                            <VStack gap="2" w="100%">
                                                {theme.imgurl ? (
                                                    <Image
                                                        src={API_CONFIG.BASE_URL + theme.imgurl}
                                                        w="100%"
                                                        maxHeight="130px"
                                                        fit="contain"
                                                        borderRadius="md"/>) : (
                                                    <Box w="100%" h="130px"/>
                                                )}
                                                <RadioCard.ItemText fontWeight="semibold" justifyContent={"center"}>
                                                {theme.title}
                                                </RadioCard.ItemText>
                                            </VStack>
                                        </RadioCard.ItemContent>
                                        </Box>
                                    </RadioCard.Item>
                                    ))}
                                </Grid>
                            </RadioCard.Root>
                        </Card.Body>
                    </Card.Root>
                </Tabs.Content>

                <Tabs.Content value="account" pl={0} py={6}>
                    <Card.Root borderRadius="2xl">
                        <Card.Header>
                            <Card.Title>Account Actions</Card.Title>
                            <Card.Description>Manage your account</Card.Description>
                        </Card.Header>
                        <Card.Body>
                            <Stack spaceY={4}>
                                <Text fontSize="sm" color="gray.600">
                                    Sign out of your account
                                </Text>
                                <Button 
                                    onClick={signout}
                                    colorPalette="red"
                                    variant="outline"
                                >
                                    Sign Out
                                </Button>
                            </Stack>
                        </Card.Body>
                    </Card.Root>
                </Tabs.Content>
            </Tabs.Root>
        </Box>
    );

    const RightNode = <></>;

    const headerNode = (
        <HeaderNode 
            middleTitle="Settings" 
            middleSubtitle="Manage your account preferences and security settings" 
        />
    );

    return (
        <>
        {headerHost && createPortal(headerNode, headerHost)}
        {middleHost && createPortal(MiddleNode, middleHost)}
        {rightHost && createPortal(RightNode, rightHost)}
        </>
    );
};

export default Settings;