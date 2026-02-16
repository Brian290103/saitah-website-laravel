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
import { router, usePage } from "@inertiajs/react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button.jsx";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input.jsx";
import SelectSheet from "../../Media/components/SelectSheet";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import TipTap from "@/components/tiptap/tiptap";
import { getAppName } from "@/lib/utils";
import { iconList } from "../../../data/icons-list";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
    logo_name: z.string({ required_error: "Required" }).min(2, {
        message: "Must be 2 or more characters long",
    }),
    username: z.string({ required_error: "Required" }).min(2, {
        message: "Must be 2 or more characters long",
    }),
    skills: z.string({ required_error: "Required" }).min(5, {
        message: "Must be 5 or more characters long",
    }),
    about_short: z.string({ required_error: "Required" }).min(5, {
        message: "Must be 5 or more characters long",
    }),
    about_long: z.string({ required_error: "Required" }).min(5, {
        message: "Must be 5 or more characters long",
    }),
    cv: z.string({ required_error: "Required" }).min(5, {
        message: "Must be 5 or more characters long",
    }),

    experience: z.coerce.number().positive(),
    completed_projects: z.coerce.number().positive(),
    happy_clients: z.coerce.number().positive(),
    location: z.string({ required_error: "Required" }).min(5, {
        message: "Must be 5 or more characters long",
    }),
    phone: z.coerce.number().positive(),
    email: z.string({ required_error: "Required" }).min(5, {
        message: "Must be 5 or more characters long",
    }),
    image: z.string({ required_error: "Required" }).min(5, {
        message: "Kindly select an image",
    }),
});

const SettingsForm = ({ data, setOpen }) => {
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
    const [skills, setSkills] = useState(initialTags);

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
                setSkills(newTags);
            }
        }
    };

    // const removeTag = (indexToRemove) => {
    //     setTags(tags.filter((_, index) => index !== indexToRemove));
    // };

    // 1. Define your form.
    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            logo_name: data ? data.logo_name : "",
            image: data ? data.media_id : "",
            username: data ? data.username : "",
            skills: data ? data.skills : "",
            about_short: data ? data.about_short : "",
            about_long: data ? data.about_long : "",
            cv: data ? data.cv : "",
            experience: data ? data.experience : "",
            completed_projects: data ? data.completed_projects : "",
            happy_clients: data ? data.happy_clients : "",
            location: data ? data.location : "",
            phone: data ? data.phone : "",
            email: data ? data.email : "",
        },
    });

    // 2. Define a submit handler.
    async function onSubmit(values) {
        try {
            setLoading(true);

            let response;

            data
                ? (response = await axios.post(
                      `/admin/settings/${data.id}/update`,
                      values
                  ))
                : (response = await axios.post(
                      `/admin/settings/store`,
                      values
                  ));

            if (response.data.success) {
                // router.visit(route("admin.resume"));
                router.reload();
                setOpen && setOpen(false);
                // form.reset();
                // setImage(null);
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
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                        <FormField
                            control={form.control}
                            name="logo_name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Logo Name</FormLabel>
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
                            name="username"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Username</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Jane Doe"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="cv"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>CV</FormLabel>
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

                        <div className="sm:col-span-2">
                            <FormField
                                control={form.control}
                                name="skills"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Skills</FormLabel>
                                        <FormControl>
                                            <div className="flex flex-col gap-2">
                                                <ul className="flex flex-wrap gap-2 empty:hidden">
                                                    {skills.map(
                                                        (skill, index) => (
                                                            <li key={index}>
                                                                <Button
                                                                    size="sm"
                                                                    type="button"
                                                                    variant="secondary"
                                                                >
                                                                    {skill}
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
                                                        )
                                                    )}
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
                                                        const newSkills = value
                                                            .split(",")
                                                            .map((tag) =>
                                                                tag.trim()
                                                            )
                                                            .filter(Boolean);
                                                        setSkills(newSkills);
                                                    }}
                                                />
                                            </div>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="experience"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Experience (years)</FormLabel>
                                    <FormControl>
                                        <Input type="number" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="completed_projects"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Completed Projects</FormLabel>
                                    <FormControl>
                                        <Input type="number" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="happy_clients"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Happy clients</FormLabel>
                                    <FormControl>
                                        <Input type="number" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="location"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Location</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="P.O. Box 123 ABC"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Phone</FormLabel>
                                    <FormControl>
                                        <Input type="number" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input type="email" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="sm:col-span-2">
                            <FormField
                                control={form.control}
                                name="about_short"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>About Short</FormLabel>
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
                        </div>

                        <div className="sm:col-span-2">
                            <FormField
                                control={form.control}
                                name="about_long"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>About Long</FormLabel>
                                        <FormControl>
                                            {/* <Textarea
                                            placeholder="Lorem ipsum"
                                            {...field}
                                        /> */}
                                            <TipTap
                                                description={field.name}
                                                content={field.value}
                                                onChange={field.onChange}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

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

export default SettingsForm;
