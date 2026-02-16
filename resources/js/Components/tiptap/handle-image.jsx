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
import {
    BubbleMenu,
    EditorContent,
    EditorProvider,
    FloatingMenu,
    useEditor,
} from "@tiptap/react";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "../ui/dialog";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCallback, useState } from "react";

import BulletList from "@tiptap/extension-bullet-list";
import { Button } from "@/components/ui/button";
import { Input } from "../ui/input";
import SelectSheet from "@/Pages/Media/components/SelectSheet";
import StarterKit from "@tiptap/starter-kit";
import { Heading as TipTapHeading } from "@tiptap/extension-heading";
import { Toggle } from "../ui/toggle";

const HandleImage = ({ editor }) => {
    if (!editor) {
        return null;
    }
    const [url, setUrl] = useState("");

    const addImage = useCallback(() => {
        if (url !== "") {
            editor.chain().focus().setImage({ src: url }).run();
            setUrl("");
        }
    }, [editor]);
    return (
        <div className="flex items-center gap-2">
            <Dialog>
                <DialogTrigger asChild>
                    <Button type="button" size="icon" variant="ghost">
                        <ImagePlus className="h-4 w-4" />
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add Image</DialogTitle>
                        <DialogDescription>Add the image URL</DialogDescription>
                    </DialogHeader>
                    <Input required value={url} placeholder="image url" />

                    <DialogFooter>
                        <SelectSheet setValue={setUrl} />{" "}
                        <DialogClose>
                            <Button onClick={addImage}>Add Image</Button>
                        </DialogClose>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default HandleImage;
