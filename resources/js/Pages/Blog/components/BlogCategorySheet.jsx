import React, { useState } from "react";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";

import BlogCategoryForm from "./BlogCategoryForm";
import { Button } from "@/components/ui/button";
import { CirclePlus } from "lucide-react";

export default function BlogCategorySheet() {
    const [open, setOpen] = useState(false);
    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="outline">
                    <CirclePlus className="me-2 h-4 w-4" />
                    <span className="">Create Category</span>
                </Button>
            </SheetTrigger>
            <SheetContent className="max-h-screen w-full max-w-2xl overflow-y-auto">
                <SheetHeader>
                    <SheetTitle>Add Category</SheetTitle>
                    <SheetDescription>Create</SheetDescription>
                </SheetHeader>

                <div className="flex flex-col gap-3">
                    <BlogCategoryForm setOpen={setOpen} />
                </div>
            </SheetContent>
        </Sheet>
    );
}
