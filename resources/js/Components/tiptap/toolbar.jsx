import {
    Bold,
    ChevronDown,
    Code,
    Code2,
    Heading1,
    Heading2,
    Heading3,
    Heading4,
    Heading5,
    Heading6,
    ImagePlus,
    Italic,
    List,
    ListOrdered,
    Redo,
    Strikethrough,
    Table,
    Underline,
    Undo,
    WandSparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import SelectSheet from "@/Pages/Media/components/SelectSheet";
import BulletList from "@tiptap/extension-bullet-list";
import { Heading as TipTapHeading } from "@tiptap/extension-heading";
import ListItem from "@tiptap/extension-list-item";
import {
    BubbleMenu,
    EditorContent,
    EditorProvider,
    FloatingMenu,
    useEditor,
} from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import HandleImage from "./handle-image";
import HandleScripts from "./handle-scripts";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Toggle } from "../ui/toggle";

const Toolbar = ({ editor }) => {
    if (!editor) {
        return null;
    }

    return (
        <div className="mb-2 flex flex-wrap items-center gap-3 rounded-md border border-input bg-transparent p-1">
            <div className="hidden">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                            <WandSparkles className="h-4 w-4" />
                            <ChevronDown className="ms-2 h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start">
                        <DropdownMenuLabel>Styles</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <div className="flex items-center gap-2">
                            <DropdownMenuItem>
                                <Toggle
                                    size="sm"
                                    pressed={editor.isActive("heading", {
                                        level: 1,
                                    })}
                                    onPressedChange={() =>
                                        editor
                                            .chain()
                                            .focus()
                                            .toggleHeading({ level: 1 })
                                            .run()
                                    }
                                >
                                    <Heading1 className="h-4 w-4" />
                                </Toggle>
                            </DropdownMenuItem>

                            <DropdownMenuItem>
                                <Toggle
                                    size="sm"
                                    pressed={editor.isActive("heading", {
                                        level: 2,
                                    })}
                                    onPressedChange={() =>
                                        editor
                                            .chain()
                                            .focus()
                                            .toggleHeading({ level: 2 })
                                            .run()
                                    }
                                >
                                    <Heading2 className="h-4 w-4" />
                                </Toggle>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <Toggle
                                    size="sm"
                                    pressed={editor.isActive("heading", {
                                        level: 3,
                                    })}
                                    onPressedChange={() =>
                                        editor
                                            .chain()
                                            .focus()
                                            .toggleHeading({ level: 3 })
                                            .run()
                                    }
                                >
                                    <Heading3 className="h-4 w-4" />
                                </Toggle>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <Toggle
                                    size="sm"
                                    pressed={editor.isActive("heading", {
                                        level: 4,
                                    })}
                                    onPressedChange={() =>
                                        editor
                                            .chain()
                                            .focus()
                                            .toggleHeading({ level: 4 })
                                            .run()
                                    }
                                >
                                    <Heading4 className="h-4 w-4" />
                                </Toggle>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <Toggle
                                    size="sm"
                                    pressed={editor.isActive("heading", {
                                        level: 5,
                                    })}
                                    onPressedChange={() =>
                                        editor
                                            .chain()
                                            .focus()
                                            .toggleHeading({ level: 5 })
                                            .run()
                                    }
                                >
                                    <Heading5 className="h-4 w-4" />
                                </Toggle>
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                                <Toggle
                                    size="sm"
                                    pressed={editor.isActive("heading", {
                                        level: 6,
                                    })}
                                    onPressedChange={() =>
                                        editor
                                            .chain()
                                            .focus()
                                            .toggleHeading({ level: 6 })
                                            .run()
                                    }
                                >
                                    <Heading6 className="h-4 w-4" />
                                </Toggle>
                            </DropdownMenuItem>
                        </div>
                        <div className="flex items-center gap-2">
                            {/* <DropdownMenuItem>
                            <Toggle
                                size="sm"
                                pressed={editor.isActive("strike")}
                                onPressedChange={() =>
                                    editor.chain().focus().toggleStrike().run()
                                }
                            >
                                <Strikethrough className="h-4 w-4" />
                            </Toggle>
                        </DropdownMenuItem> */}

                            {/* <DropdownMenuItem>
                            <Toggle
                                size="sm"
                                pressed={editor.isActive("codeBlock")}
                                onPressedChange={() =>
                                    editor
                                        .chain()
                                        .focus()
                                        .toggleCodeBlock()
                                        .run()
                                }
                            >
                                <Code2 className="h-4 w-4" />
                            </Toggle>
                        </DropdownMenuItem> */}
                        </div>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            <div className="flex items-center gap-2">
                <Toggle
                    size="sm"
                    pressed={editor.isActive("heading", {
                        level: 3,
                    })}
                    onPressedChange={() =>
                        editor.chain().focus().toggleHeading({ level: 3 }).run()
                    }
                >
                    <Heading3 className="h-4 w-4" />
                </Toggle>
                <Toggle
                    size="sm"
                    pressed={editor.isActive("bold")}
                    onPressedChange={() =>
                        editor.chain().focus().toggleBold().run()
                    }
                >
                    <Bold className="h-4 w-4" />
                </Toggle>
                <Toggle
                    size="sm"
                    pressed={editor.isActive("italic")}
                    onPressedChange={() =>
                        editor.chain().focus().toggleItalic().run()
                    }
                >
                    <Italic className="h-4 w-4" />
                </Toggle>
                <Toggle
                    size="sm"
                    pressed={editor.isActive("underline")}
                    onPressedChange={() =>
                        editor.chain().focus().toggleUnderline().run()
                    }
                >
                    <Underline className="h-4 w-4" />
                </Toggle>
            </div>

            <div className="flex items-center gap-2">
                <Toggle
                    size="sm"
                    pressed={editor.isActive("bulletList")}
                    onPressedChange={() =>
                        editor.chain().focus().toggleBulletList().run()
                    }
                >
                    <List className="h-4 w-4" />
                </Toggle>
                <Toggle
                    size="sm"
                    pressed={editor.isActive("orderedList")}
                    onPressedChange={() =>
                        editor.chain().focus().toggleOrderedList().run()
                    }
                >
                    <ListOrdered className="h-4 w-4" />
                </Toggle>
            </div>

            {/* <HandleImage editor={editor} /> */}
            {/* <HandleScripts editor={editor} /> */}
        </div>
    );
};

export default Toolbar;
