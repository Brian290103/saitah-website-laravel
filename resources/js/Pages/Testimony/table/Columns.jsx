import React, { useState } from "react";
import {
    ArrowUpDown,
    Copy,
    Eye,
    Info,
    MoreHorizontal,
    Pen,
    Trash,
} from "lucide-react";
import { toast } from "sonner";

import TestimonyForm from "../components/TestimonyForm";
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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button.jsx";
import { Checkbox } from "@/components/ui/checkbox.jsx";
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
    TableCell,
    TableHead,
    TableRow,
} from "@/components/ui/table";
import { dateFormatter, getAppName } from "@/lib/utils.js";
import { router } from "@inertiajs/react";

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
        accessorKey: "name",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Username <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
        cell: ({ row }) => {
            const item = row.original;

            return <h1 className="">{item.name}</h1>;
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

            const handleDelete = async () => {
                try {
                    const response = await axios.delete(
                        `/admin/testimony/${item.id}/delete`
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
                                <DialogTitle>Testimony</DialogTitle>
                                <DialogDescription>
                                    Testimony details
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
                                            <TableHead>Username</TableHead>
                                            <TableCell>{item.name}</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableHead>Message</TableHead>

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
                                                        <p className="">
                                                            {item.message}
                                                        </p>
                                                    </DialogContent>
                                                </Dialog>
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
                                <SheetTitle>Add to Testimonies</SheetTitle>
                                <SheetDescription>
                                    Update your progress
                                </SheetDescription>
                            </SheetHeader>

                            <div className="flex flex-col gap-3">
                                <TestimonyForm data={item} setOpen={setOpen} />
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
                                    Delete Testimony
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
