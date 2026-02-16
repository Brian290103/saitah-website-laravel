import { Head, Link } from "@inertiajs/react";

import AboutComponent from "@/Components/user/AboutComponent";
import { Button } from "@/components/ui/button";
import FrontEndLayout from "@/Layouts/FrontEndLayout";
import Header from "@/Components/user/Header";
import Hero from "@/Components/user/Hero";
import ProjectsComponent from "@/Components/user/ProjectsComponent";
import ResumeTimeline from "@/Components/user/ResumeTimeline";
import { Separator } from "@/components/ui/separator";
import Services from "@/Components/user/Services";
import { SocialMediaLinks } from "@/data/social-media-links";
import { TechStack } from "@/data/tech-stack";

export default function About({ auth, laravelVersion, phpVersion }) {
    return (
        <FrontEndLayout head={"About"}>
            <div className="">
                <Header title="About Me" />
                <AboutComponent />
                <ResumeTimeline />
            </div>
        </FrontEndLayout>
    );
}
