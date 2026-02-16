import React, { useEffect, useState } from "react";
import {
    Check,
    CirclePlus,
    Copy,
    Folder,
    ImagePlus,
    Pen,
    ScanEye,
} from "lucide-react";

import SocialForm from "./components/SocialForm";
import { Columns } from "./table/Columns";
import DataTable from "./table/DataTable";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { Head, Link, usePage } from "@inertiajs/react";
import BackendLayout from "../Admin/Components/BackendLayout";

export default function Index({ social, title = "Social Media" }) {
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
                                    <SheetTitle>Add to Social</SheetTitle>
                                    <SheetDescription>
                                        Update your progress
                                    </SheetDescription>
                                </SheetHeader>

                                <div className="flex flex-col gap-3">
                                    <SocialForm setOpen={setOpen} />
                                </div>
                            </SheetContent>
                        </Sheet>
                    </li>
                </ul>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                <article className="col-span-2">
                    <DataTable columns={Columns} data={social} />
                </article>

                <article className="hidden lg:block">
                    <Card>
                        <CardContent>
                            <CardHeader>
                                <CardTitle>Create Link</CardTitle>
                            </CardHeader>
                            <SocialForm />
                        </CardContent>
                    </Card>
                </article>
            </div>
        </BackendLayout>
    );
}
