<?php

namespace Database\Factories;

use App\Models\Media;
use App\Models\ProjectCategory;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Project>
 */
class ProjectFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {

        $images = [
            '/uploads/01.jpeg',
            '/uploads/02.jpeg',
            '/uploads/03.jpeg',
            '/uploads/04.jpeg',
            '/uploads/05.jpeg',
            '/uploads/06.jpeg',
            '/uploads/07.jpeg',
            '/uploads/08.jpeg',
            '/uploads/09.jpeg',
        ];
        return [
            'title' => $this->faker->sentence(),
            'subtitle' => $this->faker->paragraph(2),
            'description' => "{\"time\":1722647844208,\"blocks\":[{\"id\":\"Xtpcagnej7\",\"type\":\"paragraph\",\"data\":{\"text\":\"In this article, I\\u2019m gonna show you how you can set up <a href=\\\"https:\\\\\/\\\\\/editorjs.org\\\">Editor.js<\\\\\/a> In your <a href=\\\"https:\\\\\/\\\\\/nextjs.com\\\">Next.js<\\\\\/a> project. I\\u2019ve faced some problems adding Editor.js with Next.js. With the help of StackOverflow &amp; GitHub, I\\u2019ve figured out how to implement it. This is gonna be my complete guide of Editor js with Next.js.\"}},{\"id\":\"WJncPIukHg\",\"type\":\"image\",\"data\":{\"caption\":\"An Image of next js and editor js\",\"withBorder\":false,\"withBackground\":false,\"stretched\":false,\"file\":{\"url\":\"\\\\\/uploads\\\\\/user\\\\\/548445d5-f6bf-4313-b05b-3b0083d84016.jpg\"}}},{\"id\":\"XxPWOGD7Hn\",\"type\":\"paragraph\",\"data\":{\"text\":\"For those who don\\u2019t know about Editor.js, It\\u2019s block styled editor. You can read about it <a href=\\\"https:\\\\\/\\\\\/nextjs.com\\\">here<\\\\\/a>.\"}},{\"id\":\"tKwziuGK32\",\"type\":\"paragraph\",\"data\":{\"text\":\"<b>Prerequisites<\\\\\/b>:\"}},{\"id\":\"k7VzAY1HXW\",\"type\":\"list\",\"data\":{\"style\":\"unordered\",\"items\":[\"Basic Understanding of React.js &amp; Next.js\"]}},{\"id\":\"wcxtJJxGCq\",\"type\":\"paragraph\",\"data\":{\"text\":\"<b>Step 1: Install Editor.js &amp; plugins<\\\\\/b>\"}},{\"id\":\"5dGnLH7ySX\",\"type\":\"paragraph\",\"data\":{\"text\":\"Install the package via NPM or Yarn\"}},{\"id\":\"GMZTALpxkg\",\"type\":\"code\",\"data\":{\"code\":\"npm i @editorjs\\\\\/editorjs react-editor-js@1.10.0 \\u2014 save\\n\\nor\\n\\nyarn add @editorjs\\\\\/editorj react-editor-js@1.10.0\"}},{\"id\":\"QAvksYDDk6\",\"type\":\"paragraph\",\"data\":{\"text\":\"<b>Step 2: Configure &amp; Tools Installation<\\\\\/b>\"}},{\"id\":\"yHFonu0LUA\",\"type\":\"paragraph\",\"data\":{\"text\":\"Each block of Editor.js is provided by a Plugin. By default, Editor.js comes with only a paragraph block. Probably you want to use several Block Tools that should be installed and connected.\"}},{\"id\":\"3f3bIJuELq\",\"type\":\"paragraph\",\"data\":{\"text\":\"In this project, we need these plugins, head over to the GitHub page, and install the plugins.\"}},{\"id\":\"tBKRbFmg4o\",\"type\":\"list\",\"data\":{\"style\":\"ordered\",\"items\":[\"Header\",\"Checklist\",\"COde\",\"Delimiter\",\"Embed\",\"Image\",\"Inline-Code\",\"Link\",\"List\",\"Quote\",\"Simple-Image\"]}},{\"id\":\"epXFQAXzlq\",\"type\":\"paragraph\",\"data\":{\"text\":\"You can find other plugin tools <a href=\\\"https:\\\\\/\\\\\/editorjs.org\\\">here<\\\\\/a>.\"}},{\"id\":\"gmbh07DbJN\",\"type\":\"paragraph\",\"data\":{\"text\":\"Okay, now that everything sets up. Let\\u2019s do some coding\\u2026\"}},{\"id\":\"DX0TfIoJwA\",\"type\":\"paragraph\",\"data\":{\"text\":\"<b>Step 3: Custom Editor Component<\\\\\/b>\"}},{\"id\":\"LcC9ydvP-l\",\"type\":\"paragraph\",\"data\":{\"text\":\"Create a component name CustomEditor &amp; Paste these codes.\"}},{\"id\":\"CiAHrh0tmc\",\"type\":\"paragraph\",\"data\":{\"text\":\"In this component, we are gonna configure Editor.js &amp; plugins. Here we are receiving three props data, imageArray &amp; handleInstance. So what are they doing?\"}},{\"id\":\"yGf_FeRPKu\",\"type\":\"list\",\"data\":{\"style\":\"unordered\",\"items\":[\"data - This will show the saved data in Editor.js.\",\"imageArray - After uploading the image to the server we will get the URL and pass it in this props. This will keep track of the total uploaded images. When we remove an image from the editor it should remove from the server too right. This array will make sure we delete unused images. We will later see how this works.<br>\",\"handleInstance - This is an instance of Editor.js with that we can get data from the editor and save it.<br>\"]}},{\"id\":\"6OBvvsIhIx\",\"type\":\"code\",\"data\":{\"code\":\"import EditorJs from \\\"react-editor-js\\\";\\nimport CheckList from \\\"@editorjs\\\\\/checklist\\\";\\nimport CodeBox from \\\"@bomdi\\\\\/codebox\\\";\\nimport Delimiter from \\\"@editorjs\\\\\/delimiter\\\";\\nimport Embed from \\\"@editorjs\\\\\/embed\\\";\\nimport Image from \\\"@editorjs\\\\\/image\\\";\\nimport InlineCode from \\\"@editorjs\\\\\/inline-code\\\";\\nimport LinkTool from \\\"@editorjs\\\\\/link\\\";\\nimport List from \\\"@editorjs\\\\\/list\\\";\\nimport Quote from \\\"@editorjs\\\\\/quote\\\";\\nimport SimpleImage from \\\"@editorjs\\\\\/simple-image\\\";\\nimport Header from \\\"@editorjs\\\\\/header\\\"\\n\\nimport API from \\\"..\\\\\/api\\\\\/image\\\" \\\\\/\\\\\/ Your server url\\n\\nconst CustomEditor = ({data, imageArray, handleInstance}) => {\\n    const EDITOR_JS_TOOLS = {\\n        embed: Embed,\\n        header: Header,\\n        list: List,\\n        codeBox: CodeBox,\\n        linkTool: LinkTool,\\n        image: {\\n            class: Image,\\n            config: {\\n                uploader: {\\n                    uploadByFile(file) {\\n                        let formData = new FormData();\\n                        formData.append(\\\"images\\\", file);\\n                        \\\\\/\\\\\/ send image to server\\n                        return API.imageUpload(formData).then((res) => {\\n                            \\\\\/\\\\\/ get the uploaded image path, pushing image path to image array\\n                            imageArray.push(res.data.data)\\n                            return {\\n                                success: 1,\\n                                file: {\\n                                    url: res.data.data\\n                                }\\n                            }\\n                        })\\n                    }\\n                }\\n            }\\n        },\\n        quote: Quote,\\n        checklist: CheckList,\\n        delimiter: Delimiter,\\n        inlineCode: InlineCode,\\n        simpleImage: SimpleImage\\n    }\\n\\n    \\\\\/\\\\\/ Editor.js This will show block editor in component\\n    \\\\\/\\\\\/ pass EDITOR_JS_TOOLS in tools props to configure tools with editor.js\\n    return <EditorJs instanceRef={(instance) => handleInstance(instance)}\\n                     tools={EDITOR_JS_TOOLS} data={data}\\n                     placeholder={`Write from here...`}\\\\\/>\\n}\\n\\n \\\\\/\\\\\/ Return the CustomEditor to use by other components.                    \\n                     \\nexport default CustomEditor\"}},{\"id\":\"_bGC1NYs-X\",\"type\":\"delimiter\",\"data\":[]},{\"id\":\"TKAbTAVHxM\",\"type\":\"paragraph\",\"data\":{\"text\":\"Thanks for reading this article. I know it\\u2019s a little complicated. It will be helpful for those who face some problem adding Editor.js with Next.js. If you have any questions regarding it you can ask here. I hope this article will help you to add Editor.js with Next.js.\"}},{\"id\":\"uKB_wfV_6O\",\"type\":\"delimiter\",\"data\":[]}],\"version\":\"2.30.2\"}",
            'project_category_id' => ProjectCategory::factory(),
            'media_id' => Media::factory(),
            'is_published' => 1,
            'link' => $this->faker->url(),
            'slug' => $this->faker->slug(),
        ];
    }
}
