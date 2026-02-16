import { Link, usePage } from "@inertiajs/react";

import Banner from "./Banner";
import { Button } from "@/components/ui/button";
import { MenuLinks } from "@/data/menu-links";
import React from "react";
import { Separator } from "@/components/ui/separator";
import { SocialIconsList } from "@/data/social-icons-list";
import { SocialMediaLinks } from "@/data/social-media-links";

const Footer = () => {
    return (
        <div className="mt-10">
            <Banner />
            <footer className="flex min-h-[400px] items-center justify-center bg-background px-3 py-10 pb-24 md:pb-0">
                <div className="flex w-full flex-col items-center gap-5 md:gap-10">
                    <Link
                        href={route("welcome")}
                        className="text-3xl font-semibold"
                    >
                        Saitah<span className="text-red-500">.</span>
                    </Link>

                    <ul className="flex flex-col gap-5 text-lg sm:flex-row sm:items-center">
                        {MenuLinks.map(
                            ({ id, icon: Icon, title, link }, index) => (
                                <li key={index} className="">
                                    <Link href={route(link)}>
                                        <div className="flex items-center gap-2">
                                            <Icon className="h-4 w-4" />
                                            {title}
                                        </div>
                                    </Link>
                                </li>
                            )
                        )}
                    </ul>

                    <ul className="flex flex-wrap items-center justify-center gap-2">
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
                                            <Icon />
                                        </a>
                                    </Button>
                                </li>
                            );
                        })}
                    </ul>

                    <div className="mt-5 w-full border-t pt-5">
                        <div className="text-center">
                            &copy;{new Date().getFullYear()}. All rights
                            reserved
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Footer;
