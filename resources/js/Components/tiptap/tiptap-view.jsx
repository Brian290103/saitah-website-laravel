import React from "react";
import { common, createLowlight } from "lowlight";

import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import Image from "@tiptap/extension-image";
import Underline from "@tiptap/extension-underline";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import EmbedScript from "./EmbedScript";

import "highlight.js/styles/github.css";

const TipTapView = ({ content }) => {
    console.log("content", content);
    const editor = useEditor({
        extensions: [
            StarterKit.configure({ codeBlock: false }), // Disable default codeBlock
            Underline,
            Image,
            EmbedScript,
            CodeBlockLowlight.configure({
                lowlight: createLowlight(common),
            }),
        ],
        content: content || "",
        editorProps: {
            attributes: {
                class: "overflow-x-hidden dark:bg-background max-w-full leading-normal prose dark:prose-invert prose-sm w-full text-base",
            },
        },
        editable: false,
    });
    return (
        <div className="flex flex-col justify-stretch gap-2">
            <EditorContent editor={editor} />
        </div>
    );
};

export default TipTapView;
