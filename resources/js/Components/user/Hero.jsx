import { Head, Link, usePage } from "@inertiajs/react";

import AboutComponent from "@/Components/user/AboutComponent";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import DownloadCV from "./DownloadCV";
import FrontEndLayout from "@/Layouts/FrontEndLayout";
import { Separator } from "@/components/ui/separator";
import { SocialMediaLinks } from "@/data/social-media-links";
import { TechStack } from "@/data/tech-stack";
import { SocialIconsList } from "@/data/social-icons-list";

const Hero = () => {
    return (
        <header className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center p-2">
            <div className="flex w-full flex-col md:flex-row md:pt-20 lg:grid lg:grid-cols-3">
                {/* GRID 1 */}
                <div className="order-2 flex flex-col items-center justify-center gap-5 md:order-1 md:items-start lg:col-span-2 lg:pe-10">
                    <div className="flex items-center gap-2">
                        <h1 className="text-4xl font-semibold md:text-5xl lg:text-6xl">
                            {usePage().props.settings.username}
                        </h1>
                        <img
                            src={"/waving-hand.png"}
                            alt=""
                            className="w-12 md:w-14 lg:w-16"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="hidden h-1 w-20 rounded-full bg-muted md:flex lg:w-28"></div>
                        <h2 className="text-lg md:text-xl lg:text-2xl">
                            {usePage().props.settings.skills}
                        </h2>
                    </div>
                    <DownloadCV />
                    <p className="text-center text-base text-muted-foreground md:text-start md:text-lg">
                        {usePage().props.settings.about_short}
                    </p>

                    <ul className="flex items-center gap-3">
                        {usePage().props.social.map(({ icon, url }, index) => {
                            const Icon = SocialIconsList.find(
                                (ic) => ic.name === icon
                            ).icon;
                            return (
                                <li key={index} className="">
                                    <Button asChild size={"icon"}>
                                        <a
                                            href={url}
                                            target="_blank"
                                            className=""
                                        >
                                            <Icon className="" />
                                        </a>
                                    </Button>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* GRID 2 */}
                <div className="order-1 flex items-center justify-center p-5 md:order-2">
                    <img
                        src={usePage().props.settings.media.url}
                        alt={usePage().props.settings.media.alt}
                        className="w-full min-w-[350px] max-w-[400px] rounded-t-full"
                    />
                </div>
            </div>

            {/* TECHSTACK */}
            <div className="pt-10">
                <div className="flex flex-col items-center gap-5 lg:flex-row">
                    <h2 className="whitespace-nowrap text-lg text-muted-foreground">
                        Tech Stack
                    </h2>

                    <Separator
                        orientation="vertical"
                        className="hidden h-8 lg:flex"
                    />

                    <ul className="flex flex-wrap items-center gap-5 ps-10">
                        {TechStack.map((item, index) => (
                            <li key={index} className="">
                                <img
                                    src={item}
                                    alt=""
                                    className="w-10 sm:w-12"
                                />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </header>
    );
};

export default Hero;
