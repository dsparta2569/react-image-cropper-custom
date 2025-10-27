import React from "react";
import { SimpleCropperProps } from "./types";
import { ImageCropper } from "./ImageCropper";

// Note: This component requires external UI components
// Users will need to provide their own Dialog, Button, and Slider components
// or install a UI library like shadcn/ui, Material-UI, etc.

interface ExternalComponents {
  Dialog: any;
  DialogContent: any;
  DialogHeader: any;
  DialogTitle: any;
  DialogFooter: any;
  Button: any;
  Slider: any;
  ZoomIn: any;
  ZoomOut: any;
  RotateCw: any;
  Move: any;
}

interface SimpleCropperWithUIProps extends SimpleCropperProps {
  components: ExternalComponents;
  className?: string;
}

export function SimpleCropper({
  imageUrl,
  onCropComplete,
  onCancel,
  components,
  className = "",
}: SimpleCropperWithUIProps) {
  const handleSave = (blob: Blob) => {
    // Convert blob to data URL for backward compatibility
    const reader = new FileReader();
    reader.onloadend = () => {
      onCropComplete(reader.result as string);
    };
    reader.readAsDataURL(blob);
  };

  return (
    <ImageCropper
      isOpen={true}
      onClose={onCancel}
      imageUrl={imageUrl}
      onSave={handleSave}
      components={components}
      className={className}
    />
  );
}
