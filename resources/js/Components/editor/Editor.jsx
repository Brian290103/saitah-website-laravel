import "./styles.css";
import "highlight.js/styles/github-dark.css";

import { useCallback, useEffect, useRef, useState } from "react";

import EditorJS from "@editorjs/editorjs";
import TextareaAutosize from "react-textarea-autosize";
import { getRandomNumber } from "@/lib/utils";
import hljs from "highlight.js";

export const Editor = ({ saveData, content }) => {
    useEffect(() => {
        hljs.highlightAll();
    }, []);

    const [isMounted, setIsMounted] = useState(false);
    const ref = useRef(null);
    console.log("Content", content && content);
    const editorId = useRef(`editor-${getRandomNumber()}`).current;

    const initializeEditor = useCallback(async () => {
        const EditorJS = (await import("@editorjs/editorjs")).default;
        const Header = (await import("@editorjs/header")).default;
        const Embed = (await import("@editorjs/embed")).default;
        const Table = (await import("@editorjs/table")).default;
        const Checklist = (await import("@editorjs/checklist")).default;
        const List = (await import("@editorjs/list")).default;
        const Code = (await import("@editorjs/code")).default;
        const LinkTool = (await import("@editorjs/link")).default;
        const InlineCode = (await import("@editorjs/inline-code")).default;
        const ImageTool = (await import("@editorjs/image")).default;
        const Quote = (await import("@editorjs/quote")).default;
        const Delimiter = (await import("@editorjs/delimiter")).default;
        const Alert = (await import("editorjs-alert")).default;
        // const Header = (await import("editorjs-header-with-alignment")).default;
        // const Paragraph = (await import("editorjs-paragraph-with-alignment"))
        //     .default;
        const ToggleBlock = (await import("editorjs-toggle-block")).default;

        if (!ref.current) {
            const editor = new EditorJS({
                holder: editorId,
                onReady() {
                    ref.current = editor;
                },
                onChange: async () => {
                    let content = await editor.saver.save();
                    // console.log(content);
                    saveData(content);
                },
                placeholder: "Type here to write your post...",
                inlineToolbar: true,
                data: { blocks: content ? content.blocks : [] },
                tools: {
                    header: {
                        class: Header,
                        config: {
                            placeholder: "Enter a header",
                            levels: [1, 2, 3, 4, 5, 6],
                            defaultLevel: 3,
                        },
                    },
                    linkTool: {
                        class: LinkTool,
                        config: {
                            endpoint: "/meta",
                        },
                    },
                    toggle: {
                        class: ToggleBlock,
                        inlineToolbar: true,
                    },
                    list: List,
                    checklist: {
                        class: Checklist,
                        inlineToolbar: true,
                    },
                    // paragraph: {
                    //     class: Paragraph,
                    //     inlineToolbar: true,
                    // },
                    code: Code,
                    inlineCode: InlineCode,
                    table: Table,
                    quote: Quote,
                    alert: Alert,
                    delimiter: Delimiter,
                    embed: {
                        class: Embed,
                        config: {
                            services: {
                                youtube: true,
                                facebook: true,
                                instagram: true,
                                twitter: true,
                                twitch: true,
                                miro: true,
                                vimeo: true,
                                gfycat: true,
                                imgur: true,
                                vine: true,
                                aarat: true,
                                coub: true,
                                codepen: true,
                                pinterest: true,
                                github: true,
                            },
                        },
                    },

                    image: {
                        class: ImageTool,
                        config: {
                            uploader: {
                                async uploadByFile(file) {
                                    const formData = new FormData();
                                    formData.append("file", file);

                                    // Make a POST request to upload the file
                                    const response = await axios.post(
                                        "/admin/media/upload",
                                        formData
                                    );

                                    return {
                                        success: 1,
                                        file: {
                                            url: response.data.url.replace(
                                                /^https?:\/\/[^/]+/,
                                                ""
                                            ),
                                        },
                                    };
                                },
                            },
                        },
                    },
                },
            });
        }

        console.log(ref.current && (await ref.current.save));
    }, []);

    useEffect(() => {
        if (window !== "undefined") {
            setIsMounted(true);
        }
    }, []);

    useEffect(() => {
        const init = async () => {
            await initializeEditor();
        };

        if (isMounted) {
            setTimeout(() => {
                init();
            }, 100); // Adding a slight delay to ensure the DOM is fully rendered

            return () => {
                ref.current?.destroy();
                ref.current = undefined;
            };
        }
    }, [isMounted, initializeEditor]);

    if (!isMounted) {
        return null;
    }

    return (
        <div className="w-full rounded-lg border bg-background p-4">
            <div className="prose prose-stone max-w-full dark:prose-invert">
                <div id={`${editorId}`} className="min-h-[500px]" />
            </div>
        </div>
    );
};
