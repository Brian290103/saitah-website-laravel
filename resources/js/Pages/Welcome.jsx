import { Head, Link, usePage } from "@inertiajs/react";

import AboutComponent from "@/Components/user/AboutComponent";
import BlogsComponent from "@/Components/user/BlogsComponent";
import { Button } from "@/components/ui/button";
import FrontEndLayout from "@/Layouts/FrontEndLayout";
import Hero from "@/Components/user/Hero";
import ProjectsComponent from "@/Components/user/ProjectsComponent";
import ResumeTimeline from "@/Components/user/ResumeTimeline";
import { Separator } from "@/components/ui/separator";
import Services from "@/Components/user/Services";
import { SocialMediaLinks } from "@/data/social-media-links";
import { TechStack } from "@/data/tech-stack";

export default function Welcome({ auth, laravelVersion, phpVersion }) {
    console.log(usePage().props.settings);
    return (
        <FrontEndLayout head={"Welcome"}>
            <div className="grid grid-cols-1 gap-10">
                <Hero />
                <AboutComponent />
                <Services />
                <ResumeTimeline />
                <ProjectsComponent />
                <BlogsComponent />
            </div>
        </FrontEndLayout>
    );
}
