import { Node } from "@tiptap/core";

const EmbedScript = Node.create({
    name: "embedScript",

    group: "block",

    content: "inline*",

    parseHTML() {
        return [
            {
                tag: "script[src]",
            },
        ];
    },

    renderHTML({ HTMLAttributes }) {
        return ["script", HTMLAttributes, 0];
    },

    addAttributes() {
        return {
            src: {
                default: null,
                parseHTML: (element) => element.getAttribute("src"),
            },
        };
    },

    addCommands() {
        return {
            setEmbedScript:
                (src) =>
                ({ commands }) => {
                    return commands.insertContent({
                        type: this.name,
                        attrs: { src },
                    });
                },
        };
    },
});

export default EmbedScript;
