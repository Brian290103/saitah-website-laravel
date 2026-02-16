import { Card, CardContent } from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DialogDescription } from "@radix-ui/react-dialog";
import React from "react";
import TipTapView from "@/components/tiptap/tiptap-view";
import { iconList } from "@/data/icons-list";
import { iconsList } from "@tabler/icons-react";
import { usePage } from "@inertiajs/react";

const Services = () => {
    return (
        <div className="mx-auto max-w-7xl p-2">
            <div className="">
                <div className="flex w-full items-center justify-center py-10">
                    <h2 className="font-stalemate text-6xl font-semibold text-primary">
                        Services
                    </h2>
                </div>

                <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {usePage().props.services.map(
                        ({ title, id, description, icon, subtitle }, index) => {
                            const Icon = iconList.find(
                                (ic) => ic.name === icon
                            ).icon;

                            return (
                                <li
                                    key={index}
                                    className="flex items-center justify-center"
                                >
                                    <div className="max-w-[500px]">
                                        <Card>
                                            <CardContent className="py-4">
                                                <div className="flex flex-col gap-3">
                                                    <div className="">
                                                        <Button variant="default">
                                                            <Icon className="h-5 w-5" />
                                                        </Button>
                                                    </div>

                                                    <h2 className="text-2xl">
                                                        {title}
                                                    </h2>
                                                    <p className="">
                                                        {subtitle}
                                                    </p>
                                                    <div className="flex items-center justify-end">
                                                        <Dialog>
                                                            <DialogTrigger
                                                                asChild
                                                            >
                                                                <Button variant="link">
                                                                    Read More
                                                                    <ArrowRight className="ms-2 h-4 w-4" />
                                                                </Button>
                                                            </DialogTrigger>
                                                            <DialogContent className="text-foreground">
                                                                <DialogHeader>
                                                                    <DialogTitle>
                                                                        {title}
                                                                    </DialogTitle>
                                                                </DialogHeader>
                                                                <div className="">
                                                                    <TipTapView
                                                                        content={
                                                                            description
                                                                        }
                                                                    />
                                                                </div>
                                                            </DialogContent>
                                                        </Dialog>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </div>
                                </li>
                            );
                        }
                    )}
                </ul>
            </div>
        </div>
    );
};

export default Services;
