import { Check } from "lucide-react";
import Image from "next/image";
import { useCallback, useState } from "react";
import FAQ from "./faq";

export default function Features() {
    const [activePlan, setActivePlan] = useState<number>(1); // default to second plan (index 1)

    const plans = [
        {
            title: "Free Plan",
            description: "For daily spending transfers and crypto\nTracking",
            price: "$0",
            per: "/month",
            bullets: [
                "Secure storage & transfers",
                "Real time balance in EUR & crypto",
                "Market tracking",
                "Basic AI support",
            ],
        },
        {
            title: "Pro + AI",
            description: "For active investors who need advanced\ntools and insight",
            price: "$23",
            per: "/month",
            bullets: [
                "Everything in Free",
                "Smart AI assistant",
                "Personalised tips based on your activity",
                "Multi-currency wallet support",
            ],
        },
        {
            title: "Business Plan",
            description: "For teams, advisors and cryptor-focused\nbusinesses",
            price: "$36",
            per: "/month",
            bullets: [
                "Everything in Pro + AI",
                "Multi-users access and roles",
                "Shared wallets",
                "Exportable reports",
            ],
        },
    ];

    const onCardKeyDown = useCallback((e: React.KeyboardEvent, idx: number) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setActivePlan(idx);
        }
    }, []);

    return (
        <section>
             <div className="flex justify-center pt-5 sm:pt-10">
                <button className="bg-[#e7f0ff] flex items-center justify-center gap-1 rounded-full py-1 px-2">
                    <Image src="/icon2.png" alt="button img" width={20} height={20}/>
                    <p className="text-sm font-semibold">Pricing</p>
                </button>
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold pt-5">Flexible Plans for Every Need</h1>
            <p className="text-[#83888f] font-semibold text-sm pt-3 ">Whether you are a solo creator or managing a team, TrendTide offers <br className="hidden sm:block"/>
            pricing option taileored o your needs</p>

            <div className="flex flex-col lg:flex-row justify-between gap-8 mt-8 ">
                {plans.map((plan, idx) => {
                    const isActive = idx === activePlan;

                    const cardBase =
                        "rounded-xl shadow-sm w-full text-left cursor-pointer transition-transform duration-150 focus:outline-none ";
                    const activeCard =
                        "bg-[#e4efff] scale-[1.01] ring-1 ring-[#cfe6ff]";
                    const inactiveCard = "bg-[#f9f9f9]";

                    return (
                        <article
                            key={plan.title}
                            role="button"
                            tabIndex={0}
                            onClick={() => setActivePlan(idx)}
                            onKeyDown={(e) => onCardKeyDown(e, idx)}
                            className={`${cardBase} ${isActive ? activeCard : inactiveCard}`}
                        >
                            <div className={`p-8 ${idx === 0 ? "shadow-lg" : ""}`}>
                                <h1 className="text-2xl font-semibold">{plan.title}</h1>
                                <p className="text-[#83888f] text-sm mt-2 whitespace-pre-line">
                                    {plan.description}
                                </p>
                                <p className="text-[#161520] text-4xl font-semibold mt-7">
                                    {plan.price}
                                    <span className="text-base">{plan.per}</span>
                                </p>
                            </div>
                            <div className="p-8">
                                {plan.bullets.map((b) => (
                                    <div key={b} className="flex items-center gap-2 mt-3">
                                        <button className="bg-[#171927] rounded-full p-1 items-center" aria-hidden>
                                            <Check size={14} className="text-[#e2e2e4] " />
                                        </button>
                                        <p className="text-sm text-[#83888f]">{b}</p>
                                    </div>
                                ))}

                                <button
                                    className={`mt-6 shadow-lg rounded-full py-2 px-6 w-full font-semibold transition-colors duration-150 ${
                                        isActive ? "bg-[#fffffd]" : "border border-[#f1f1f1]"
                                    }`}
                                >
                                    Get started
                                </button>
                            </div>
                        </article>
                    );
                })}
            </div>
            <FAQ />
        </section>
    );
}