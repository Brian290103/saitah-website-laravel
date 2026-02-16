import React, { useEffect, useState } from "react";
import { Loader, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Head, Link, router } from "@inertiajs/react";

import { zodResolver } from "@hookform/resolvers/zod";

const contactSchema = z.object({
    name: z
        .string({ required_error: "Name is required" })
        .min(3, { message: "Must be 3 or more characters long" }),
    email: z
        .string({ required_error: "Email is required" })
        .email({ message: "Enter a valid Email" })
        .min(5, { message: "Must be 5 or more characters long" }),
    message: z
        .string({ required_error: "Message is required" })
        .min(5, { message: "Must be 5 or more characters long" }),
    subject: z
        .string({ required_error: "Subject is required" })
        .min(3, { message: "Must be 3 or more characters long" }),
});

const ContactForm = () => {
    const [loading, setLoading] = useState(false);

    // 1. Define your form.
    const form = useForm({
        resolver: zodResolver(contactSchema),
        defaultValues: {
            name: "",
            email: "",
            subject: "",
            message: "",
        },
    });

    // 2. Define a submit handler.
    async function onSubmit(values) {
        console.log(values);
    }

    return (
        <div className=" w-full">
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-6 w-full"
                >
                    <div className="grid lg:grid-cols-2 gap-3 w-full">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    {/* <FormLabel>Name</FormLabel> */}
                                    <FormControl>
                                        <Input
                                            disabled={loading}
                                            placeholder="Your Name"
                                            {...field}
                                        />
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
                                    {/* <FormLabel>Email</FormLabel> */}
                                    <FormControl>
                                        <Input
                                            disabled={loading}
                                            type="email"
                                            placeholder="Your Email"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>

                    <FormField
                        control={form.control}
                        name="subject"
                        render={({ field }) => (
                            <FormItem>
                                {/* <FormLabel>Subject</FormLabel> */}
                                <FormControl>
                                    <Input
                                        disabled={loading}
                                        placeholder="Your Subject"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                            <FormItem>
                                {/* <FormLabel>Message</FormLabel> */}
                                <FormControl>
                                    <Textarea
                                        rows={10}
                                        placeholder={"Your Message"}
                                        disabled={loading}
                                        {...field}
                                    ></Textarea>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <div className="flex justify-end">
                        <Button type="submit" disabled={loading}>
                            {loading ? (
                                <>
                                    Submitting
                                    <Loader className="w-4 h-4 ms-2" />
                                </>
                            ) : (
                                <>
                                    Submit
                                    <Send className="w-4 text-white h-4 ms-2" />
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    );
};

export default ContactForm;
