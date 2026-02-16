import React, { useEffect, useState } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import DataTable from "../table/DataTable";
import { Columns } from "../table/Columns";

export default function FileManager() {
    const [data, setData] = useState();

    const fetchData = async () => {
        try {
            const { data } = await axios.get("media/get");

            setData(data.files);
        } catch (error) {
            console.error("Error fetching media:", error);
        }
    };

    useEffect(() => {
        fetchData();
    }, [setData]);

    return (
        <div>
            {!data ? (
                <Skeleton className="min-h-[400px] w-full rounded-md" />
            ) : (
                <DataTable columns={Columns} data={data} />
            )}
        </div>
    );
}
