import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CirclePlus, Ellipsis } from "lucide-react";
import { Head, Link, usePage } from "@inertiajs/react";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import ProjectsComponent, {
    ProjectsCard,
} from "@/Components/user/ProjectsComponent";

import AboutComponent from "@/Components/user/AboutComponent";
import { Button } from "@/components/ui/button";
import FrontEndLayout from "@/Layouts/FrontEndLayout";
import Header from "@/Components/user/Header";
import Hero from "@/Components/user/Hero";
import { ProjectsList } from "@/data/projects-list";
import ResumeTimeline from "@/Components/user/ResumeTimeline";
import { Separator } from "@/components/ui/separator";
import Services from "@/Components/user/Services";
import { SocialMediaLinks } from "@/data/social-media-links";
import { TechStack } from "@/data/tech-stack";
import { Toggle } from "@/components/ui/toggle";
import { useState } from "react";

export default function Projects({}) {
    const [filter, setFilter] = useState("*");

    const filteredList =
        filter !== "*"
            ? usePage().props.projects.data.filter(
                  (project) => project.project_category_id === filter
              )
            : usePage().props.projects.data;
    return (
        <FrontEndLayout head={"About"}>
            <div className="">
                <Header
                    title="My Projects"
                    subtitle={`pg: ${usePage().props.projects.current_page}`}
                />

                <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 p-2">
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
                    <AnimatePresence>
                        <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                            {filteredList.map((item, index) => (
                                <motion.div className="" key={index}>
                                    <ProjectsCard data={item} />
                                </motion.div>
                            ))}
                        </div>
                    </AnimatePresence>
                </div>

                <div className="flex flex-col items-center justify-center py-10">
                    <Pagination>
                        <PaginationContent>
                            <div className="flex flex-wrap items-center justify-center gap-2">
                                {usePage().props.projects.links.map(
                                    (item, index) => (
                                        <>
                                            {item.label ===
                                            `&laquo; Previous` ? (
                                                <PaginationItem>
                                                    <PaginationPrevious
                                                        href={item.url}
                                                    />
                                                </PaginationItem>
                                            ) : item.label ===
                                              `Next &raquo;` ? (
                                                <PaginationItem>
                                                    <PaginationNext
                                                        href={item.url}
                                                    />
                                                </PaginationItem>
                                            ) : (
                                                <PaginationItem>
                                                    <PaginationLink
                                                        href={item.url}
                                                        isActive={item.active}
                                                    >
                                                        {item.label}
                                                    </PaginationLink>
                                                </PaginationItem>
                                            )}
                                        </>
                                    )
                                )}
                            </div>
                        </PaginationContent>
                    </Pagination>
                </div>
            </div>
        </FrontEndLayout>
    );
}
