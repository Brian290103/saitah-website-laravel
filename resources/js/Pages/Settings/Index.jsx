import React, { useEffect, useState } from "react";

import SettingsForm from "./components/SettingsForm";
import { usePage } from "@inertiajs/react";
import BackendLayout from "../Admin/Components/BackendLayout";

export default function Index({ settings, title = "Settings" }) {
    const [open, setOpen] = useState(false);
    return (
        <BackendLayout title={title}>
            <div className="flex flex-wrap items-center justify-between gap-5 py-3">
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    {title}
                </h2>

                <ul className="flex flex-wrap items-center gap-2">
                    <li className=""></li>
                    <li className=""></li>
                </ul>
            </div>

            <div className="grid grid-cols-1 gap-5">
                <article className="flex flex-col gap-3">
                    <SettingsForm data={usePage().props.settings} />
                </article>
            </div>
        </BackendLayout>
    );
}
