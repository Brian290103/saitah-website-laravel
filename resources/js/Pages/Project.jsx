import { ArrowRight, CirclePlus, Ellipsis, ExternalLink } from "lucide-react";
import { Head, Link, usePage } from "@inertiajs/react";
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
import EditorOutput from "@/components/editor/EditorOutput";
import { dateFormatter, dateRange } from "@/lib/utils";

export default function Project({ auth, laravelVersion, phpVersion }) {
    const { project } = usePage().props;
    console.log(project);
    return (
        <FrontEndLayout head={"My Project"}>
            <div className="md:pt-24">
                <section className="mx-auto grid w-full max-w-5xl grid-cols-1 p-2">
                    <article className="flex flex-col gap-5 md:col-span-2">
                        <img
                            src={project.media.url}
                            alt={project.media.alt}
                            className=""
                        />
                        <div className="flex w-full flex-wrap items-center justify-between gap-2">
                            <span className="text-sm">
                                {dateFormatter(project.created_at)}
                            </span>
                            <a target="_blank" href={project.link} className="">
                                <Button>
                                    Launch Preview
                                    <ExternalLink className="ms-2 h-4 w-4" />
                                </Button>
                            </a>
                        </div>

                        <Separator />

                        <div className="flex flex-col items-center justify-center gap-2">
                            <h2 className="text-center text-xl font-semibold md:text-2xl">
                                {project.title}
                            </h2>
                            <p className="sm:text-lg">{project.subtitle}</p>
                        </div>
                        <div className="">
                            <EditorOutput content={project.description} />
                        </div>
                    </article>
                    {/* <article className=""></article> */}
                </section>
                {/* <Header title={project.title} /> */}

                {/* <div className="mx-auto max-w-7xl p-2">
                    <ul className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                        {ProjectsList.map((item, index) => (
                            <li className="" key={index}>
                                <ProjectsCard data={item} />
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex items-center justify-center pt-10">
                    <Button size="lg">
                        Load More
                        <CirclePlus className="ms-2 h-4 w-4" />
                    </Button>
                </div> */}
            </div>
        </FrontEndLayout>
    );
}
