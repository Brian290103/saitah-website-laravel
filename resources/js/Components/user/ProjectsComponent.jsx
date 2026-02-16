import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronRight, Expand, ExternalLink } from "lucide-react";

import AnimationRenderer from "@/components/animation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Toggle } from "@/components/ui/toggle";
import { ProjectsList } from "@/data/projects-list";
import { Link, usePage } from "@inertiajs/react";

// import AnimationRenderer from "@/Pages/Components/animations";
export const ProjectsCard = ({ data }) => {
    return (
        <div className="group">
            <Card className="border-none">
                <CardContent className="p-0 shadow-none">
                    <div className="flex flex-col">
                        <a
                            target="_blank"
                            href={route("projects")}
                            className="relative overflow-hidden rounded-t-md"
                        >
                            <img
                                src={data.media.url}
                                alt={data.media.alt}
                                className="h-52 w-full rounded-t-md object-cover duration-300 group-hover:scale-150"
                            />

                            <div className="absolute left-0 top-0 z-40 flex h-full w-full scale-0 cursor-pointer items-center justify-center rounded-t-md bg-black/10 ring-0 duration-300 group-hover:scale-100">
                                <Button
                                    size={"icon"}
                                    variant="outline"
                                    className="scale-0 duration-300 group-hover:scale-100"
                                >
                                    <ExternalLink className="h-4 w-4" />
                                </Button>
                            </div>
                        </a>

                        <div className="rounded-b-xl border-b-2 border-l-2 border-r-2 border-t-0 border-dotted border-b-transparent border-l-transparent border-r-transparent p-3 duration-300 group-hover:border-b-slate-900 group-hover:border-l-slate-900 group-hover:border-r-slate-900">
                            <h2 className="text-lg font-semibold">
                                {data.title}
                            </h2>
                            <p className="">{data.subtitle}</p>

                            <div className="flex w-full items-center justify-end pt-2">
                                <Link href={route("project", data.id)}>
                                    <Button variant="link">
                                        Read More
                                        <ArrowRight className="ms-2 h-4 w-4" />
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

const ProjectsComponent = () => {
    const [filter, setFilter] = useState("*");

    const filteredList =
        filter !== "*"
            ? usePage().props.projects.filter(
                  (project) => project.project_category_id === filter
              )
            : usePage().props.projects;

    return (
        <div className="mx-auto w-full max-w-7xl p-2">
            <div className="w-full">
                <div className="mb-5 flex w-full flex-col items-center justify-between gap-5 pb-5 pt-10">
                    <h2 className="font-stalemate text-6xl font-semibold text-primary">
                        Latest Projects
                    </h2>{" "}
                    <ul className="flex flex-wrap items-center justify-center gap-2">
                        <li className="">
                            <Toggle
                                pressed={filter === "*"}
                                onPressedChange={() => setFilter("*")}
                                variant="outline"
                            >
                                All
                            </Toggle>
                        </li>
                        {usePage().props.projectCategories.map(
                            ({ slug, title, id }, index) => {
                                return (
                                    <li key={index} className="">
                                        <Toggle
                                            pressed={filter === id}
                                            onPressedChange={() =>
                                                setFilter(id)
                                            }
                                            variant="outline"
                                        >
                                            {title}
                                        </Toggle>
                                    </li>
                                );
                            }
                        )}
                    </ul>
                </div>

                <AnimatePresence>
                    <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredList.map((item, index) => (
                            <motion.div
                                layout
                                initial={{ transform: "scale(0)" }}
                                animate={{ transform: "scale(1)" }}
                                exit={{ transform: "scale(0)" }}
                                className=""
                                key={index}
                            >
                                <ProjectsCard data={item} />
                            </motion.div>
                        ))}
                    </div>
                </AnimatePresence>
                {filteredList.length === 0 && <AnimationRenderer id={2} />}

                <div className="flex items-center justify-center pt-10">
                    <Link href={route("projects")}>
                        <Button>
                            View More
                            <ArrowRight className="ms-2 h-4 w-4" />
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProjectsComponent;
