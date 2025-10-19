import { on } from "events";
import { useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ThemesContext } from "../pageLayout";
import Home from "../../assets/theme/chikawa/dashboard.png"
import Insights from "../../assets/theme/chikawa/insights.png"
import Accounts from "../../assets/theme/chikawa/accounts.png"
import Ledgers from "../../assets/theme/chikawa/ledger.png"
import Budget from "../../assets/theme/chikawa/budgets.png"
import Achieve from "../../assets/theme/chikawa/achieve.png"

interface MenuItemProps {
    text: string;
    icon: any;
    link?: string;
}

const MenuItem = ({ item, idx, currentPath, onNavigate, testMode, ...props }: { item: MenuItemProps, idx?: number, currentPath?: string, onNavigate?: (link?:string)=>void, testMode?: boolean, props?: React.ReactNode}) => {
    const navigate = !testMode ? useNavigate() : () => {};
    const location = !testMode ? useLocation() : { pathname: currentPath || '' };

    const isActive = item.link ? location.pathname === item.link : false;

    //Themes
    const { theme, hasTheme, themed } = useContext(ThemesContext)!;
    const itemIcons = theme?.itemIcons;
    const testThemeIcons = [Home, Insights, Accounts, Ledgers, Budget, Achieve];

    const navigateTo = (link?: string) => {
        if(link){
            if(testMode && onNavigate){
                onNavigate(link);
            } else if (!testMode) {
                navigate(link);
            }
        }
    }

    return (
        <div 
            onClick={()=>navigateTo(item.link)}
            className={
                `h-full w-full select-none rounded-lg transition-all duration-150
                ${isActive ? 'bg-blue-100' : 'bg-transparent'}
                hover:bg-blue-200/80 hover:shadow-2xs active:bg-blue-200/90 active:inset-shadow-2xs
                relative pr-16`
            }
        >
                <div className="h-full w-full flex items-center gap-3 !px-3">
                    <item.icon className={`ml-2 w-7 h-7 ${isActive ? 'text-sky-700' : 'text-gray-600'}`}/>
                    <span className={`text-xl ${isActive ? 'text-sky-700' : 'text-gray-600'} relative`}>
                        {item.text}

                        {hasTheme && (
                            <img
                            src={testThemeIcons[idx]}
                            className={`
                                pointer-events-none select-none absolute top-1/2 -translate-y-1/2 w-13 h-13
                                transition-transform transition-opacity duration-200 ease-out will-change-transform
                                ${isActive ? 'opacity-0 scale-80' : 'opacity-100 scale-100'}
                            `}
                            style={{ left: 'calc(100% + 5px)' }}
                            />
                        )}
                    </span>

                    {hasTheme && (
                    <img
                        src={testThemeIcons[idx]}
                        className={`
                        pointer-events-none select-none absolute right-0 top-1/2 -translate-y-1/2
                        w-23 h-23 drop-shadow-[0_0_20px_rgba(180,225,50,.6)]
                        transition-transform transition-opacity duration-200 ease-out will-change-transform
                        ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-60'}
                        `}
                    />
                    )}
                </div>
        </div>
    );
}

export default MenuItem;