import React from "react";

function DownloadedForms({ downloadedFiles }) {
  return (
    <div>
      <h3 className="text-[25px] font-medium mb-4">Downloaded Forms</h3>
      <div
        className={`border border-[#C7C7C7] rounded-[10px] px-7 py-8 h-[300px] overflow-y-scroll flex flex-col ${
          downloadedFiles.length > 0 ? "justify-start" : "justify-center"
        } `}
      >
        {downloadedFiles.length > 0 ? (
          <ul className="grid lg:grid-cols-4 grid-cols-2 gap-5">
            {downloadedFiles.map((file) => (
              <li
                key={file.id}
                className="mb-3 flex flex-col gap-2.5 items-center p-2 rounded"
              >
                <img
                  src={file.icon}
                  alt={file.fileName}
                  className="w-[65px] h-[70px] object-contain"
                />
                <span
                  className="text-center text-[13px] font-medium"
                  style={{ overflowWrap: "anywhere" }} // Corrected inline style
                >
                  {file.fileName}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <img
            src="/assets/ProcessBuilder/NoFormsIcon.svg"
            alt="No Files Uploaded"
            className="mx-auto"
          />
        )}
      </div>
    </div>
  );
}

export default DownloadedForms;
