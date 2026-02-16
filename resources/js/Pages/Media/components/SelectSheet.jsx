import React, { useEffect, useState } from "react";
import {
    Check,
    CirclePlus,
    Copy,
    Eye,
    Folder,
    ImagePlus,
    Pen,
    ScanEye,
} from "lucide-react";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { copyToClipboard } from "@/lib/utils";
import { Head, Link, usePage } from "@inertiajs/react";
import AssetForm from "./AssetForm";
import FolderForm from "./FolderForm";

const SelectSheet = ({ icon = true, setImage, form, setValue }) => {
    const { folders } = usePage().props;
    const [folder, setFolder] = useState(folders[0]);
    const [copying, setCopying] = useState("");
    const [open, setOpen] = useState(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                {icon ? (
                    <Button size="icon" variant="secondary">
                        <Eye className="h-4 w-4" />
                    </Button>
                ) : (
                    <Button variant="default">
                        Select image
                        <CirclePlus className="ms-2 h-4 w-4" />
                    </Button>
                )}
            </SheetTrigger>
            <SheetContent>
                <SheetHeader>
                    <SheetTitle>Media Library</SheetTitle>
                    <SheetDescription>Select Asset</SheetDescription>
                </SheetHeader>
                <SheetContent className="w-full sm:max-w-xl">
                    <div className="flex h-[calc(100vh-100px)] flex-col gap-5 !overflow-y-auto">
                        <div className="flex flex-col gap-2">
                            <Accordion
                                type="single"
                                collapsible
                                defaultValue="item-2"
                            >
                                <AccordionItem value="item-1">
                                    <AccordionTrigger>
                                        <h1 className="">
                                            Folders ({folders.length})
                                        </h1>
                                    </AccordionTrigger>
                                    <AccordionContent>
                                        <ul className="grid grid-cols-1 gap-2">
                                            {folders.map((item, index) => (
                                                <li
                                                    key={index}
                                                    className="group cursor-pointer"
                                                >
                                                    <Card
                                                        className={`${
                                                            folder.id ===
                                                                item.id &&
                                                            "bg-muted"
                                                        }`}
                                                    >
                                                        <CardContent className="py-5">
                                                            <div className="flex items-center justify-between gap-2">
                                                                <div className="flex items-center gap-2">
                                                                    <Button
                                                                        variant="link"
                                                                        size="icon"
                                                                    >
                                                                        <Folder className="h-4 w-4" />
                                                                    </Button>

                                                                    <div className="flex flex-col items-start">
                                                                        <Button
                                                                            className="p-0"
                                                                            variant="link"
                                                                            onClick={() =>
                                                                                setFolder(
                                                                                    item
                                                                                )
                                                                            }
                                                                        >
                                                                            <span className="">
                                                                                {
                                                                                    item.name
                                                                                }
                                                                            </span>
                                                                        </Button>
                                                                        <span className="text-xs text-muted-foreground">
                                                                            {`(${item.media.length}) assets`}
                                                                        </span>
                                                                    </div>
                                                                </div>

                                                                <Sheet>
                                                                    <SheetTrigger
                                                                        asChild
                                                                    >
                                                                        <div className="scale-0 duration-300 group-hover:scale-100">
                                                                            <Button
                                                                                variant="outline"
                                                                                size="icon"
                                                                            >
                                                                                <Pen className="h-4 w-4" />
                                                                            </Button>
                                                                        </div>
                                                                    </SheetTrigger>
                                                                    <SheetContent className="max-h-screen max-w-2xl overflow-y-auto">
                                                                        <SheetHeader>
                                                                            <SheetTitle>
                                                                                Edit
                                                                            </SheetTitle>
                                                                            <SheetDescription>
                                                                                Edit
                                                                                Folder
                                                                            </SheetDescription>
                                                                        </SheetHeader>

                                                                        <div className="flex flex-col gap-3">
                                                                            <FolderForm
                                                                                data={
                                                                                    item
                                                                                }
                                                                            />
                                                                        </div>
                                                                    </SheetContent>
                                                                </Sheet>
                                                            </div>
                                                        </CardContent>
                                                    </Card>
                                                </li>
                                            ))}
                                        </ul>
                                    </AccordionContent>
                                </AccordionItem>

                                <AccordionItem value="item-2">
                                    <AccordionTrigger>
                                        <h1 className="">
                                            Assets ({folder.media.length})
                                        </h1>
                                    </AccordionTrigger>
                                    <AccordionContent>
                                        <ul className="grid grid-cols-2 gap-2">
                                            {folder.media.map((item, index) => (
                                                <li
                                                    className="group relative cursor-pointer overflow-hidden rounded-sm border"
                                                    key={index}
                                                >
                                                    <div className="absolute right-0 top-0 m-2 scale-0 duration-300 group-hover:scale-100">
                                                        <Sheet>
                                                            <SheetTrigger
                                                                asChild
                                                            >
                                                                <Button
                                                                    variant="outline"
                                                                    size="icon"
                                                                >
                                                                    <Pen className="h-4 w-4" />
                                                                </Button>
                                                            </SheetTrigger>
                                                            <SheetContent className="max-h-screen max-w-2xl overflow-y-auto">
                                                                <SheetHeader>
                                                                    <SheetTitle>
                                                                        Update
                                                                        asset
                                                                    </SheetTitle>
                                                                    <SheetDescription>
                                                                        Update
                                                                        asset
                                                                        details
                                                                    </SheetDescription>
                                                                </SheetHeader>

                                                                <div className="flex flex-col gap-3">
                                                                    <AssetForm
                                                                        data={
                                                                            item
                                                                        }
                                                                    />
                                                                </div>
                                                            </SheetContent>
                                                        </Sheet>
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <div className="h-24 w-full bg-muted">
                                                            <img
                                                                src={item.url}
                                                                alt={item.alt}
                                                                className="h-full w-full object-contain"
                                                            />
                                                        </div>
                                                        <div className="flex items-center justify-between gap-2 p-2">
                                                            <h1 className="text-xs">
                                                                {item.name}
                                                            </h1>
                                                            <Button
                                                                type="button"
                                                                size="icon"
                                                                variant="outline"
                                                                onClick={() => {
                                                                    setCopying(
                                                                        item.id
                                                                    );

                                                                    setTimeout(
                                                                        () => {
                                                                            setCopying(
                                                                                ""
                                                                            );
                                                                        },
                                                                        1500
                                                                    );

                                                                    copyToClipboard(
                                                                        item.url,
                                                                        "Copied to clipboard"
                                                                    );
                                                                    setImage &&
                                                                        setImage(
                                                                            item.url
                                                                        );
                                                                    setValue &&
                                                                        setValue(
                                                                            item.url
                                                                        );

                                                                    setOpen(
                                                                        false
                                                                    );
                                                                    form &&
                                                                        form.setValue(
                                                                            "image",
                                                                            item.id
                                                                        );
                                                                }}
                                                            >
                                                                {copying ==
                                                                item.id ? (
                                                                    <Check className="h-4 w-4" />
                                                                ) : (
                                                                    <Copy className="h-4 w-4" />
                                                                )}
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        </div>
                        {/* <Separator /> */}
                        <div className="flex flex-col gap-2"></div>
                    </div>
                </SheetContent>
            </SheetContent>
        </Sheet>
    );
};

export default SelectSheet;
