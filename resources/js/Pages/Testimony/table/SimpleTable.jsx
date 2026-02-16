import { Head, Link, router, usePage } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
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
    Table,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { dateFormatter, getAppName } from "@/lib/utils.js";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button.jsx";
import { Pen, Trash } from "lucide-react";
import ProjectCategoryForm from "../components/ProjectCategoryForm";
import { toast } from "sonner";

export default function SimpleTable() {
    const [open, setOpen] = useState(false);

    const handleDelete = async (id) => {
        try {
            const response = await axios.delete(
                `/admin/project/category/${id}/delete`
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
        <Table>
            <TableCaption>Project Categories</TableCaption>
            <TableHeader>
                <TableRow>
                    <TableHead>Sno</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>State</TableHead>
                    <TableHead>Created At</TableHead>
                    <TableHead>Actions</TableHead>
                </TableRow>
                {usePage().props.allCategories.map((item, index) => (
                    <TableRow key={index}>
                        <TableHead>{index + 1}</TableHead>
                        <TableCell>{item.title}</TableCell>
                        <TableCell>
                            <div className="flex items-center justify-center">
                                {item.is_published ? (
                                    <Badge variant={"secondary"}>
                                        Published
                                    </Badge>
                                ) : (
                                    <Badge variant={"outline"}>Draft</Badge>
                                )}
                            </div>
                        </TableCell>
                        <TableCell>{dateFormatter(item.created_at)}</TableCell>
                        <TableCell>
                            <div className="flex items-center gap-2">
                                <Sheet open={open} onOpenChange={setOpen}>
                                    <SheetTrigger asChild>
                                        <Button size="icon" variant="secondary">
                                            <Pen className="h-4 w-4" />
                                        </Button>
                                    </SheetTrigger>
                                    <SheetContent className="max-h-screen w-full max-w-2xl overflow-y-auto">
                                        <SheetHeader>
                                            <SheetTitle>
                                                Update Category
                                            </SheetTitle>
                                            <SheetDescription>
                                                Update
                                            </SheetDescription>
                                        </SheetHeader>

                                        <div className="flex flex-col gap-3">
                                            <ProjectCategoryForm
                                                data={item}
                                                setOpen={setOpen}
                                            />
                                        </div>
                                    </SheetContent>
                                </Sheet>
                                <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button
                                            size="icon"
                                            variant="destructive"
                                        >
                                            <Trash className="h-4 w-4" />
                                        </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>
                                                Delete Project
                                            </AlertDialogTitle>
                                            <AlertDialogDescription>
                                                This action cannot be undone.
                                            </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel>
                                                Cancel
                                            </AlertDialogCancel>
                                            <AlertDialogAction asChild>
                                                <Button
                                                    onClick={() =>
                                                        handleDelete(item.id)
                                                    }
                                                    variant="destructive"
                                                >
                                                    Delete
                                                </Button>
                                            </AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableHeader>
        </Table>
    );
}
