import React, { useEffect, useState } from "react";

import BackendLayout from "../Admin/Components/BackendLayout";
import SimpleTable from "./table/SimpleTable";

export default function Index({ allCategories, pages, title = "Pages" }) {
    const [open, setOpen] = useState(false);
    console.log(pages);
    return (
        <BackendLayout title={title}>
            <div className="flex flex-wrap items-center justify-between gap-5 py-3">
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    {title}
                </h2>

                <ul className="flex flex-wrap items-center gap-2">
                    <li className=""></li>
                </ul>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <article className="flex flex-col gap-3">
                    <SimpleTable />
                </article>
            </div>
        </BackendLayout>
    );
}
