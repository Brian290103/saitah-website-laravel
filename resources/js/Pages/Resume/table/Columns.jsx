import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
    ArrowUpDown,
    Copy,
    Eye,
    Info,
    MoreHorizontal,
    Pen,
    Trash,
} from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";

import React, { useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
} from "@/components/ui/table";
import { dateFormatter, getAppName } from "@/lib/utils.js";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button.jsx";
import { Checkbox } from "@/components/ui/checkbox.jsx";
import { router } from "@inertiajs/react";
import { toast } from "sonner";
import ResumeForm from "..//components/ResumeForm";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { iconList } from "@/data/icons-list";
export const Columns = [
    {
        id: "select",
        header: ({ table }) => (
            <Checkbox
                checked={
                    table.getIsAllPageRowsSelected() ||
                    (table.getIsSomePageRowsSelected() && "indeterminate")
                }
                onCheckedChange={(value) =>
                    table.toggleAllPageRowsSelected(!!value)
                }
                aria-label="Select all"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
            />
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "title",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Title
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
        cell: ({ row }) => {
            const item = row.original;

            return <h1 className="">{item.title}</h1>;
        },
    },
    {
        accessorKey: "subtitle",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Subtitle
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
        cell: ({ row }) => {
            const item = row.original;

            return <h1 className="">{item.subtitle}</h1>;
        },
    },
    {
        accessorKey: "time",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Time
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
        cell: ({ row }) => {
            const item = row.original;

            return <h1 className="">{item.time}</h1>;
        },
    },
    {
        accessorKey: "order",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Order
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
        cell: ({ row }) => {
            const item = row.original;

            return (
                <div className="flex items-center justify-center">
                    <Button variant="outline" size="icon">
                        {item.order}
                    </Button>
                </div>
            );
        },
    },
    {
        accessorKey: "is_published",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    State
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
        cell: ({ row }) => {
            const item = row.original;

            return (
                <div className="flex w-full items-center justify-center">
                    {item.is_published ? (
                        <Badge variant={"secondary"}>Published</Badge>
                    ) : (
                        <Badge variant={"outline"}>Draft</Badge>
                    )}
                </div>
            );
        },
    },

    {
        accessorKey: "created_at",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Created At
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
        cell: ({ row }) => {
            const item = row.original;
            return <div className="">{dateFormatter(item.created_at)}</div>;
        },
    },
    {
        id: "actions",
        enableHiding: false,
        cell: ({ row }) => {
            const item = row.original;
            const [open, setOpen] = useState(false);
            const Icon = iconList.find((ic) => ic.name === item.icon).icon;

            const handleDelete = async () => {
                try {
                    const response = await axios.delete(
                        `/admin/resume/${item.id}/delete`
                    );

                    if (response?.data?.success) {
                        router.reload();
                    }

                    toast(getAppName(), {
                        description: response.data.message,
                        action: {
                            label: response.data.success ? "Success" : "Failed",
                            onClick: () => {},
                        },
                    });
                } catch (error) {
                    console.error("Error:", error);
                    toast("An unexpected error occurred.");
                }
            };

            return (
                <div className="flex items-center gap-2">
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button size="icon" variant="outline">
                                <Eye className="h-4 w-4" />
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Resume</DialogTitle>
                                <DialogDescription>
                                    Resume details
                                </DialogDescription>
                            </DialogHeader>
                            <div className="">
                                <Table>
                                    <TableBody>
                                        <TableRow>
                                            <TableHead>Title</TableHead>
                                            <TableCell>{item.title}</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableHead>Subtitle</TableHead>
                                            <TableCell>
                                                {" "}
                                                {item.subtitle}
                                            </TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableHead>Description</TableHead>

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
                                                                {item.title}
                                                            </DialogTitle>
                                                            <DialogDescription>
                                                                Description
                                                            </DialogDescription>
                                                        </DialogHeader>
                                                        <p className="">
                                                            {item.description}
                                                        </p>
                                                    </DialogContent>
                                                </Dialog>
                                            </TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableHead>Time</TableHead>
                                            <TableCell> {item.time}</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableHead>Order</TableHead>
                                            <TableCell>{item.order}</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableHead>Icon</TableHead>
                                            <TableCell>
                                                <Icon className="h-4 w-4" />
                                            </TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableHead>State</TableHead>
                                            <TableCell>
                                                {item.is_published ? (
                                                    <Badge
                                                        variant={"secondary"}
                                                    >
                                                        Published
                                                    </Badge>
                                                ) : (
                                                    <Badge variant={"outline"}>
                                                        Draft
                                                    </Badge>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableHead>Created At</TableHead>
                                            <TableCell>
                                                {dateFormatter(item.created_at)}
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
                                <SheetTitle>Add to Resume</SheetTitle>
                                <SheetDescription>
                                    Update your progress
                                </SheetDescription>
                            </SheetHeader>

                            <div className="flex flex-col gap-3">
                                <ResumeForm data={item} setOpen={setOpen} />
                            </div>
                        </SheetContent>
                    </Sheet>

                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button size="icon" variant="destructive">
                                <Trash className="h-4 w-4" />
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>
                                    Delete Resume
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction asChild>
                                    <Button
                                        onClick={() => handleDelete()}
                                        variant="destructive"
                                    >
                                        Delete
                                    </Button>
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            );
        },
    },
];
