import React, { useEffect, useState } from "react";

import { ColorToggle } from "@/components/color-toggle";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { MenuLinks } from "@/data/menu-links";
import { Link, usePage } from "@inertiajs/react";

const Navbar = () => {
    const [scrolling, setScrolling] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 4) {
                setScrolling(true);
            } else {
                setScrolling(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`bg-background z-50 ${
                scrolling && "shadow-sm"
            } hidden md:block fixed top-0 left-0 right-0`}
        >
            <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-5 p-2 text-lg">
                <Link
                    href={route("welcome")}
                    className="text-3xl font-semibold"
                >
                    {usePage().props.settings.logo_name}
                    <span className="text-primary">.</span>
                </Link>

                <ul
                    className={`flex items-center gap-8 rounded-full px-20 py-5 ${
                        scrolling ? "shadow-none" : "shadow-md border-t"
                    }`}
                >
                    {MenuLinks.map(
                        ({ id, icon, title, link, alt: altLinks }, index) => {
                            const active = altLinks.some((link) =>
                                route().current(link)
                            )
                                ? true
                                : false;
                            return (
                                <li key={index} className="">
                                    <Link
                                        href={route(link)}
                                        className={`${
                                            active ? "text-primary" : ""
                                        } duration-300 hover:text-primary`}
                                    >
                                        {title}
                                    </Link>
                                </li>
                            );
                        }
                    )}
                </ul>

                <div className="">
                    {/* <ColorToggle /> */}
                    <ModeToggle />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
