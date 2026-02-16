import React, { useEffect, useState } from "react";
import { Folder, Layers, Loader2, Plus, Send, Trash, X } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import TipTap from "@/components/tiptap/tiptap";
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
import { Checkbox } from "@/components/ui/checkbox";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form.jsx";
import { Input } from "@/components/ui/input.jsx";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { getAppName } from "@/lib/utils";
import { router, usePage } from "@inertiajs/react";
import { iconList } from "../../../data/icons-list";
import SelectSheet from "../../Media/components/SelectSheet";

import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
    name: z.string({ required_error: "Required" }).min(2, {
        message: "Must be 2 or more characters long",
    }),
    title: z.string({ required_error: "Required" }).min(2, {
        message: "Must be 2 or more characters long",
    }),
    description: z.string({ required_error: "Required" }).min(5, {
        message: "Must be 5 or more characters long",
    }),
    keywords: z.string({ required_error: "Required" }).min(5, {
        message: "Must be 5 or more characters long",
    }),
    image: z.string({ required_error: "Required" }).min(5, {
        message: "Kindly select an image",
    }),
});

const PagesForm = ({ data, setOpen }) => {
    console.log(data);
    const [loading, setLoading] = useState(false);
    const [image, setImage] = useState(data ? data.media.url : null);

    // 1. Define your form.
    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: data ? data.name : "",
            title: data ? data.title : "",
            description: data ? data.description : "",
            keywords: data ? data.keywords : "",
            image: data ? data.media_id : "",
        },
    });

    // 2. Define a submit handler.
    async function onSubmit(values) {
        try {
            setLoading(true);

            let response;
            // /admin/pages/{id}/update

            data
                ? (response = await axios.post(
                      `/admin/pages/${data.id}/update`,
                      values
                  ))
                : (response = await axios.post(`/admin/blog/store`, values));

            if (response.data.success) {
                // router.visit(route("admin.resume"));
                router.reload();
                setOpen && setOpen(false);
                form.reset();
                setImage(null);
            }

            response.data.success
                ? toast.success(getAppName(), {
                      description: response.data.message,
                  })
                : toast.error(getAppName(), {
                      description: response.data.message,
                  });
        } catch (err) {
            // console.log(err)
            toast.error(getAppName(), {
                description: err.response.data.message,
            });
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className={"py-5"}>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-3"
                >
                    <div className="flex flex-col gap-3">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Name</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Lorem ipsum"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Title</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder="Lorem ipsum"
                                            rows={5}
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Description</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder="Lorem ipsum"
                                            rows={8}
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="keywords"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Keywords</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder="Lorem ipsum"
                                            rows={8}
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="image"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Image</FormLabel>
                                    <FormControl>
                                        <div className="flex flex-col justify-center gap-2">
                                            <Input
                                                placeholder="Lorem ipsum"
                                                className="hidden"
                                                disabled
                                                {...field}
                                            />
                                            <div className="">
                                                <SelectSheet
                                                    icon={false}
                                                    setImage={setImage}
                                                    form={form}
                                                />
                                            </div>
                                            {image && (
                                                <div className="">
                                                    <img
                                                        className="h-32 rounded-md object-cover"
                                                        src={image}
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    <Separator />

                    <div className="flex items-center justify-end gap-2">
                        <Button
                            disabled={loading}
                            type="submit"
                            variant="default"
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

export default PagesForm;
