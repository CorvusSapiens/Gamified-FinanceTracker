import { useNavigate } from "react-router-dom";

interface MenuItemProps {
    text: string;
    icon: any;
    link?: string;
}

const MenuItem = ({ item, testMode, ...props }: { item: MenuItemProps, testMode?: boolean, props?: React.ReactNode}) => {
    const navigate = !testMode ? useNavigate() : () => {};

    const navigateTo = (link?: string) => {
        link ? navigate(link) : null;
    }

    return (
        <div onClick={()=>navigateTo(item.link)}
            className='w-full h-12 select-none hover:bg-gray-200 hover:shadow-2xs active:bg-gray-400 active:inset-shadow-2xs rounded-lg flex items-center gap-3 p-3 transition-all duration-100'>
                <item.icon className='h-7 w-7'/>
                <label className="text-xl">{item.text}</label>
                
        </div>
    );
}

export default MenuItem;