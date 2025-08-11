type BoxProps = {
    icon: string;
    title: string;
    subtitle: string;
};

export function Box({ icon, title, subtitle }: BoxProps) {
    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center">
                <div className="flex justify-center items-center text-[#E87824] bg-[#4B2000] w-11 h-11 rounded">
                    <span className="material-symbols-outlined text-[#E87824]">{icon}</span>
                </div>
                <div className="ml-4">
                    <h1 className="text-white font-bold text-xl mt-2 mb-2">{title}</h1>
                    <h3 className="text-white opacity-50 font-normal text-xs">{subtitle}</h3>
                </div>
            </div>
        </div>
    );
}
