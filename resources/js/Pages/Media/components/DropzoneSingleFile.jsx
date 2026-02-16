import React, { useCallback, useState } from "react";

import { Loader2 } from "lucide-react";
import { SyncLoader } from "react-spinners";
import { useDropzone } from "react-dropzone";

const DropZoneSingleFile = ({ setSelectedImage, form }) => {
    const [uploading, setUploading] = useState(false);

    // Dropzone
    const [isDragging, setIsDragging] = useState(false);

    const onDrop = useCallback(
        async (acceptedFiles) => {
            // Accept only the first file
            const selectedFile = acceptedFiles?.[0] ?? undefined;
            setUploading(true);

            // console.log(selectedFile)

            // Check if a file is selected
            if (selectedFile) {
                try {
                    // Create FormData
                    const formData = new FormData();
                    formData.append("file", selectedFile);

                    // Make a POST request to upload the file
                    const response = await axios.post(
                        "/admin/media/upload",
                        formData
                    );
                    // console.log("Response")
                    // console.log(response.data.url)
                    // Check if upload was successful and get the image URL from the response
                    if (response.status === 200) {
                        // Update the selected image URL
                        // setSelectedImage(response.data.url);
                        const fullUrl = response.data.url;
                        const relativeUrl = fullUrl.replace(
                            /^https?:\/\/[^/]+/,
                            ""
                        );

                        // console.log("Hello relative url", relativeUrl);

                        setSelectedImage && setSelectedImage(relativeUrl);
                        // Set the file value in the form
                        form && form.setValue("image", relativeUrl);
                    } else {
                        // Handle upload failure
                        console.error("File upload failed");
                    }
                } catch (error) {
                    // Handle upload error
                    // console.error('Error uploading file:', error);
                    console.error("Error uploading file");
                } finally {
                    setUploading(false);
                }
            }
        },
        [form]
    );

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        onDragEnter: () => setIsDragging(true),
        onDragLeave: () => setIsDragging(false),
        maxFiles: 1, // Limit to a single file
        acceptedFiles: ".jpeg,.jpg,.png,.gif",
    });

    return (
        <div>
            <div
                {...getRootProps()}
                className={`dropzone ${
                    isDragging ? "border-4" : "border-2"
                } border-dashed p-8 text-center flex-col rounded-md cursor-pointer min-h-[100px] flex justify-center items-center`}
            >
                {uploading && (
                    <div className="flex w-full items-center justify-center p-5">
                        {/* <SyncLoader color="#FF8500" /> */}
                        <Loader2 className="animate-spin" />
                    </div>
                )}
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
        </div>
    );
};

export default DropZoneSingleFile;
