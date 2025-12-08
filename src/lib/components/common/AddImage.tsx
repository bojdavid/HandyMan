import React, { useState, useRef, useEffect } from "react";
import { X, Repeat2, User, Camera } from "lucide-react";

interface AddImageProps {
  file: File | null;
  setFile: (val: any) => void;
}

const AddImage = ({ file, setFile }: AddImageProps) => {
  // Define types for state: 'file' can be a File object or null, 'previewUrl' is a string.

  const [previewUrl, setPreviewUrl] = useState<string>("");

  // Define type for the ref to point to an HTML input element
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Function to display messages (simulating a toast or modal)
  const displayMessage = (message: string): void => {
    console.log("[USER MESSAGE]", message);
  };

  // Effect to generate the preview URL whenever a file is selected
  useEffect(() => {
    if (!file) {
      setPreviewUrl("");
      return;
    }

    // Create a URL for the file object to use in the <img> tag
    const objectUrl: string = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    // Cleanup function to free memory when the component is unmounted or the file changes
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  // Handler for file selection, using the appropriate event type
  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const selectedFile = event.target.files?.[0];

    if (selectedFile && selectedFile.type.startsWith("image/")) {
      // Basic check for file size (e.g., max 10MB)
      if (selectedFile.size > 10 * 1024 * 1024) {
        setFile(null);
        displayMessage("File size exceeds the 10MB limit.");
        return;
      }
      setFile(selectedFile);
    } else {
      setFile(null);
      // Ensure file input is cleared if selection was invalid
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      displayMessage(
        "Please select a valid image file (JPEG, PNG, GIF, etc.)."
      );
    }
  };

  // Handler for removing the selected file
  const handleRemoveFile = (): void => {
    setFile(null);
    // Clear the file input value to allow the same file to be selected again
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Handler for opening the file dialog (used by Change/Add buttons)
  const handleSelectFile = (): void => {
    fileInputRef.current?.click();
  };

  // Conditional rendering of the upload area vs. preview area
  const renderContent = () => {
    if (file && previewUrl) {
      // 1. Preview State: Display circular image and controls
      return (
        <div className="flex flex-col items-center w-full">
          {/* Circular Image Preview Area */}
          <div className="relative w-36 h-36 mb-6 rounded-full overflow-hidden border-4 border-white shadow-lg group">
            <img
              src={previewUrl}
              alt="Profile Preview"
              className="object-cover w-full h-full"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src =
                  "https://placehold.co/150x150/CCCCCC/666666?text=Error";
              }}
            />
            {/* Overlay button for changing the photo easily on hover/touch */}
            <button
              onClick={handleSelectFile}
              title="Change photo"
              // Ensure the overlay is always accessible on touch devices (opacity 100)
              // and highlights clearly on desktop hover.
              className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 text-white opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200"
            >
              <Camera size={24} />
            </button>
          </div>

          {/* Control Buttons */}
          <div className="flex flex-row gap-3 w-full justify-center">
            {/* Remove File Button (Using destructive red) */}
            <button
              onClick={handleRemoveFile}
              className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg text-red-700 bg-red-100 hover:bg-red-200 transition duration-150 shadow-sm"
            >
              <X size={16} />
              Remove
            </button>

            {/* Change File Button (Alternative, less prominent than overlay) */}
            <button
              onClick={handleSelectFile}
              className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg text-indigo-700 bg-indigo-100 hover:bg-indigo-200 transition duration-150 shadow-sm"
            >
              <Repeat2 size={16} />
              Change
            </button>
          </div>
        </div>
      );
    }

    // 2. Default/Empty State: Match the profile placeholder look
    return (
      <button
        type="button"
        onClick={handleSelectFile}
        className="text-btn text-primary hover:scale-1.1 transition duration-150 p-2 rounded-lg flex flex-col items-center justify-center w-full  cursor-pointer"
      >
        <div className="w-28 h-28 mb-4 rounded-full bg-[#F7F7F7] flex items-center justify-center text-subtext-color">
          <User size={48} strokeWidth={1.5} />
        </div>
        Add profile picture
      </button>
    );
  };

  return (
    <div className="w-full max-w-[250px]">
      <h2 className="text-xl font-medium text-subtext-color mb-6">
        Add a profile picture (optional)
      </h2>
      <div className=" bg-white p-[24px] rounded-[24px] border border-border-color">
        {/* Hidden file input */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />

        {/* Main Content (Upload or Preview) */}
        {renderContent()}
      </div>
    </div>
  );
};

export default AddImage;
