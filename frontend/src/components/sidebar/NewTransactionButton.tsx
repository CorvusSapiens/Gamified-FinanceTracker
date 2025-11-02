import { FormProvider, useForm } from 'react-hook-form';
import Cat from '../../assets/sidebar/cat.svg'
import Pencil from '../../assets/sidebar/pencil.svg'
import Add from '../../assets/theme/chikawa/add.png'
import CreateTransactionDialog from '@/pages/modal/CreateTransaction/CreateTransactionDialog';
import { Button, Dialog, Portal } from '@chakra-ui/react';
import { useContext, useState, useEffect } from 'react';
import { ThemesContext } from '../pageLayout';
import { API_CONFIG } from '@/config/api';
import { userAPI } from '@/service/api';


interface FloatingButtonProps {
    classNameAll?: string;
    classNameCat?: string;
    classNamePen?: string;
}

const NewTransactionButton = ({
    classNameAll = "mb-4 justify-center items-center flex",
    classNameCat = "bottom-[12vh] left-11/17 -translate-x-11/17",
    classNamePen = "bottom-[10vh] left-10/17 -translate-x-10/17"
}: FloatingButtonProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const { theme, hasTheme, themed } = useContext(ThemesContext)!;
    const creataIcon = theme?.createIcon;
    const [selectedLogButtonThemeUrl, setSelectedLogButtonThemeUrl] = useState<string | null>(null);
    
    // Load selected log button theme
    useEffect(() => {
        const loadLogButtonTheme = async () => {
            try {
                const savedThemeId = localStorage.getItem('selectedLogButtonThemeId');
                if (savedThemeId) {
                    const storeData = await userAPI.getAllGoods();
                    const purchasedGoods = storeData.storeGoods.filter((good: any) => good.purchased);
                    const selectedTheme = purchasedGoods.find((good: any) => good.id === Number(savedThemeId));
                    if (selectedTheme && selectedTheme.imgurl) {
                        setSelectedLogButtonThemeUrl(API_CONFIG.BASE_URL + selectedTheme.imgurl);
                    } else {
                        // If theme not found or no saved theme, use null (will show default cat)
                        setSelectedLogButtonThemeUrl(null);
                    }
                } else {
                    // No saved theme means default (cat.svg)
                    setSelectedLogButtonThemeUrl(null);
                }
            } catch (error) {
                console.error('Failed to load log button theme:', error);
                setSelectedLogButtonThemeUrl(null);
            }
        };
        
        loadLogButtonTheme();
        
        // Listen for theme changes
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === 'selectedLogButtonThemeId') {
                loadLogButtonTheme();
            }
        };
        window.addEventListener('storage', handleStorageChange);
        
        // Also listen for local changes (same window)
        const handleCustomStorageChange = () => {
            loadLogButtonTheme();
        };
        window.addEventListener('logButtonThemeChanged', handleCustomStorageChange as EventListener);
        
        return () => {
            window.removeEventListener('storage', handleStorageChange);
            window.removeEventListener('logButtonThemeChanged', handleCustomStorageChange as EventListener);
        };
    }, []);

    return (
        <>
            <CreateTransactionDialog isOpen={isOpen} setIsOpen={setIsOpen}/>
            <div id='cat' className={`cursor-pointer ${classNameAll ?? ""}`} onClick={() => setIsOpen(true)}>
                {hasTheme ? (
                    <img className={`z-51 w-[80%]`} src={Add} alt="Add transaction" />
                ) : (
                    // Always show pencil, only replace cat
                    <>
                        {selectedLogButtonThemeUrl ? (
                            // Use purchased log button theme (replaces cat only)
                            <img 
                                className={`absolute z-51 w-[102px] h-[80px] ${classNameCat ?? ""}`} 
                                src={selectedLogButtonThemeUrl} 
                                alt="Transaction button" 
                            />
                        ) : (
                            // Default cat
                            <img className={`absolute z-51 w-[102px] h-[80px] ${classNameCat ?? ""}`} src={Cat} alt="Transaction button" />
                        )}
                        {/* Pencil always shown */}
                        <img className={`absolute z-50 w-[170px] h-[35.5px] ${classNamePen ?? ""}`} src={Pencil} alt="Transaction button pencil" />
                    </>
                )}
            </div>
        </>
    );
}

export default NewTransactionButton;