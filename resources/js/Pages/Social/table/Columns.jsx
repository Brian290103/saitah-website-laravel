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

import ResumeForm from "../components/SocialForm";
import SocialForm from "../components/SocialForm";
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
import { SocialIconsList } from "@/data/social-icons-list";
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
        accessorKey: "url",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    URL
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
        cell: ({ row }) => {
            const item = row.original;

            return <h1 className="">{item.url}</h1>;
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
            const Icon = SocialIconsList.find(
                (ic) => ic.name === item.icon
            ).icon;

            const handleDelete = async () => {
                try {
                    const response = await axios.delete(
                        `/admin/social/${item.id}/delete`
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
                                <DialogTitle>Social</DialogTitle>
                                <DialogDescription>
                                    Social link details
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
                                            <TableHead>URL</TableHead>
                                            <TableCell>{item.url}</TableCell>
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
                                <SheetTitle>Add Social Links</SheetTitle>
                                <SheetDescription>
                                    Update your progress
                                </SheetDescription>
                            </SheetHeader>

                            <div className="flex flex-col gap-3">
                                <SocialForm data={item} setOpen={setOpen} />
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
                                    Delete Social Link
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
