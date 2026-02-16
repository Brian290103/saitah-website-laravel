import "react-vertical-timeline-component/style.min.css";

import {
    Asterisk,
    Factory,
    GraduationCap,
    SchoolIcon,
    StarIcon,
    WorkflowIcon,
} from "lucide-react";
import {
    VerticalTimeline,
    VerticalTimelineElement,
} from "react-vertical-timeline-component";

import React from "react";
import { usePage } from "@inertiajs/react";
import { iconList } from "@/data/icons-list";

const Timeline = [
    {
        id: 1,
        title: "Bsc. Information Technology",
        subtitle: "Kaimosi Friends University",
        description:
            "Pursuing a degree in Information Technology with a focus on software development, networking, and database management.",
        date: "2021 - present",
        icon: GraduationCap,
    },
    {
        id: 2,
        title: "Industrial Attachment",
        subtitle: "Kaimosi Friends University",
        description:
            "Gained practical experience in IT operations and support during 3 months industrial attachment at  Kaimosi Friends University.",
        date: "2023",
        icon: Factory,
    },
    {
        id: 3,
        title: "Networking Master Class",
        subtitle: "Wentzo - Kenya",
        description:
            "Completed an intensive master class on advanced networking techniques and practices.",
        date: "2024",
        icon: Asterisk,
    },
    {
        id: 4,
        title: "Internship",
        subtitle: "Maasai Mara University",
        description:
            "Gained practical experience in IT operations and support during an internship at Maasai Mara University.",
        date: "2024",
        icon: WorkflowIcon,
    },
];

const ResumeTimeline = () => {
    return (
        <div className="mx-auto max-w-7xl p-2">
            <div className="">
                <div className="flex w-full items-center justify-center py-10">
                    <h2 className="font-stalemate text-6xl font-semibold text-primary">
                        Resume
                    </h2>{" "}
                </div>

                <VerticalTimeline>
                    {usePage().props.resume.map(
                        (
                            { title, subtitle, date, icon, description: desc },
                            index
                        ) => {
                            const Icon = iconList.find(
                                (ic) => ic.name === icon
                            ).icon;
                            return (
                                <VerticalTimelineElement
                                    key={index}
                                    className="vertical-timeline-element--work"
                                    contentStyle={{
                                        background: "#f3f4f6",
                                        color: "#000",
                                        boxShadow: "none",
                                        border: "1px solid rgba(0,0,0,0.05)",
                                        textAlign: "left",
                                        padding: "1.3rem 2rem",
                                    }}
                                    contentArrowStyle={{
                                        borderRight: "0.4rem solid  #9ca3af",
                                    }}
                                    date={date}
                                    iconStyle={{
                                        background: "#f3f4f6",
                                        color: "#000",
                                    }}
                                    icon={<Icon />}
                                >
                                    <h3 className="text-xl font-semibold capitalize">
                                        {title}
                                    </h3>
                                    <h4 className="!mt-0 text-lg font-normal">
                                        {subtitle}
                                    </h4>
                                    <p className="!mt-1 !font-normal text-gray-700">
                                        {desc}
                                    </p>
                                </VerticalTimelineElement>
                            );
                        }
                    )}
                </VerticalTimeline>
            </div>
        </div>
    );
};

export default ResumeTimeline;
