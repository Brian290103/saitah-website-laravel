import { Mail, Pin } from "lucide-react";

import { IconBrandWhatsapp } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import ContactForm from "@/Components/user/ContactForm";
import Header from "@/Components/user/Header";
import Services from "@/Components/user/Services";
import FrontEndLayout from "@/Layouts/FrontEndLayout";
import { usePage } from "@inertiajs/react";

export default function Contact({ auth, laravelVersion, phpVersion }) {
    console.log(usePage().props.settings);
    return (
        <FrontEndLayout head={"About"}>
            <div className="">
                <Header title="Contact" />
                <Services />

                <div className="mx-auto max-w-7xl p-2">
                    <div className="hidden w-full items-center justify-center py-10">
                        <h1 className="text-5xl">Get In Touch</h1>
                    </div>

                    <div className="grid w-full grid-cols-1 items-center justify-center gap-3 py-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
                        <Card className="order-2 w-full md:order-1 lg:col-span-2">
                            <CardContent className="">
                                <CardHeader>
                                    <CardTitle>Get In Touch</CardTitle>
                                    <CardDescription>
                                        For great results
                                    </CardDescription>
                                </CardHeader>
                                <ContactForm />
                            </CardContent>
                        </Card>

                        <div className="order-1 flex h-full flex-col items-center gap-5 md:order-2">
                            <div className="w-full max-w-[500px]">
                                <Card>
                                    <CardContent className="py-4">
                                        <div className="flex items-center gap-3">
                                            <Button size="icon">
                                                <Pin className="h-4 w-4" />
                                            </Button>
                                            <div className="">
                                                <h1 className="text-xl">
                                                    Address
                                                </h1>
                                                <span className="">
                                                    {
                                                        usePage().props.settings
                                                            .location
                                                    }
                                                </span>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>

                            <div className="w-full max-w-[500px]">
                                <Card>
                                    <CardContent className="py-4">
                                        <div className="flex items-center gap-3">
                                            <Button size="icon">
                                                <IconBrandWhatsapp className="h-4 w-4" />
                                            </Button>
                                            <div className="">
                                                <h1 className="text-xl">
                                                    Phone
                                                </h1>
                                                <a
                                                    href={`tel:+${
                                                        usePage().props.settings
                                                            .phone
                                                    }`}
                                                    className="duration-300 hover:text-primary"
                                                >
                                                    +
                                                    {
                                                        usePage().props.settings
                                                            .phone
                                                    }
                                                </a>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                            <div className="w-full max-w-[500px]">
                                <Card>
                                    <CardContent className="py-4">
                                        <div className="flex items-center gap-3">
                                            <Button size="icon">
                                                <Mail className="h-4 w-4" />
                                            </Button>
                                            <div className="">
                                                <h1 className="text-xl">
                                                    Email
                                                </h1>
                                                <a
                                                    href={`tel:+${
                                                        usePage().props.settings
                                                            .email
                                                    }`}
                                                    className="duration-300 hover:text-primary"
                                                >
                                                    {
                                                        usePage().props.settings
                                                            .email
                                                    }
                                                </a>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </FrontEndLayout>
    );
}
