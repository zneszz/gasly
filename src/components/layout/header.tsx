'use client'

import { useEffect, useState } from "react";

type HeaderTitle = {
    line1: string;
    line2: string;
};

type Props = {
    title: HeaderTitle;
    img?: string;
    companyImg?: string;
};

export function Header({
                                  title,
                                  img,
                                  companyImg
                              }: Props) {
    const defaultLogo = "public/images/logo.png";
    const defaultCompanyLogo = "/assets/tecnosulfur-logo.png";

    const [showLogo, setShowLogo] = useState(true);

    useEffect(() => {
        const mediaQuery = window.matchMedia("(max-width: 600px)");
        const handleChange = () => setShowLogo(!mediaQuery.matches);

        handleChange();
        mediaQuery.addEventListener("change", handleChange);

        return () => {
            mediaQuery.removeEventListener("change", handleChange);
        };
    }, []);

    return (
        <div className="p-[10px_8px_8px_16px] bg-[#0F182A] border-b-2 border-[#324256] rounded-b-lg">
            <div className="flex flex-row items-center justify-between">
                <div className="flex items-center">
                    <div className="flex justify-center items-center bg-[#E87824] w-11 h-11 rounded">
                        <span className="material-symbols-outlined text-white text-3xl">speed</span>
                    </div>
                    <div className="flex flex-col justify-between ml-6">
                        <h1 className="text-white font-bold text-[32px] mt-2 mb-2">
                            {title.line1}
                        </h1>
                        <h3 className="text-[#E87824] font-bold text-[16px]">
                            {title.line2}
                        </h3>
                    </div>
                </div>
                {showLogo && (
                    <div className="flex max-w-1/2 w-[clamp(100px,15vw,215px)]">
                        <img
                            src={img ?? defaultLogo}
                            alt="Logo"
                            className="max-w-full max-h-[75px] object-contain object-right"
                        />
                        <img
                            src={companyImg ?? defaultCompanyLogo}
                            alt="Company Logo"
                            className="max-w-full max-h-[75px] object-contain object-right"
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
