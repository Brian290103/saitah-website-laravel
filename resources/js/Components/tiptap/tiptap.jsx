import {
    BubbleMenu,
    EditorContent,
    EditorProvider,
    FloatingMenu,
    useEditor,
} from "@tiptap/react";

import BulletList from "@tiptap/extension-bullet-list";
import CodeBlock from "@tiptap/extension-code-block";
import EmbedScript from "./EmbedScript";
import Highlight from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";
import ListItem from "@tiptap/extension-list-item";
import { Menubar } from "../ui/menubar";
import { MenubarComponent } from "./menubar-component";
import StarterKit from "@tiptap/starter-kit";
import { Heading as TipTapHeading } from "@tiptap/extension-heading";
import { Toggle } from "../ui/toggle";
import Toolbar from "./toolbar";
import Underline from "@tiptap/extension-underline";

// define your extension array
const TipTap = ({ description, onChange, content }) => {
    console.log(content);
    const editor = useEditor({
        extensions: [
            StarterKit.configure({}),
            Underline,
            CodeBlock,
            Image,
            EmbedScript,
        ],
        content: content ? content : "",
        editorProps: {
            attributes: {
                class: "prose dark:prose-invert  max-w-full  leading-  prose-sms rounded-md border min-h-[150px] w-full border-input bg-background px-3 py-2 text-sm ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
            },
        },
        onUpdate({ editor }) {
            onChange(editor.getHTML());
            console.log(editor.getHTML());
        },
    });
    return (
        <div className="flex flex-col justify-stretch gap-2">
            {/* <MenubarComponent editor={editor} /> */}
            <Toolbar editor={editor} />
            <EditorContent editor={editor} />
        </div>
    );
};

export default TipTap;
