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
import { Folder, Layers, Loader2, Plus, Send, Trash, X } from "lucide-react";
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
import { getAppName, getRandomNumber } from "@/lib/utils";
import { router, usePage } from "@inertiajs/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button.jsx";
import { Checkbox } from "@/components/ui/checkbox";
import { Editor } from "@/components/editor/Editor";
import { Input } from "@/components/ui/input.jsx";
import SelectSheet from "../../Media/components/SelectSheet";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import TipTap from "@/components/tiptap/tiptap";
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
    description: z.any(),
    tags: z.string({ required_error: "Required" }).min(5, {
        message: "Must be 5 or more characters long",
    }),
    blog_category_id: z.string({ required_error: "Required" }).min(5, {
        message: "Kindly select the Blog Category",
    }),
    image: z.string({ required_error: "Required" }).min(5, {
        message: "Kindly select an image",
    }),
    isPublished: z.boolean(),
});

const BlogForm = ({ data, setOpen }) => {
    // console.log(data);
    const [loading, setLoading] = useState(false);
    const [image, setImage] = useState(data ? data.media.url : null);
    const initialTags =
        data && data.tags
            ? data.tags
                  .trim()
                  .split(",")
                  .map((tag) => tag.trim())
                  .filter(Boolean)
            : [];
    const [tags, setTags] = useState(initialTags);

    const handleKeyDown = (e) => {
        if (e.key === ",") {
            console.log(e.target.value);
            // Prevent the default action (submitting the form)
            // e.preventDefault();

            // Get the trimmed value from the textarea
            const value = e.target.value.trim();

            // If the value is not empty and it's not already in the tags array, update the tags array
            if (value) {
                // Split the value by commas to get individual tags
                const newTags = value
                    .split(",")
                    .map((tag) => tag.trim())
                    .filter(Boolean);
                setTags(newTags);
            }
        }
    };

    // const removeTag = (indexToRemove) => {
    //     setTags(tags.filter((_, index) => index !== indexToRemove));
    // };
    data && console.log(JSON.parse(data.description));

    // 1. Define your form.
    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: data ? data.title : "",
            subtitle: data ? data.subtitle : "",
            description: data ? JSON.parse(data.description) : null,
            image: data ? data.media_id : "",
            blog_category_id: data ? data.blog_category_id : "",
            tags: data ? data.tags : "",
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
                      `/admin/blog/${data.id}/update`,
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

    const handleDelete = async (id) => {
        try {
            const response = await axios.delete(`/admin/blog/${id}/delete`);

            if (response?.data?.success) {
                router.reload();
                setOpen && setOpen(false);
                // router.visit(route("admin.media"));
                setTags([]);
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
                                        {/* <Textarea
                                            placeholder="Lorem ipsum"
                                            {...field}
                                        /> */}
                                        {/* <TipTap
                                            description={field.name}
                                            content={field.value}
                                            onChange={field.onChange}
                                        /> */}
                                        <div className="flex flex-col gap-2">
                                            <Editor
                                                description={field.name}
                                                content={field.value}
                                                saveData={field.onChange}
                                            />
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="tags"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Tags</FormLabel>
                                    <FormControl>
                                        <div className="flex flex-col gap-2">
                                            <ul className="flex flex-wrap gap-2 empty:hidden">
                                                {tags.map((tag, index) => (
                                                    <li key={index}>
                                                        <Button
                                                            size="sm"
                                                            type="button"
                                                            variant="secondary"
                                                        >
                                                            {tag}
                                                            {/* <Badge
                                                                variant="ghost"
                                                                className="ms-2"
                                                                onClick={() =>
                                                                    removeTag(
                                                                        index
                                                                    )
                                                                }
                                                            >
                                                                <X className="h-4 w-4" />
                                                            </Badge> */}
                                                        </Button>
                                                    </li>
                                                ))}
                                            </ul>
                                            <Textarea
                                                placeholder="Separate each tag by a comma (,)"
                                                {...field}
                                                onKeyDown={handleKeyDown}
                                                onChange={(e) => {
                                                    field.onChange(
                                                        e.target.value
                                                    );
                                                    const value =
                                                        e.target.value.trim();
                                                    const newTags = value
                                                        .split(",")
                                                        .map((tag) =>
                                                            tag.trim()
                                                        )
                                                        .filter(Boolean);
                                                    setTags(newTags);
                                                }}
                                            />
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="blog_category_id"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Category</FormLabel>
                                    <Select
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                    >
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select Category" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {usePage().props.categories.map(
                                                (item, index) => (
                                                    <SelectItem
                                                        key={index}
                                                        value={`${item.id}`}
                                                    >
                                                        <div className="flex items-center gap-2">
                                                            <Layers className="h-4 w-4" />
                                                            <h1 className="">
                                                                {item.title}
                                                            </h1>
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

export default BlogForm;
