import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@inertiajs/react";
import React from "react";

const Banner = () => {
    return (
        <section>
            <div className="flex min-h-[400px] w-full flex-col items-center justify-center gap-5 bg-primary p-5">
                <img src="/waving-hand.png" alt="" className="w-20" />
                <h2 className="text-center text-3xl text-white md:text-5xl">
                    Iam Available for Freelancing
                </h2>
                <Button variant="secondary" size="lg" asChild>
                    <Link href={route("contact")}>
                        {" "}
                        Hire Me <ArrowRight className="ms-2 h-4 w-4" />
                    </Link>
                </Button>
            </div>
        </section>
    );
};

export default Banner;
