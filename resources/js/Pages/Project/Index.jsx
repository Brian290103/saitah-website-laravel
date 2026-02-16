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

import ProjectCategoryForm from "./components/ProjectCategoryForm";
import ProjectCategorySheet from "./components/ProjectCategorySheet";
import ProjectForm from "./components/ProjectForm";
import { Columns } from "./table/Columns";
import DataTable from "./table/DataTable";
import SimpleTable from "./table/SimpleTable";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import {
    Table,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { dateFormatter } from "@/lib/utils";
import { Head, Link, usePage } from "@inertiajs/react";
import BackendLayout from "../Admin/Components/BackendLayout";

export default function Index({ allCategories, projects, title = "Projects" }) {
    const [open, setOpen] = useState(false);
    console.log(projects);
    return (
        <BackendLayout title={title}>
            <div className="flex flex-wrap items-center justify-between gap-5 py-3">
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    {title}
                </h2>

                <ul className="flex flex-wrap items-center gap-2">
                    <li className="">
                        <ProjectCategorySheet />
                    </li>
                    <li className="">
                        <Sheet open={open} onOpenChange={setOpen}>
                            <SheetTrigger asChild>
                                <Button variant="default">
                                    <CirclePlus className="me-2 h-4 w-4" />
                                    <span className="">Create Project</span>
                                </Button>
                            </SheetTrigger>
                            <SheetContent className="max-h-screen w-full overflow-y-auto sm:max-w-4xl">
                                <SheetHeader>
                                    <SheetTitle>Add to Project</SheetTitle>
                                    <SheetDescription>
                                        Update your progress
                                    </SheetDescription>
                                </SheetHeader>

                                <div className="flex flex-col gap-3">
                                    <ProjectForm setOpen={setOpen} />
                                </div>
                            </SheetContent>
                        </Sheet>
                    </li>
                </ul>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <article className="flex flex-col gap-3">
                    <Accordion
                        type="single"
                        collapsible
                        defaultValue="item-2"
                        defaultChecked
                    >
                        <AccordionItem value="item-1">
                            <AccordionTrigger>
                                Project Categories
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="flex flex-col gap-3">
                                    <SimpleTable />

                                    <Separator />
                                    <Separator />
                                    <Separator />
                                    <Separator />
                                    <Separator />
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2">
                            <AccordionTrigger>My Projects</AccordionTrigger>
                            <AccordionContent>
                                <>
                                    <DataTable
                                        columns={Columns}
                                        data={projects}
                                    />
                                </>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </article>

                <article className="hidden w-full flex-col gap-3 lg:flex">
                    <Card>
                        <CardContent>
                            <CardHeader>
                                <CardTitle>Create Category</CardTitle>
                            </CardHeader>
                            <ProjectCategoryForm />
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent>
                            <CardHeader>
                                <CardTitle>Create Project</CardTitle>
                            </CardHeader>
                            <ProjectForm />
                        </CardContent>
                    </Card>
                </article>
            </div>
        </BackendLayout>
    );
}
