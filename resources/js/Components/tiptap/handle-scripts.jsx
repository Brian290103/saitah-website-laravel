import { useCallback, useState } from "react";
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

import { IconScript } from "@tabler/icons-react";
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
import {
    BubbleMenu,
    EditorContent,
    EditorProvider,
    FloatingMenu,
    useEditor,
} from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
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
import { Input } from "../ui/input";
import { Toggle } from "../ui/toggle";

const HandleScripts = ({ editor }) => {
    if (!editor) {
        return null;
    }
    const [url, setUrl] = useState(
        `https://gist.github.com/Brian290103/f7c77883ac5afa0cb3939330d2961e17.js`
    );

    const addImage = useCallback(() => {
        if (url !== "") {
            editor.chain().focus().setEmbedScript(url).run();
            console.log(editor.chain().focus());
            // setUrl("");
        }
    }, [editor]);
    return (
        <div className="flex items-center gap-2">
            <Dialog>
                <DialogTrigger asChild>
                    <Button type="button" size="icon" variant="ghost">
                        <IconScript className="h-4 w-4" />
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add Script</DialogTitle>
                        <DialogDescription>Add the url url</DialogDescription>
                    </DialogHeader>
                    <Input required value={url} placeholder="https://" />

                    <DialogFooter>
                        <DialogClose>
                            <Button onClick={addImage}>Add Script</Button>
                        </DialogClose>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default HandleScripts;
