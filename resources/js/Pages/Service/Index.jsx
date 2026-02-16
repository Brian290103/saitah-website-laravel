import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Check,
    CirclePlus,
    Copy,
    Folder,
    ImagePlus,
    Pen,
    ScanEye,
} from "lucide-react";
import { Head, Link, usePage } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";

import BackendLayout from "../Admin/Components/BackendLayout";
import { Button } from "@/components/ui/button";
import { Columns } from "./table/Columns";
import DataTable from "./table/DataTable";
import ServiceForm from "./components/ServiceForm";

export default function Index({ resume, title = "Services" }) {
    const [open, setOpen] = useState(false);
    return (
        <BackendLayout title={title}>
            <div className="flex flex-wrap items-center justify-between gap-5 py-3">
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    {title}
                </h2>

                <ul className="flex flex-wrap items-center gap-2">
                    <li className="">
                        <Sheet open={open} onOpenChange={setOpen}>
                            <SheetTrigger asChild>
                                <Button variant="default">
                                    <CirclePlus className="me-2 h-4 w-4" />
                                    <span className="">Create</span>
                                </Button>
                            </SheetTrigger>
                            <SheetContent className="max-h-screen w-full max-w-2xl overflow-y-auto">
                                <SheetHeader>
                                    <SheetTitle>Add to Resume</SheetTitle>
                                    <SheetDescription>
                                        Update your progress
                                    </SheetDescription>
                                </SheetHeader>

                                <div className="flex flex-col gap-3">
                                    <ServiceForm setOpen={setOpen} />
                                </div>
                            </SheetContent>
                        </Sheet>
                    </li>
                </ul>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                <article className="col-span-2">
                    <DataTable columns={Columns} data={resume} />
                </article>

                <article className="hidden lg:block">
                    <Card>
                        <CardContent>
                            <CardHeader>
                                <CardTitle>Create Service</CardTitle>
                            </CardHeader>
                            <ServiceForm />
                        </CardContent>
                    </Card>
                </article>
            </div>
        </BackendLayout>
    );
}
