import React, { useState, useEffect } from "react";

function UploadForms({ uploadedFiles, setUploadedFiles, fileInputRef, clearPreview }) {
  const [fileDetails, setFileDetails] = useState([]); // Updated to handle multiple files
  const [progress, setProgress] = useState({}); // Track progress for each file
  const [isUploading, setIsUploading] = useState(false); // Track upload status
  const [isDragOver, setIsDragOver] = useState(false); // Track drag over state

  // Effect to handle clearing preview when clearPreview is true
  useEffect(() => {
    if (clearPreview) {
      resetUploadState();
    }
  }, [clearPreview]);

  const processFiles = (files) => {
    const existingFileNames = fileDetails.map((file) => file.fileName); // Get the names of already uploaded files

    const newFiles = files
      .filter((file) => !existingFileNames.includes(file.name)) // Filter out files that are already uploaded
      .map((file) => {
        const fileName = file.name;
        const fileType = file.type;
        let fileSize = file.size / 1024; // Convert to KB initially
        let sizeLabel = "KB";
        if (fileSize > 1024) {
          fileSize = (fileSize / 1024).toFixed(1); // Convert to MB, rounded to 1 decimal place
          sizeLabel = "MB";
        } else {
          fileSize = fileSize.toFixed(1); // Keep in KB, rounded to 1 decimal place
        }

        let icon = null;
        let bgColor = "";
        if (fileType === "application/pdf") {
          icon = "/assets/ProcessBuilder/PdfIcon.png";
          bgColor = "bg-[#FFEEEE]"; // Red background for PDF
        } else if (
          fileType ===
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        ) {
          icon = "/assets/ProcessBuilder/docxIcon.png";
          bgColor = "bg-[#E9F5FF]"; // Blue background for DOCX
        }

        return { fileName, fileSize, sizeLabel, icon, bgColor, id: Date.now() }; // Generate unique ID for each file
      });

    if (newFiles.length > 0) {
      setFileDetails((prevDetails) => [...prevDetails, ...newFiles]);
      setIsUploading(true); // Start uploading

      // Simulate file upload progress
      newFiles.forEach((file) => {
        let progressValue = 0;
        const interval = setInterval(() => {
          progressValue += 1;
          if (progressValue > 100) {
            clearInterval(interval);
            setIsUploading(false); // Upload complete
            setUploadedFiles((prev) => [...prev, file]); // Add file to uploaded files
          } else {
            setProgress((prevProgress) => ({
              ...prevProgress,
              [file.fileName]: progressValue,
            }));
          }
        }, 50);
      });
    } else {
      alert("The file is already uploaded.");
    }
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files); // Handle multiple files
    processFiles(files);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files); // Handle dropped files
    processFiles(files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleRemoveFile = (fileName, e) => {
    e.stopPropagation(); // Prevent event propagation
    e.preventDefault(); // Prevent default action

    // Remove the selected file from the state
    setFileDetails(fileDetails.filter((file) => file.fileName !== fileName));

    // Remove progress for the deleted file
    setProgress((prevProgress) => {
      const updatedProgress = { ...prevProgress };
      delete updatedProgress[fileName];
      return updatedProgress;
    });

    // If no files remain, reset upload state
    if (fileDetails.length === 1) {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const resetUploadState = () => {
    setFileDetails([]); // Reset file details
    setProgress({}); // Reset progress
    setIsUploading(false); // Reset uploading state
    if (fileInputRef.current) {
      fileInputRef.current.value = ""; // Resetting the file input
    }
  };

  return (
    <div className="mb-5">
      <div
        id="uploadArea"
        className={`relative upload-area py-8 px-4 border border-dashed border-[#C7C7C7] rounded-[10px] flex items-center justify-center gap-3 flex-col ${
          isUploading ? "opacity-60" : "opacity-100"
        } ${isDragOver ? "bg-[#f0f8ff]" : ""}`} // Optional drag-over styling
        onDragOver={handleDragOver}
        onDragEnter={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {fileDetails.length === 0 &&  (
          <div className="upload-area__header">
            <img
              src="/assets/ProcessBuilder/UploadFile.png"
              alt="Upload File Icon"
            />
          </div>
        )}

        <label
          htmlFor="fileInput"
          id="dropZoon"
          className={`w-full h-full flex flex-col ${
            fileDetails.length === 0
              ? "items-center justify-center"
              : "items-start justify-start"
          }`}
        >
          {fileDetails.length > 0 ? (
            <div className="file-preview grid grid-cols-5 gap-4">
              {fileDetails.map((file, index) => (
                <div
                  key={file.id}
                  className={`${file.bgColor} p-3 flex flex-col justify-center items-center relative`}
                >
                  <div className="flex flex-col items-center justify-center gap-1">
                    <img
                      className="w-[56px] h-[60px] object-contain"
                      src={file.icon}
                      alt={file.fileName}
                    />
                    <span className="text-[#535353] text-xs ">
                      {file.fileSize} {file.sizeLabel}
                    </span>
                  </div>
                  <div>
                    <h4
                      style={{ wordBreak: "break-word" }}
                      className="text-[13px] font-medium text-center"
                    >
                      {file.fileName}
                    </h4>
                  </div>

                  {/* Circular Progress Around Close Icon */}
                  <div className="absolute top-1.5 right-1.5">
                    <div
                      className="circular-progress"
                      style={{
                        "--progress-deg": `${
                          progress[file.fileName] * 3.6
                        }deg`,
                      }}
                    >
                      <div className="progress"></div>
                      <div className="icon-wrapper">
                        <div
                          className="close-icon"
                          onClick={(e) => handleRemoveFile(file.fileName, e)}
                        >
                          <img
                            className="h-2.5 w-2.5 object-contain"
                            src="/assets/ProcessBuilder/CloseFileIcon.png"
                            alt="Close Icon"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <span className="drop-zoon__icon">
                <i className="bx bxs-file-image"></i>
              </span>
              <p className="drop-zoon__paragraph">
                Drop files here or click to upload.
              </p>
            </>
          )}

          {fileDetails.length === 0 && (
            <input
              type="file"
              multiple
              id="fileInput"
              ref={fileInputRef} // Add ref to the file input field
              accept=".docx,.pdf"
              className="opacity-0 absolute h-[150px] top-0 w-full cursor-pointer"
              onChange={handleFileChange}
            />
          )}
        </label>
      </div>
    </div>
  );
}

export default UploadForms;
