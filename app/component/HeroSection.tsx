"use client"

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Features from "./Features";

export default function HeroSection() {
    return (
        <section className="" >
            {/* first section */}
        <div className="bg-gradient-to-r from-[#f1f4ff] via-[#f1f5ff] to-[#ddedfe]   flex flex-col  lg:flex-row sm:items-center  px-6 sm:px-12 lg:px-20 pt-5 gap-6 sm:gap-12 lg:gap-20 ">
            {/* left section */}
            <div>
                <button className="bg-[#f8fbfe] flex items-center gap-1 rounded-full py-1 px-2">
                    <Image src="/icon.png" alt="button img" width={20} height={20}/>
                    <p className="text-sm font-semibold">Crypto banking</p>
                </button>
                <h1 className="text-4xl sm:text-5xl pt-5 font-bold text-[#0f1622] "> 
                    Manage your <br/> money freely with <br/> a digital card
                </h1>
                <p className="text-[#b0b5c1] text-sm pt-3 pb-6 ">Send, recieve and store crypto and fiat in one single app — with <br className="hidden sm:block"/>
                instant transfer, secure storage and a smooth interface. </p>

                <button className="bg-[#0f1113] border border-[#b7b8c0] flex items-center text-[#a3a7aa] text-sm  rounded-full py-3 px-6 ">
                    Start your free trial
                    <ArrowRight size={16} className="inline-block ml-2 text-[#a3a7aa]"/>
                </button>
            </div>

            {/* right section */}
            <Image src="/hero-img.png" alt="hero img" width={500} height={100} className="mx-auto"/>
            </div>

            {/* second section */}
            <div className="py-10 sm:py-20 px-6 sm:px-12 lg:px-20 text-center">
    
                  <div className="flex justify-center">
    <button className="bg-[#e7f0ff] flex items-center justify-center gap-1 rounded-full py-1 px-2">
        <Image src="/icon1.png" alt="button img" width={20} height={20}/>
        <p className="text-xs font-semibold">About</p>
    </button>
</div>
<h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl pt-5 font-bold text-[#0f1622] ">
    Send, recieve and store crypto and fiat in <br className="hidden sm:block"/> one simple app — with 
    instant transfer & <br className="hidden sm:block"/> an intuitive  interface.
</h1>
<h1 className="pt-10 pb-5 sm:pt-25 text-2xl sm:text-4xl font-bold">Key Advantages</h1>
<Image src="/img1.png" alt="button img" width={1200} height={200} className="mx-auto"/>

<Features />
                </div>
        </section>
    );
}