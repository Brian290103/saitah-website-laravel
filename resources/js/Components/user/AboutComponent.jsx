import React from "react";
import { ArrowRight, BadgeCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import DownloadCV from "./DownloadCV";
import TipTapView from "@/components/tiptap/tiptap-view";
import { Link, usePage } from "@inertiajs/react";

const AboutComponent = () => {
    return (
        <div className="mx-auto max-w-7xl p-2">
            <div className="">
                {route().current("welcome") && (
                    <div className="flex w-full items-center justify-center py-10">
                        <h2 className="font-stalemate text-6xl font-semibold text-primary">
                            About Me
                        </h2>
                    </div>
                )}

                {route().current("welcome") ? (
                    <p className="mx-auto max-w-7xl text-center md:text-lg">
                        Hello, I'm Brian Saitabau, a passionate and versatile
                        software developer from Kenya. With a diverse skill set
                        encompassing various programming languages such as C,
                        C++, Java, Python, PHP, HTML, CSS, and JavaScript, I
                        specialize in crafting dynamic websites, intuitive
                        software solutions, Android applications, and desktop
                        applications. Proficient in database management systems
                        including MySQL, MongoDB, and SQLite for Android, I
                        thrive on leveraging frameworks like Bootstrap,
                        Tailwind, ShadCN-UI, Laravel, React, and Next.js to
                        deliver robust and innovative solutions. My recently
                        launched website serves as a testament to my expertise,
                        featuring pages ranging from the Home, About, Contact,
                        Projects, Resume, to a vibrant Blog section.
                    </p>
                ) : (
                    <div className="">
                        <TipTapView
                            content={usePage().props.settings.about_long}
                        />
                    </div>
                )}

                <div className="flex items-center justify-center pt-10">
                    <ul className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-3 md:grid-cols-3">
                        <li className="">
                            <Card>
                                <CardContent className="py-4 shadow-sm">
                                    <div className="flex flex-col items-center gap-2">
                                        <BadgeCheck />
                                        <h2 className="text-xl">Experience</h2>
                                        <span className="text-muted-foreground">
                                            {
                                                usePage().props.settings
                                                    .experience
                                            }{" "}
                                            Years
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>
                        </li>

                        <li className="">
                            <Card>
                                <CardContent className="py-4 shadow-sm">
                                    <div className="flex flex-col items-center gap-2">
                                        <BadgeCheck />
                                        <h2 className="text-xl">Completed</h2>
                                        <span className="text-muted-foreground">
                                            {
                                                usePage().props.settings
                                                    .completed_projects
                                            }{" "}
                                            Projects
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>
                        </li>

                        <li className="">
                            <Card>
                                <CardContent className="py-4 shadow-sm">
                                    <div className="flex flex-col items-center gap-2">
                                        <BadgeCheck />
                                        <h2 className="text-xl">Clients</h2>
                                        <span className="text-muted-foreground">
                                            {
                                                usePage().props.settings
                                                    .happy_clients
                                            }{" "}
                                            Happy Client
                                        </span>
                                    </div>
                                </CardContent>
                            </Card>
                        </li>
                    </ul>
                </div>
                <div className="flex items-center justify-center gap-2 pt-5">
                    <DownloadCV />
                    <Link href={route("contact")}>
                        <Button size="lg">
                            Hire Me <ArrowRight className="ms-2 h-4 w-4" />
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default AboutComponent;
