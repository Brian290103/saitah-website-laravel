import "highlight.js/styles/github.css";

import React, { useEffect } from "react";

import CodeRenderer from "./CodeRenderer";
import Output from "editorjs-react-renderer";
import hljs from "highlight.js";

// const Output =
//     (async () => (await import("editorjs-react-renderer")).default,
//     { ssr: false });
const renderers = { code: CodeRenderer };
const style = {
    paragraph: {
        fontSize: "0.875rem",
        lineHeight: "1.2rem",
    },
};

const EditorOutput = ({ content }) => {
    useEffect(() => {
        hljs.highlightAll();
    }, []);

    return (
        <div className="prose prose-base max-w-full text-black dark:prose-invert sm:prose-base md:prose-lg dark:bg-background dark:text-white">
            <Output
                className="bg-transparent text-sm"
                renderers={renderers}
                data={JSON.parse(content)}
            />
        </div>
    );
};

export default EditorOutput;
