import { link } from 'fs';
import { FaChartLine, FaListUl } from 'react-icons/fa6';
import { BiLineChart, BiListUl, BiSolidBookBookmark, BiSolidMedal, BiSolidPieChartAlt, BiCreditCard } from 'react-icons/bi';
import { BsGear } from 'react-icons/bs';
import type React from 'react';

import MenuItem from './menuitem';

const MainItems = [
    {
        title: 'Dashboard',
        icon: BiLineChart,
        link: '/'
    },
    {
        title: 'Insights',
        icon: BiListUl,
        link: '/insights'
    },
    {
        title: 'Accounts',
        icon: BiCreditCard,
        link: '/accounts'
    },
    {
        title: 'Ledgers',
        icon: BiSolidBookBookmark,
        link: '/ledgers'
    },
    {
        title: 'Budgets',
        icon: BiSolidPieChartAlt,
        link: '/budgets'
    },
    {
        title: 'Achievements',
        icon: BiSolidMedal,
        link: '/achievements'
    },
]

const MiscItems = [
    {
        title: 'Settings',
        icon: BsGear,
        link: '/settings'
    }
]

const SideBar = ({ className, testMode, ...props }: { className?: string, testMode?:boolean, props?: React.ReactNode }) => {
    return (
        <div className={`${className} h-full flex flex-col justify-between`}>
            <div id='top' className='w-full h-fit flex flex-col gap-2 p-2'>
                {
                    MainItems.map((item, index) => (
                        <MenuItem key={index} item={{ text: item.title, icon: item.icon, link: item.link }} testMode={testMode}/>
                    ))
                }
            </div>

            <div id='bottom' className='w-full h-fit flex flex-col gap-2 p-2'>
                <div id='cat' className='mb-4 rounded-2xl relative overflow-clip h-40 flex flex-col justify-center'>
                    <div className='absolute -z-10 h-full w-full bg-conic from-blue-200 via-indigo-300 to-blue-200 blur-2xl' />
                    <h1 className='text-center text-2xl font-bold'>Cat Placeholder</h1>
                </div>
                {
                    MiscItems.map((item, index) => (
                        <MenuItem key={index} item={{ text: item.title, icon: item.icon, link: item.link }} testMode={testMode}/>
                    ))
                }
            </div>
        </div>
    )
}

export default SideBar;