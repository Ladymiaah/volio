import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function FAQ() {
    const [activeIndex, setActiveIndex] = useState<number>(0); // first is active by default

    const faqs = [
        {
            q: "How can i buy or sell crypto currency in the app",
            a: `Simply tap "invest" or "exchange" button right on the home screen connect your card or\nor crypto wallet choose the currency you want to buy or sell and follow the clear step by step\ninstructions. It takes just a few moment to complete your transaction securely.`,
        },
        {
            q: "Is my crypto safe in this app",
            a: `Your crypto security is our top priority. We employ advanced security measures including\nencryption two factor authentication cold storage and regular security audits to ensure\nthat your assets are protected at all times. You can trade with confidence knowing that`,
        },
        {
            q: "What crypto currencies are supported",
            a: `We support a wide range of popular cryptocurrencies including Bitcoin Ethereum\nLitecoin Ripple and many more. Our platform is constantly updated to include new\nand emerging cryptocurrencies to give you the best trading options.`,
        },
        {
            q: "Are there any fee for transactions?",
            a: `We offer competitive fee structure with low transaction fees for buying selling\nand transferring crypto. There are no hidden charges and we provide transparent\ninformation about all fees before you complete any transaction.`,
        },
        {
            q: "Can i send or recieve crypto to/from other wallets?",
            a: `Yes, you can easily send and receive crypto to and from other wallets using our app.\nSimply enter the recipient's wallet address or scan their QR code to initiate a\ntransaction. Our app provides a seamless and secure way to manage your crypto transfers.`,
        },
    ];

    const toggleFAQ = (index: number) => setActiveIndex((prev) => (prev === index ? -1 : index));

    return (
    <section>
        
            <h1 className="text-center pt-10 sm:pt-25 text-3xl sm:text-5xl">
                Got Questions & <br/> We've got answers!
            </h1>
         <div className=" pt-5 sm:pt-10 text-left ">
        
                    {faqs.map((item, index) => {
                        const isOpen = activeIndex === index;
                        const cardBase = "w-full sm:w-full md:w-[40rem] lg:w-[50rem] mx-auto mt-5 rounded-xl p-4 transition-all duration-200";
                        const openClasses = "bg-[#f3f9fe] border border-[#c9dce8]"; 
                        const closedClasses = "bg-[#f8f8f8] border border-[#f9f9f9]"; 
                        return (
                            <div
                                key={index}
                                className={`${cardBase} ${isOpen ? openClasses : closedClasses}`}
                                aria-expanded={isOpen}
                            >
                                <button
                                    onClick={() => toggleFAQ(index)}
                                    className="w-full text-left flex justify-between items-center gap-6"
                                    aria-controls={`faq-body-${index}`}
                                    aria-expanded={isOpen}
                                >
                                    <h3 className="text-sm sm:text-xl font-semibold">{item.q}</h3>
                                    {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                                </button>
                                <div
                                    id={`faq-body-${index}`}
                                    className={`text-sm text-[#c7ced7] mt-4 ${isOpen ? "block" : "hidden"}`}
                                >
                                    {item.a.split("\n").map((line, i, arr) => (
                                        <span key={i}>
                                            {line}
                                            {i < arr.length - 1 && <br className="hidden sm:block" />}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
        </div>

        <Image src="/img2.png" alt="info img" width={1200} height={200} className="mx-auto pt-10 sm:pt-20"/>
    </section>
    );
}