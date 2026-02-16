import { icons } from "lucide-react";

export const SidebarLinks = [
    {
        id: 1,
        title: "Dashboard",
        link: "admin.dashboard",
        icon: icons.LayoutGrid,
        altLinks: ["admin.dashboard"],
    },
    {
        id: 2,
        title: "Media Library",
        link: "admin.media",
        icon: icons.GalleryHorizontal,
        altLinks: ["admin.media", "admin.media.folder"],
    },
    { id: 0, title: "Separator" },
    {
        id: 3,
        title: "Resume",
        icon: icons.Clock,
        link: "admin.resume",
        altLinks: ["admin.resume"],
    },
    {
        id: 4,
        title: "Services",
        icon: icons.Workflow,
        link: "admin.service",
        altLinks: ["admin.service"],
    },
    { id: 0, title: "Separator" },
    {
        id: 5,
        title: "Projects",
        icon: icons.Layers,
        link: "admin.project",
        altLinks: ["admin.project"],
    },
    {
        id: 6,
        title: "Blog",
        icon: icons.Newspaper,
        link: "admin.blog",
        altLinks: ["admin.blog"],
    },
    {
        id: 7,
        title: "Testimonies",
        icon: icons.Users,
        link: "admin.testimony",
        altLinks: ["admin.testimony"],
    },
    {
        id: 8,
        title: "Social",
        icon: icons.Facebook,
        link: "admin.social",
        altLinks: ["admin.social"],
    },
    {
        id: 9,
        title: "Pages",
        icon: icons.Book,
        link: "admin.pages",
        altLinks: ["admin.pages"],
    },
];
