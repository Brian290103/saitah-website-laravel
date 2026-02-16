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
    subtitle: z.string({ required_error: "Required" }).min(2, {
        message: "Must be 2 or more characters long",
    }),
    description: z.string({ required_error: "Required" }).min(5, {
        message: "Must be 5 or more characters long",
    }),
    icon: z.string({ required_error: "Required" }).min(2, {
        message: "Kindly select an icon",
    }),
    time: z.string({ required_error: "Required" }).min(2, {
        message: "Must be 2 or more characters long",
    }),
    order: z.coerce.number().positive(),
    isPublished: z.boolean(),
});

const ResumeForm = ({ data, setOpen }) => {
    const [loading, setLoading] = useState(false);

    // 1. Define your form.
    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: data ? data.title : "",
            subtitle: data ? data.subtitle : "",
            description: data ? data.description : "",
            time: data ? data.time : "",
            icon: data ? data.icon : "",
            isPublished: data ? data.is_published : false,
            order: data ? data.order : 1,
        },
    });

    // 2. Define a submit handler.
    async function onSubmit(values) {
        try {
            setLoading(true);

            let response;

            data
                ? (response = await axios.post(
                      `/admin/resume/${data.id}/update`,
                      values
                  ))
                : (response = await axios.post(`/admin/resume/store`, values));

            if (response.data.success) {
                // router.visit(route("admin.resume"));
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
            const response = await axios.delete(`/admin/resume/${id}/delete`);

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
            // console.error("Error:", error);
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
                            name="subtitle"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Subtitle</FormLabel>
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
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Description</FormLabel>
                                    <FormControl>
                                        <Textarea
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
                            name="time"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Time</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="2019 - present"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />{" "}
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
                                                {iconList.map(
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
                            name="order"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Order</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            placeholder="1"
                                            min="1"
                                            {...field}
                                        />
                                    </FormControl>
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

export default ResumeForm;
