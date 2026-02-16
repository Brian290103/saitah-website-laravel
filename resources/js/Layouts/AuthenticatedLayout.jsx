import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Head, Link } from "@inertiajs/react";
import { useEffect, useState } from "react";

import Navbar from "@/Pages/Admin/Components/Navbar";
import Sidebar from "@/Pages/Admin/Components/Sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function Authenticated({ children, header }) {
    const [isCollapsed, setIsCollapsed] = useState(true)

    return (
        <TooltipProvider className="">
            <Head title={header} />

            {/* NAVBAR & SIDEBAR HERE */}
            <div className="flex ">
                <Sidebar
                    isCollapsed={isCollapsed}
                    setIsCollapsed={setIsCollapsed}
                />

                <div className="h-screen overflow-y-auto w-full flex flex-col">
                    <Navbar />
                    <div className="max-w-7xl mx-auto lg:ps-3 py-12 flex  lg:gap-5">
                        <div className="w-full  px-2 lg:px-8 py-5 flex flex-col gap-12">
                            <div className="">
                                <Breadcrumb>
                                    <BreadcrumbList>
                                        <BreadcrumbItem>
                                            <BreadcrumbLink asChild>
                                                <Link href={route("dashboard")}>
                                                    Home
                                                </Link>
                                            </BreadcrumbLink>
                                        </BreadcrumbItem>

                                        <BreadcrumbSeparator />

                                        <BreadcrumbItem>
                                            <BreadcrumbPage>
                                                {header}
                                            </BreadcrumbPage>
                                        </BreadcrumbItem>
                                    </BreadcrumbList>
                                </Breadcrumb>
                            </div>
                            {children}
                        </div>
                    </div>
                </div>
            </div>
            {/* NAVBAR & SIDEBAR HERE */}
        </TooltipProvider>
    );
}
