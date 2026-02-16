import { ArrowRight, ArrowUp, CirclePlus, Ellipsis } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { dateRange, monthDayFormatter } from "@/lib/utils";

import AboutComponent from "@/Components/user/AboutComponent";
import AnimationRenderer from "@/components/animation";
import { BlogList } from "@/data/blog-list";
import { Button } from "@/components/ui/button";
import FrontEndLayout from "@/Layouts/FrontEndLayout";
import Header from "@/Components/user/Header";
import Hero from "@/Components/user/Hero";
import { Input } from "@/components/ui/input";
import { ProjectsList } from "@/data/projects-list";
import ResumeTimeline from "@/Components/user/ResumeTimeline";
import SearchForm from "@/Components/user/SearchForm";
import { Separator } from "@/components/ui/separator";
import Services from "@/Components/user/Services";
import { SocialMediaLinks } from "@/data/social-media-links";
import { TechStack } from "@/data/tech-stack";

export default function Blog() {
    console.log(usePage().props.blogs);
    return (
        <FrontEndLayout head={"Blog"}>
            <div className="">
                {route().current("blog.search") ? (
                    <Header title={`Searh: ${usePage().props.query}`} />
                ) : (
                    <Header
                        title="Blog"
                        subtitle={`pg: ${usePage().props.blogs.current_page}`}
                    />
                )}

                <div className="mx-auto grid max-w-6xl grid-cols-1 gap-3 p-2 lg:grid-cols-2 xl:grid-cols-3">
                    {/* COLUMN 1 */}
                    <div className="xl:col-span-2">
                        {usePage().props.blogs.data.length === 0 && (
                            <AnimationRenderer id={2} />
                        )}

                        <div className="grid grid-cols-1 gap-5">
                            {usePage().props.blogs.data.map((item, index) => {
                                return (
                                    <Link
                                        href={route("article", item.id)}
                                        key={index}
                                        className="group"
                                    >
                                        <Card className="border-none">
                                            <CardContent className="rounded-xl p-0 shadow-md">
                                                <div className="relative">
                                                    <div className="h-[200px] w-full overflow-hidden rounded-t-xl sm:h-[300px] md:h-[400px]">
                                                        <img
                                                            src={item.media.url}
                                                            alt={item.media.alt}
                                                            className="h-full w-full rounded-t-md object-cover duration-300 group-hover:scale-150"
                                                        />
                                                    </div>

                                                    <div className="absolute -bottom-10 left-5 duration-300 sm:-bottom-14 sm:left-10">
                                                        <div className="relative flex h-24 w-24 flex-col items-center justify-center rounded-xl bg-primary text-white duration-300 group-hover:rotate-45 md:h-32 md:w-32">
                                                            <h1 className="text-2xl">
                                                                {
                                                                    monthDayFormatter(
                                                                        item.created_at
                                                                    ).day
                                                                }
                                                            </h1>
                                                            <span className="text-lg">
                                                                {
                                                                    monthDayFormatter(
                                                                        item.created_at
                                                                    ).month
                                                                }
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="px-5 pb-5 pt-12 sm:pt-16 md:pt-20">
                                                    <h1 className="mb-2 text-base font-semibold duration-300 group-hover:text-primary sm:text-xl">
                                                        {item.title}
                                                    </h1>
                                                    <p className="text-sm text-muted-foreground duration-300 group-hover:text-foreground sm:text-base">
                                                        {item.subtitle}
                                                    </p>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </Link>
                                );
                            })}
                        </div>

                        <div className="flex flex-col items-center justify-center py-10">
                            <Pagination>
                                <PaginationContent>
                                    <div className="flex flex-wrap items-center justify-center gap-2">
                                        {usePage().props.blogs.links.map(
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
                                                                isActive={
                                                                    item.active
                                                                }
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

                    {/* COLUMN 2 */}

                    <div className="">
                        <div className="mx-auto flex w-full max-w-[500px] flex-col gap-5 md:sticky md:top-24">
                            <div className="sticky top-20">
                                <Card>
                                    <CardHeader className="">
                                        <CardTitle>Search Here</CardTitle>
                                    </CardHeader>
                                    <CardContent className="px-3">
                                        {/* <div className="flex flex-col gap-3">
                                            <Input
                                                placeholder={"Search Here"}
                                            />
                                            <Button>Search</Button>
                                        </div> */}
                                        <SearchForm />
                                    </CardContent>
                                </Card>{" "}
                            </div>
                            <Card>
                                <CardContent className="px-3">
                                    <CardHeader>
                                        <CardTitle>Recent Posts</CardTitle>
                                    </CardHeader>
                                    <div className="flex flex-col gap-3">
                                        {usePage().props.otherPosts.map(
                                            (item, index) => {
                                                return (
                                                    <Link
                                                        href={route(
                                                            "article",
                                                            item.id
                                                        )}
                                                        className="group"
                                                        key={index}
                                                    >
                                                        <div className="flex w-full gap-2">
                                                            <div className="h-24 w-36 overflow-hidden rounded-md">
                                                                <img
                                                                    src={
                                                                        item
                                                                            .media
                                                                            .url
                                                                    }
                                                                    alt={
                                                                        item
                                                                            .media
                                                                            .alt
                                                                    }
                                                                    className="h-full w-full rounded-md object-cover duration-300 group-hover:scale-150"
                                                                />
                                                            </div>

                                                            <div className="flex w-full flex-col justify-center text-sm">
                                                                <h1 className="w-full font-semibold duration-300 group-hover:text-primary">
                                                                    {item.title}
                                                                </h1>

                                                                <span className="mt-3 text-muted-foreground">
                                                                    {dateRange(
                                                                        item.created_at
                                                                    )}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </Link>
                                                );
                                            }
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </FrontEndLayout>
    );
}
