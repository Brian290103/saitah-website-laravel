import Footer from "@/Components/user/Footer";
import { Head } from "@inertiajs/react";
import MetaComponent from "@/Components/user/MetaComponent";
import MobileNavbar from "@/Components/user/MobileNavbar";
import { ModeToggle } from "@/components/mode-toggle";
import Navbar from "@/Components/user/Navbar";
import React from "react";
import { TooltipProvider } from "@/components/ui/tooltip";

const FrontEndLayout = ({ head, children }) => {
    return (
        <TooltipProvider>
            <div className="overflow-x-hidden bg-background text-foreground">
                <MetaComponent title={head} />
                <Navbar />
                <MobileNavbar />

                {children}

                <div className="right-0 top-0 z-10 m-2 hidden">
                    <ModeToggle />
                </div>
                <Footer />
            </div>
        </TooltipProvider>
    );
};

export default FrontEndLayout;
