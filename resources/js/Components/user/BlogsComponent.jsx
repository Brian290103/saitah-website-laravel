import { ArrowRight, ChevronRight, Expand } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Link, usePage } from "@inertiajs/react";

import { Button } from "@/components/ui/button";
import { ProjectsList } from "@/data/projects-list";
import React from "react";

export const BlogCard = ({ data }) => {
    return (
        <Link href={route("article", data.id)} className="group cursor-pointer">
            <Card className="border-none">
                <CardContent className="p-0 shadow-none">
                    <div className="flex flex-col gap-5">
                        <div className="relative overflow-hidden rounded-t-md">
                            <img
                                src={data.media.url}
                                alt={data.media.alt}
                                className="h-52 w-full rounded-t-md object-cover duration-300 group-hover:scale-105"
                            />
                        </div>

                        <div className="rounded-b-xl border-b-2 border-l-2 border-r-2 border-t-0 border-dotted border-b-transparent border-l-transparent border-r-transparent p-3 duration-300 group-hover:border-b-slate-900 group-hover:border-l-slate-900 group-hover:border-r-slate-900">
                            <h1 className="text-lg font-semibold duration-300 group-hover:text-primary">
                                {data.title}
                            </h1>
                            <p className="">{data.subtitle}</p>

                            <div className="flex w-full items-center justify-end pt-2">
                                <Button variant="link">
                                    Read More
                                    <ArrowRight className="ms-2 h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
};

const BlogsComponent = () => {
    return (
        <div className="mx-auto w-full max-w-7xl p-2">
            <div className="">
                <div className="flex w-full items-center justify-center py-10">
                    <h1 className="font-stalemate text-6xl font-semibold text-primary">
                        From the Blog
                    </h1>{" "}
                </div>

                <ul className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                    {usePage().props.blogs.map((item, index) => (
                        <li className="" key={index}>
                            <BlogCard data={item} />
                        </li>
                    ))}
                </ul>

                <div className="flex items-center justify-center pt-10">
                    <Button asChild>
                        <Link href="blog">
                            View More
                            <ArrowRight className="ms-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default BlogsComponent;
