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
import { Check, Copy, Folder, Loader2, Plus, Send, Trash } from "lucide-react";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form.jsx";
import React, { useEffect, useState } from "react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { copyToClipboard, getAppName } from "@/lib/utils";
import { router, usePage } from "@inertiajs/react";

import { Button } from "@/components/ui/button.jsx";
import DropZoneSingleFile from "./DropzoneSingleFile";
import { Input } from "@/components/ui/input.jsx";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
    name: z.string({ required_error: "Required" }).min(2, {
        message: "Must be 2 or more characters long",
    }),
    alt: z.string({ required_error: "Required" }).min(2, {
        message: "Must be 2 or more characters long",
    }),
    folder_id: z.string({ required_error: "Required" }).min(2, {
        message: "Kindly select folder",
    }),
    image: z.string({ required_error: "Required" }).min(2, {
        message: "Kindly upload an image",
    }),
});

const AssetForm = ({ data }) => {
    const [loading, setLoading] = useState(false);
    const [selectedImage, setSelectedImage] = useState(data ? data.url : null);
    const [copying, setCopying] = useState("");

    // 1. Define your form.
    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: data ? data.name : "",
            alt: data ? data.alt : "",
            folder_id: data ? data.folder_id : "",
            image: data ? data.url : "",
        },
    });

    // 2. Define a submit handler.
    async function onSubmit(values) {
        console.log(values);
        try {
            setLoading(true);

            let response;
            //  Route::post('/admin/media/asset/{id}/update', 'updateAsset')->name('admin.media.asset.update');

            data
                ? (response = await axios.post(
                      `/admin/media/asset/${data.id}/update`,
                      values
                  ))
                : (response = await axios.post(
                      "/admin/media/asset/store",
                      values
                  ));

            if (response.data.success) {
                router.visit(route("admin.media"));
                form.reset();
            }

            toast(getAppName(), {
                description: response.data.message,
                action: {
                    label: response.data.success ? "Success" : "Failed",
                    onClick: () => {},
                },
            });
        } catch (err) {
            // console.log(err)
            toast(getAppName(), {
                description: err.response.data.message,
                action: {
                    label: "Failed",
                    onClick: () => {},
                },
            });
        } finally {
            setLoading(false);
        }
    }

    const handleDelete = async (id) => {
        try {
            const response = await axios.delete(
                `/admin/media/asset/delete/${id}`
            );

            if (response?.data?.success) {
                router.reload();
            }

            response.data.success
                ? toast.success(getAppName(), {
                      description: response.data.message,
                  })
                : toast.error(getAppName(), {
                      description: response.data.message,
                  });
        } catch (error) {
            console.error("Error:", error);
            toast.error("An unexpected error occurred.");
        }
    };

    return (
        <div className={"py-5"}>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-3"
                >
                    <div className="flex flex-col gap-5">
                        <div className="flex flex-col items-center justify-center rounded-md border-2 border-dashed border-bsPrimary p-3">
                            <div className="pb-3">
                                {selectedImage ? (
                                    <img
                                        className={
                                            "w-32 h-32 mx-auto object-cover rounded-md"
                                        }
                                        src={selectedImage}
                                        alt={"Selected Image"}
                                    />
                                ) : (
                                    <img
                                        className={
                                            "w-full h-32 mx-auto object-cover rounded-md"
                                        }
                                        src={"/placeholder.png"}
                                    />
                                )}
                            </div>

                            <FormField
                                control={form.control}
                                name="url"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormControl>
                                            <DropZoneSingleFile
                                                setSelectedImage={
                                                    setSelectedImage
                                                }
                                                form={form}
                                            />
                                        </FormControl>
                                        <div className="flex flex-col items-center justify-center pt-2">
                                            <FormMessage />
                                            {/* <FormLabel>Asset Image</FormLabel> */}
                                        </div>
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Name</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Lorem"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="alt"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Alternative text</FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="Lorem ipsum dolor sit"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="folder_id"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Folder</FormLabel>
                                        <Select
                                            onValueChange={field.onChange}
                                            defaultValue={field.value}
                                        >
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select folder" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {usePage().props.folders.map(
                                                    (item, index) => (
                                                        <SelectItem
                                                            key={index}
                                                            value={`${item.id}`}
                                                        >
                                                            <div className="flex items-center gap-2">
                                                                <Folder className="h-4 w-4" />
                                                                <span className="">
                                                                    {item.name}
                                                                </span>
                                                            </div>
                                                        </SelectItem>
                                                    )
                                                )}
                                            </SelectContent>
                                        </Select>

                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>

                    <Separator />

                    <div className="flex items-center justify-end gap-2">
                        {data && (
                            <>
                                <Button
                                    type="button"
                                    size="icon"
                                    variant="outline"
                                    onClick={() => {
                                        setCopying(data.id);

                                        setTimeout(() => {
                                            setCopying("");
                                        }, 1500);

                                        copyToClipboard(
                                            data.url,
                                            "Copied to clipboard"
                                        );
                                    }}
                                >
                                    {copying === data.id ? (
                                        <Check className="h-4 w-4" />
                                    ) : (
                                        <Copy className="h-4 w-4" />
                                    )}
                                </Button>
                            </>
                        )}
                        {data && (
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button
                                        size="icon"
                                        disabled={loading}
                                        type="button"
                                        variant="outline"
                                    >
                                        {loading ? (
                                            <>
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                            </>
                                        ) : (
                                            <>
                                                <Trash className="h-4 w-4" />
                                            </>
                                        )}
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>
                                            Delete Asset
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
                                                    handleDelete(data.id)
                                                }
                                                variant="destructive"
                                            >
                                                Delete{" "}
                                            </Button>
                                        </AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        )}

                        <Button
                            disabled={loading}
                            type="submit"
                            variant="default"
                            size="sm"
                        >
                            {loading ? (
                                <>
                                    {data ? " Updating..." : " Submitting..."}
                                    <Loader2 className="ms-2 h-4 w-4 animate-spin" />
                                </>
                            ) : (
                                <>
                                    {data ? "Update" : "Submit"}
                                    <Send className="ms-2 h-4 w-4" />
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    );
};

export default AssetForm;
