import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    File,
    Home,
    LineChart,
    ListFilter,
    Lock,
    MoreHorizontal,
    Package,
    Package2,
    PanelLeft,
    PlusCircle,
    Search,
    Settings,
    Shield,
    ShoppingCart,
    Users2,
} from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "@inertiajs/react";
import React from "react";
import { Separator } from "@/components/ui/separator";
import { SidebarLinks } from "../Data/sidebar-links";
import { getAppName } from "@/lib/utils";

const Sidebar = () => {
    return (
        <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex">
            <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
                <Link
                    href="#"
                    className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base"
                >
                    <Shield className="h-4 w-4 transition-all group-hover:scale-110" />
                    <span className="sr-only">{getAppName()}</span>
                </Link>

                {SidebarLinks.map((item, index) => (
                    <>
                        {item.id !== 0 ? (
                            <Tooltip key={index}>
                                <TooltipTrigger asChild>
                                    <Link
                                        href={route(item.link)}
                                        className={`${
                                            item.altLinks.some((link) =>
                                                route().current(link)
                                            )
                                                ? "text-foreground"
                                                : "text-muted-foreground"
                                        } flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:text-foreground md:h-8 md:w-8`}
                                    >
                                        <Button
                                            variant={
                                                item.altLinks.some((link) =>
                                                    route().current(link)
                                                )
                                                    ? "default"
                                                    : "ghost"
                                            }
                                            size="sm"
                                        >
                                            <item.icon className="h-4 w-4" />
                                            <span className="sr-only">
                                                {item.title}
                                            </span>
                                        </Button>
                                    </Link>
                                </TooltipTrigger>
                                <TooltipContent side="right">
                                    {item.title}
                                </TooltipContent>
                            </Tooltip>
                        ) : (
                            <div key={index} className="w-full">
                                <Separator />
                            </div>
                        )}
                    </>
                ))}
            </nav>
            <nav className="mt-auto flex flex-col items-center gap-4 px-2 sm:py-5">
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Link
                            href={route("admin.settings")}
                            className={`${
                                route().current("admin.settings")
                                    ? "text-foreground"
                                    : "text-muted-foreground"
                            } flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:text-foreground md:h-8 md:w-8`}
                        >
                            <Button
                                variant={
                                    route().current("admin.settings")
                                        ? "default"
                                        : "ghost"
                                }
                                size="sm"
                            >
                                <Settings className="h-4 w-4" />
                                <span className="sr-only">Settings</span>
                            </Button>
                        </Link>
                    </TooltipTrigger>
                    <TooltipContent side="right">Settings</TooltipContent>
                </Tooltip>
            </nav>
        </aside>
    );
};

export default Sidebar;
