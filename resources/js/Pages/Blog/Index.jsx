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

import BlogCategoryForm from "./components/BlogCategoryForm";
import BlogCategorySheet from "./components/BlogCategorySheet";
import BlogForm from "./components/BlogForm";
import { Columns } from "./table/Columns";
import DataTable from "./table/DataTable";
import SimpleTable from "./table/SimpleTable";
import { Editor } from "@/components/editor/Editor";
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
import BackendLayout from "../Admin/Components/BackendLayout";

export default function Index({ allCategories, blogs, title = "Blogs" }) {
    const [open, setOpen] = useState(false);
    console.log(blogs);
    return (
        <BackendLayout title={title}>
            <div className="flex flex-wrap items-center justify-between gap-5 py-3">
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    {title}
                </h2>

                <ul className="flex flex-wrap items-center gap-2">
                    <li className="">
                        <BlogCategorySheet />
                    </li>
                    <li className="">
                        <Sheet open={open} onOpenChange={setOpen}>
                            <SheetTrigger asChild>
                                <Button variant="default">
                                    <CirclePlus className="me-2 h-4 w-4" />
                                    <span className="">Create Blog</span>
                                </Button>
                            </SheetTrigger>
                            <SheetContent className="max-h-screen w-full overflow-y-auto sm:max-w-5xl">
                                <SheetHeader>
                                    <SheetTitle>Add to Blog</SheetTitle>
                                    <SheetDescription>
                                        Update your progress
                                    </SheetDescription>
                                </SheetHeader>

                                <div className="flex flex-col gap-3">
                                    <BlogForm setOpen={setOpen} />
                                </div>
                            </SheetContent>
                        </Sheet>
                    </li>
                </ul>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {/* <article className="">
                    <Editor />
                </article> */}
                <article className="flex flex-col gap-3">
                    <Accordion
                        type="single"
                        collapsible
                        defaultValue="item-2"
                        defaultChecked
                    >
                        <AccordionItem value="item-1">
                            <AccordionTrigger>Blog Categories</AccordionTrigger>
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
                            <AccordionTrigger>My Blogs</AccordionTrigger>
                            <AccordionContent>
                                <>
                                    <DataTable columns={Columns} data={blogs} />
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
                            <BlogCategoryForm />
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent>
                            <CardHeader>
                                <CardTitle>Create Blog</CardTitle>
                            </CardHeader>
                            <BlogForm />
                        </CardContent>
                    </Card>
                </article>
            </div>
        </BackendLayout>
    );
}
