import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import React from "react";
import { usePage } from "@inertiajs/react";

const DownloadCV = () => {
    return (
        <a href={usePage().props.settings.cv} target="_blank">
            <Button variant="outline" size="lg">
                Download CV <Download className="ms-2 h-4 w-4 animate-bounce" />
            </Button>
        </a>
    );
};

export default DownloadCV;
