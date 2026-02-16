import React, { useCallback, useState } from "react";
import { DownloadCloud, Trash } from "lucide-react";
import { useDropzone } from "react-dropzone";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";

export default function DropzoneUpload({ fetchData }) {
    const [progress, setProgress] = React.useState(0);
    const [loading, setLoading] = React.useState(false);

    const [files, setFiles] = useState([]);
    const [isDragging, setIsDragging] = useState(false);

    const onUploadProgress = (progressEvent) => {
        const progressPercentage = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
        );
        setProgress(progressPercentage);
    };

    const onDrop = useCallback((acceptedFiles) => {
        // Create an array of file objects with additional details
        const newFiles = acceptedFiles.map((file) =>
            Object.assign(file, {
                preview: URL.createObjectURL(file),
            })
        );

        // Update the state with the new files (including all files)
        setFiles((prevFiles) => [...prevFiles, ...newFiles]);
        setIsDragging(false); // Reset dragging state after files are dropped
    }, []);

    const removeFile = (index) => {
        // Remove the file from the array and update the state
        const newFiles = [...files];
        newFiles.splice(index, 1);
        setFiles(newFiles);
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        onDragEnter: () => setIsDragging(true),
        onDragLeave: () => setIsDragging(false),
    });

    const downloadFiles = async () => {
        try {
            // Prepare FormData to include files
            const formData = new FormData();
            files.forEach((file) => {
                formData.append("files[]", file);
            });

            // console.log(files);

            // Make Axios request to your server
            const response = await axios.post("/admin/media/store", formData, {
                onUploadProgress: onUploadProgress,
            });

            toast("Admin Dashboard: Message", {
                description: response.data.message,
                action: {
                    label: response.data.success ? "Success" : "Failed",
                    onClick: () => {},
                },
            });

            await fetchData();

            console.log(response.data); // Log the response from the server
        } catch (error) {
            console.error("Error downloading files:", error);
        } finally {
            setLoading(false);
            setProgress(0);
        }
    };

    return (
        <div className="mx-auto w-full p-4">
            <div
                {...getRootProps()}
                className={`dropzone ${
                    isDragging ? "border-4" : "border-2"
                } border-dashed p-8 text-center rounded-md cursor-pointer min-h-[100px] flex justify-center items-center`}
            >
                <input {...getInputProps()} />
                {isDragActive ? (
                    <p className="font-semibold text-gray-600">
                        Drop the files here ...
                    </p>
                ) : (
                    <p className="font-semibold text-gray-600">
                        Drag 'n' drop some files here, or click to select files
                    </p>
                )}
            </div>
            {files.length > 0 && (
                <div className="file-preview mt-4">
                    <h4 className="mb-2 text-lg font-semibold">
                        Selected Files:
                    </h4>
                    <ul className="max-h-[150px] overflow-y-auto">
                        {files.map((file, index) => (
                            <li
                                key={index}
                                className={`flex items-center justify-between rounded-md bg-gray-100 p-2 mb-2 ${
                                    file.size > 2 * 1024 * 1024
                                        ? "bg-red-100"
                                        : ""
                                }`}
                            >
                                <div className="flex items-center space-x-2">
                                    <img
                                        src={file.preview}
                                        alt={file.name}
                                        className="h-8 w-8 rounded object-cover"
                                    />
                                    <div>
                                        <p className="text-gray-700">
                                            {file.name}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            {file.size} bytes
                                        </p>
                                    </div>
                                </div>
                                <Button
                                    variant="destructive"
                                    size="sm"
                                    onClick={() => removeFile(index)}
                                    className=""
                                >
                                    <Trash className="h-4 w-4" />
                                </Button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {files.length != 0 && (
                <div className="my-2 flex flex-col gap-2">
                    <DialogClose asChild>
                        <Button onClick={downloadFiles}>
                            <DownloadCloud className="me-2 h-4 w-4" />
                            Download
                        </Button>
                    </DialogClose>

                    <Progress value={progress} className="w-full" />
                </div>
            )}
        </div>
    );
}
