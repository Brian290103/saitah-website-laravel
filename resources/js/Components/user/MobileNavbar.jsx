import { Link, usePage } from "@inertiajs/react";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { LayoutDashboard } from "lucide-react";
import { MenuLinks } from "@/data/menu-links";
import { ModeToggle } from "@/components/mode-toggle";
import React from "react";

const MobileNavbar = () => {
    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 rounded-t-xl border-t bg-background shadow-sm md:hidden">
            <div className="flex h-20 items-center justify-between px-2">
                <Link
                    href={route("welcome")}
                    className="text-2xl font-semibold"
                >
                    {usePage().props.settings.logo_name}
                    <span className="text-primary">.</span>
                </Link>

                <div className="flex items-center gap-2">
                    <ModeToggle />{" "}
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="secondary" size={"icon"}>
                                <LayoutDashboard className="h-4 w-4" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="bottom" className="h-fit">
                            <SheetHeader>
                                <SheetTitle>
                                    {usePage().props.settings.logo_name}
                                </SheetTitle>
                                <SheetDescription>
                                    {usePage().props.settings.skills}{" "}
                                </SheetDescription>
                            </SheetHeader>
                            <ul className="grid grid-cols-3 items-center gap-3 pt-5">
                                {MenuLinks.map(
                                    (
                                        {
                                            id,
                                            icon: Icon,
                                            title,
                                            link,
                                            alt: altLinks,
                                        },
                                        index
                                    ) => {
                                        const active = altLinks.some((link) =>
                                            route().current(link)
                                        )
                                            ? true
                                            : false;
                                        return (
                                            <li
                                                key={index}
                                                className="flex items-center justify-center p-2"
                                            >
                                                <Link href={route(link)}>
                                                    <div className="flex flex-col items-center gap-2">
                                                        <span
                                                            className={`font-semibold ${
                                                                active &&
                                                                "text-primary"
                                                            }`}
                                                        >
                                                            {title}
                                                        </span>
                                                        <Button
                                                            size="icon"
                                                            variant={`${
                                                                active
                                                                    ? "default"
                                                                    : "outline"
                                                            }`}
                                                        >
                                                            <Icon className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </Link>
                                            </li>
                                        );
                                    }
                                )}
                            </ul>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </nav>
    );
};

export default MobileNavbar;
