import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
    Check,
    CirclePlus,
    Copy,
    Folder,
    ImagePlus,
    Pen,
    ScanEye,
} from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Head, Link, usePage } from "@inertiajs/react";
import React, { useEffect, useState } from "react";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";

import AssetForm from "./components/AssetForm";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import BackendLayout from "../Admin/Components/BackendLayout";
import { Button } from "@/components/ui/button";
import DropZoneSingleFile from "./components/DropzoneSingleFile";
import { DropdownMenu } from "@radix-ui/react-dropdown-menu";
import { DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import DropzoneUpload from "./components/DropzoneUpload";
import FileManager from "./components/FileManager";
import FolderForm from "./components/FolderForm";
import SelectSheet from "./components/SelectSheet";
import { Separator } from "@/components/ui/separator";
import axios from "axios";
import { copyToClipboard } from "@/lib/utils";

export default function Index({ user, folder, folders, assets }) {
    // console.log(folder);
    const [copying, setCopying] = useState("");
    return (
        <BackendLayout title="Media Library">
            <div className="flex flex-wrap items-center justify-between gap-5 py-3">
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Media Library
                </h2>

                <ul className="flex flex-wrap items-center gap-2">
                    <li className="">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="outline">
                                    <CirclePlus className="me-2 h-4 w-4" />
                                    <span className="">Add new folder</span>
                                </Button>
                            </SheetTrigger>
                            <SheetContent className="max-h-screen w-full max-w-2xl overflow-y-auto">
                                <SheetHeader>
                                    <SheetTitle>Add new folder</SheetTitle>
                                    <SheetDescription>
                                        Create folder
                                    </SheetDescription>
                                </SheetHeader>

                                <div className="flex flex-col gap-3">
                                    <FolderForm />
                                </div>
                            </SheetContent>
                        </Sheet>
                    </li>
                    <li className="">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="default">
                                    <CirclePlus className="me-2 h-4 w-4" />
                                    <span className="">Add new asset</span>
                                </Button>
                            </SheetTrigger>
                            <SheetContent className="max-h-screen w-full max-w-2xl overflow-y-auto">
                                <SheetHeader>
                                    <SheetTitle>Add new asset</SheetTitle>
                                    <SheetDescription>
                                        Create asset
                                    </SheetDescription>
                                </SheetHeader>

                                <div className="flex flex-col gap-3">
                                    <AssetForm />
                                </div>
                            </SheetContent>
                        </Sheet>
                    </li>

                    <li>
                        <SelectSheet />
                    </li>
                </ul>
            </div>

            <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                    <h1 className="">Folders ({folders.length})</h1>

                    <ul className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
                        {folders.map((item, index) => (
                            <li key={index} className="group cursor-pointer">
                                <Card
                                    className={`${
                                        folder.id === item.id && "bg-muted"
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
                                                    >
                                                        <Link
                                                            href={route(
                                                                "admin.media.folder",
                                                                item.id
                                                            )}
                                                            className=""
                                                        >
                                                            <span className="">
                                                                {item.name}
                                                            </span>
                                                        </Link>
                                                    </Button>
                                                    <span className="text-xs text-muted-foreground">
                                                        {`(${item.media.length}) assets`}
                                                    </span>
                                                </div>
                                            </div>

                                            <Sheet>
                                                <SheetTrigger asChild>
                                                    <div className="scale-0 duration-300 group-hover:scale-100">
                                                        <Button
                                                            variant="outline"
                                                            size="icon"
                                                        >
                                                            <Pen className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </SheetTrigger>
                                                <SheetContent className="max-h-screen w-full max-w-2xl overflow-y-auto">
                                                    <SheetHeader>
                                                        <SheetTitle>
                                                            Edit
                                                        </SheetTitle>
                                                        <SheetDescription>
                                                            Edit Folder
                                                        </SheetDescription>
                                                    </SheetHeader>

                                                    <div className="flex flex-col gap-3">
                                                        <FolderForm
                                                            data={item}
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
                </div>
                <Separator />
                <div className="flex flex-col gap-2">
                    <h1 className="">Assets ({assets.data.length})</h1>

                    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
                        {assets.data.map((item, index) => (
                            <li
                                className="group relative cursor-pointer overflow-hidden rounded-sm border"
                                key={index}
                            >
                                <div className="absolute right-0 top-0 m-2 scale-0 duration-300 group-hover:scale-100">
                                    <Sheet>
                                        <SheetTrigger asChild>
                                            <Button
                                                variant="outline"
                                                size="icon"
                                            >
                                                <Pen className="h-4 w-4" />
                                            </Button>
                                        </SheetTrigger>
                                        <SheetContent className="max-h-screen w-full max-w-2xl overflow-y-auto">
                                            <SheetHeader>
                                                <SheetTitle>
                                                    Update asset
                                                </SheetTitle>
                                                <SheetDescription>
                                                    Update asset details
                                                </SheetDescription>
                                            </SheetHeader>

                                            <div className="flex flex-col gap-3">
                                                <AssetForm data={item} />
                                            </div>
                                        </SheetContent>
                                    </Sheet>
                                </div>
                                <div className="flex flex-col">
                                    <div className="h-40 w-full bg-muted">
                                        <img
                                            src={item.url}
                                            alt={item.alt}
                                            className="h-full w-full object-contain"
                                        />
                                    </div>
                                    <div className="flex items-center justify-between gap-2 p-2">
                                        <h1 className="">{item.name}</h1>
                                        <div className="scale-0 duration-500 group-hover:scale-100">
                                            <Button
                                                type="button"
                                                size="icon"
                                                variant="outline"
                                                onClick={() => {
                                                    setCopying(item.id);

                                                    setTimeout(() => {
                                                        setCopying("");
                                                    }, 1500);

                                                    copyToClipboard(
                                                        item.url,
                                                        "Copied to clipboard"
                                                    );
                                                }}
                                            >
                                                {copying == item.id ? (
                                                    <Check className="h-4 w-4" />
                                                ) : (
                                                    <Copy className="h-4 w-4" />
                                                )}
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </BackendLayout>
    );
}
