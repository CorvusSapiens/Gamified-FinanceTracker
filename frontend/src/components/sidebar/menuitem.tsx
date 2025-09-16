import { on } from "events";
import { useNavigate, useLocation } from "react-router-dom";

interface MenuItemProps {
    text: string;
    icon: any;
    link?: string;
}

const MenuItem = ({ item, currentPath, onNavigate, testMode, ...props }: { item: MenuItemProps, currentPath?: string, onNavigate?: (link?:string)=>void, testMode?: boolean, props?: React.ReactNode}) => {
    const navigate = !testMode ? useNavigate() : () => {};
    const location = !testMode ? useLocation() : { pathname: currentPath || '' };

    const isActive = item.link ? location.pathname === item.link : false;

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
        <div onClick={()=>navigateTo(item.link)}
            className={`w-full h-12 select-none ${isActive ? 'bg-blue-100' : 'bg-white'} hover:bg-blue-200/80 hover:shadow-2xs active:bg-blue-200/90 active:inset-shadow-2xs rounded-lg transition-all duration-100`}>
                <div className="h-full w-full flex items-center gap-3 !px-3">
                    <item.icon className={`ml-2 h-7 w-7 ${isActive ? 'text-sky-700' : 'text-gray-600'}`}/>
                    <label className={`text-xl ${isActive ? 'text-sky-700' : 'text-gray-600'}`}>{item.text}</label>
                </div>
        </div>
    );
}

export default MenuItem;