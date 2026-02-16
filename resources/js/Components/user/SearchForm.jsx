import React, { useState } from "react";
import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { router } from "@inertiajs/react";

const SearchForm = () => {
    const [query, setQuery] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        // window.location.href = `/blog/search/article?query=${query}`;
        router.visit(`/blog/search/article?query=${query}`);
    };

    return (
        <form className="flex flex-row gap-2 pt-4" onSubmit={handleSubmit}>
            <Input
                placeholder="Lorem ipsum"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                required
            />
            <div className="">
                <Button type="submit">
                    <Search className="h-4 w-4" />
                </Button>
            </div>
        </form>
    );
};

export default SearchForm;
