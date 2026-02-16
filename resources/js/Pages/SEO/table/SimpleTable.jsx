import React, { useEffect, useState } from "react";
import { Eye, Info, Pen, Trash } from "lucide-react";

import PagesForm from "../components/PagesForm";
import { Button } from "@/components/ui/button.jsx";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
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
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { dateFormatter, getAppName } from "@/lib/utils.js";
import ProjectForm from "@/Pages/Project/components/ProjectForm";
import { Head, Link, router, usePage } from "@inertiajs/react";

export default function SimpleTable() {
    const MyTableRow = ({ item, index }) => {
        const [open, setOpen] = useState(false);
        return (
            <>
                <TableHead>{index + 1}</TableHead>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.title}</TableCell>
                <TableCell>{dateFormatter(item.created_at)}</TableCell>
                <TableCell>
                    <div className="flex items-center gap-2">
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button size="icon" variant="outline">
                                    <Eye className="h-4 w-4" />
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Page SEO</DialogTitle>
                                    <DialogDescription>
                                        Page Details
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="">
                                    <div className="flex items-center justify-center py-3">
                                        <div className="h-32">
                                            <img
                                                src={item.media.url}
                                                alt=""
                                                className="h-full rounded-md"
                                            />
                                        </div>
                                    </div>
                                    <Table>
                                        <TableBody>
                                            <TableRow>
                                                <TableHead>Name</TableHead>
                                                <TableCell>
                                                    {item.name}
                                                </TableCell>
                                            </TableRow>
                                            <TableRow>
                                                <TableHead>Title</TableHead>
                                                <TableCell>
                                                    {" "}
                                                    {item.title}
                                                </TableCell>
                                            </TableRow>
                                            <TableRow>
                                                <TableHead>
                                                    Description
                                                </TableHead>

                                                <TableCell>
                                                    <Dialog>
                                                        <DialogTrigger asChild>
                                                            <Button
                                                                size="icon"
                                                                variant="outline"
                                                            >
                                                                <Info className="h-4 w-4" />{" "}
                                                            </Button>
                                                        </DialogTrigger>
                                                        <DialogContent>
                                                            <DialogHeader>
                                                                <DialogTitle>
                                                                    {item.name}
                                                                </DialogTitle>
                                                                <DialogDescription>
                                                                    Description
                                                                </DialogDescription>
                                                            </DialogHeader>
                                                            <div className="max-h-[calc(100vh-200px)] overflow-y-auto">
                                                                <p className="">
                                                                    {
                                                                        item.description
                                                                    }
                                                                </p>
                                                            </div>
                                                        </DialogContent>
                                                    </Dialog>
                                                </TableCell>
                                            </TableRow>
                                            <TableRow>
                                                <TableHead>Keywords</TableHead>

                                                <TableCell>
                                                    <Dialog>
                                                        <DialogTrigger asChild>
                                                            <Button
                                                                size="icon"
                                                                variant="outline"
                                                            >
                                                                <Info className="h-4 w-4" />{" "}
                                                            </Button>
                                                        </DialogTrigger>
                                                        <DialogContent>
                                                            <DialogHeader>
                                                                <DialogTitle>
                                                                    {item.name}
                                                                </DialogTitle>
                                                                <DialogDescription>
                                                                    Keywords
                                                                </DialogDescription>
                                                            </DialogHeader>
                                                            <div className="max-h-[calc(100vh-200px)] overflow-y-auto">
                                                                <p className="">
                                                                    {
                                                                        item.keywords
                                                                    }
                                                                </p>
                                                            </div>
                                                        </DialogContent>
                                                    </Dialog>
                                                </TableCell>
                                            </TableRow>

                                            <TableRow>
                                                <TableHead>
                                                    Created At
                                                </TableHead>
                                                <TableCell>
                                                    {dateFormatter(
                                                        item.created_at
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        </TableBody>
                                    </Table>
                                </div>
                            </DialogContent>
                        </Dialog>
                        <Sheet open={open} onOpenChange={setOpen}>
                            <SheetTrigger asChild>
                                <Button size="icon" variant="secondary">
                                    <Pen className="h-4 w-4" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent className="max-h-screen w-full max-w-2xl overflow-y-auto">
                                <SheetHeader>
                                    <SheetTitle>
                                        Update Page SEO Details
                                    </SheetTitle>
                                    <SheetDescription>Update</SheetDescription>
                                </SheetHeader>

                                <div className="flex flex-col gap-3">
                                    <PagesForm data={item} setOpen={setOpen} />
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>
                </TableCell>
            </>
        );
    };

    return (
        <Table>
            <TableCaption>Project Categories</TableCaption>
            <TableHeader>
                <TableRow>
                    <TableHead>Sno</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Created At</TableHead>
                    <TableHead>Actions</TableHead>
                </TableRow>
                {usePage().props.pages.map((item, index) => (
                    <TableRow key={index}>
                        <MyTableRow index={index} item={item} />
                    </TableRow>
                ))}
            </TableHeader>
        </Table>
    );
}
