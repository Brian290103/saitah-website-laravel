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
import { Folder, Loader2, Plus, Send, Trash } from "lucide-react";
import {
    Form,
    FormControl,
    FormDescription,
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
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { router, usePage } from "@inertiajs/react";

import { Button } from "@/components/ui/button.jsx";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input.jsx";
import { Separator } from "@/components/ui/separator";
import { SocialIconsList } from "@/data/social-icons-list";
import { Textarea } from "@/components/ui/textarea";
import { getAppName } from "@/lib/utils";
import { iconList } from "../../../data/icons-list";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
    title: z.string({ required_error: "Required" }).min(2, {
        message: "Must be 2 or more characters long",
    }),
    url: z.string({ required_error: "Required" }).url({
        message: "Invalid URL",
    }),
    icon: z.string({ required_error: "Required" }).min(2, {
        message: "Kindly select an icon",
    }),
    isPublished: z.boolean(),
});

const SocialForm = ({ data, setOpen }) => {
    const [loading, setLoading] = useState(false);

    // 1. Define your form.
    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: data ? data.title : "",
            url: data ? data.url : "",
            icon: data ? data.icon : "",
            isPublished: data ? data.is_published : false,
        },
    });

    // 2. Define a submit handler.
    async function onSubmit(values) {
        try {
            setLoading(true);

            let response;

            data
                ? (response = await axios.post(
                      `/admin/social/${data.id}/update`,
                      values
                  ))
                : (response = await axios.post(`/admin/social/store`, values));

            if (response.data.success) {
                // router.visit(route("admin.social"));
                router.reload();
                setOpen && setOpen(false);
                form.reset();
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

    const handleDelete = async (id) => {
        try {
            const response = await axios.delete(`/admin/social/${id}/delete`);

            if (response?.data?.success) {
                router.reload();
                setOpen && setOpen(false);
                // router.visit(route("admin.media"));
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
                    <div className="flex flex-col gap-3">
                        <FormField
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Title</FormLabel>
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
                            name="url"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>URL</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="url"
                                            placeholder="https://"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="icon"
                            className="hidden"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Icon</FormLabel>

                                    <Select
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                    >
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select Icon" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <div className="grid grid-cols-5 items-center justify-center">
                                                {SocialIconsList.map(
                                                    (
                                                        { icon: Icon, name },
                                                        index
                                                    ) => (
                                                        <SelectItem
                                                            key={index}
                                                            value={`${name}`}
                                                        >
                                                            <TooltipProvider>
                                                                <Tooltip className="">
                                                                    <TooltipTrigger>
                                                                        <Icon />
                                                                    </TooltipTrigger>
                                                                    <TooltipContent className="">
                                                                        <h1 className="">
                                                                            {
                                                                                name
                                                                            }
                                                                        </h1>
                                                                    </TooltipContent>
                                                                </Tooltip>
                                                            </TooltipProvider>
                                                        </SelectItem>
                                                    )
                                                )}
                                            </div>
                                        </SelectContent>
                                    </Select>

                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="isPublished"
                            render={({ field }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                                    <FormControl>
                                        <Checkbox
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                        />
                                    </FormControl>
                                    <div className="space-y-1 leading-none">
                                        <FormLabel>Published?</FormLabel>
                                        <FormDescription>
                                            This makes it visible
                                        </FormDescription>
                                    </div>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    <Separator />

                    <div className="flex items-center justify-end gap-2">
                        {data && (
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button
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

export default SocialForm;
