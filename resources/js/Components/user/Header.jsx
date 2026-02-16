import React from "react";

import { Card, CardContent } from "@/components/ui/card";

const Header = ({ title, subtitle }) => {
    return (
        <div className="p-2 md:pt-24">
            <Card className="mx-auto w-full max-w-5xl border-none bg-gradient-to-b from-primary via-primary/10 to-primary p-0 shadow-none">
                <CardContent className="px-0 shadow-none">
                    <div className="flex min-h-[200px] items-center justify-center md:min-h-[300px]">
                        <div className="flex flex-col items-center gap-2">
                            <h1 className="font-stalemate text-6xl font-semibold text-foreground md:text-8xl">
                                {title}
                            </h1>
                            {subtitle && (
                                <span className="font-exo font-semibold">
                                    {subtitle}
                                </span>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Header;
