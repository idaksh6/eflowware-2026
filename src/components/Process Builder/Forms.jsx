import React, { useState, useRef, useEffect } from "react";
import UploadForms from "./UploadForms";
import DownloadedForms from "./DownloadedForms";

function Forms() {
  const [uploadedFiles, setUploadedFiles] = useState([]); // To store uploaded files
  const [downloadedFiles, setDownloadedFiles] = useState([]); // To store files in the downloaded section
  const [isUploading, setIsUploading] = useState(false); // Track if any file is uploading
  const [clearPreview, setClearPreview] = useState(false); // Track to clear preview after update
  const fileInputRef = useRef(null); // Ref to reset the file input field

  // Effect to reset the clearPreview state after it clears the preview
  useEffect(() => {
    if (clearPreview) {
      setClearPreview(false); // Reset the clearPreview state after the preview is cleared
    }
  }, [clearPreview]);

  const handleUpdate = () => {
    if (uploadedFiles.length > 0 && !isUploading) {
      // Move uploaded files to downloaded section
      setDownloadedFiles([...downloadedFiles, ...uploadedFiles]);

      // Clear the uploaded files and reset the preview
      setUploadedFiles([]); // Clear the uploaded files after moving
      setClearPreview(true); // Trigger clear preview in UploadForms

      // Reset the file input field
      if (fileInputRef.current) {
        fileInputRef.current.value = ""; // Resetting the file input
      }
    }
  };

  return (
    <>
      <UploadForms
        uploadedFiles={uploadedFiles}
        setUploadedFiles={setUploadedFiles}
        isUploading={isUploading}
        setIsUploading={setIsUploading} // Pass the uploading state
        fileInputRef={fileInputRef} // Pass the ref to UploadForms
        clearPreview={clearPreview} // Pass clearPreview state
      />
      <div className="pt-5 flex justify-end ">
        <button
          className={`py-1.5 px-9 text-base font-medium rounded-[5px] ${
            isUploading || uploadedFiles.length === 0
              ? "bg-[#DEDEDE] opacity-60 cursor-not-allowed" // Disable button with low opacity
              : "bg-[#DEDEDE] cursor-pointer"
          }`}
          disabled={isUploading || uploadedFiles.length === 0} // Disable while uploading
          onClick={handleUpdate}
        >
          Update
        </button>
      </div>
      <DownloadedForms downloadedFiles={downloadedFiles} />
    </>
  );
}

export default Forms;
