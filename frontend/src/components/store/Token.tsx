const Token = ({ value }: { value?: number }) => {
    return (
        <div className="h-8 min-w-0 w-30 rounded-full outline-gray-300 outline-2 !px-2 bg-gray-50 flex justify-between items-center inset-shadow-slate-400 inset-shadow-sm shadow-md shadow-gray-300 select-none">
            <div className="h-4 aspect-square rounded-full outline-1 outline-gray-400 shadow-sm/50 select-none bg-slate-200 flex flex-col items-center justify-center">
                <h3 className="!text-xs text-gray-600">
                    T
                </h3>
            </div>
            <h1 className="text-right w-full">
                {value}
            </h1>
        </div>
    )
}

export default Token;