import React, { useState, useRef, useEffect } from "react";
import { ImageCropperProps, CropperState } from "./types";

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

interface ImageCropperWithUIProps extends ImageCropperProps {
  components: ExternalComponents;
  className?: string;
}

export function ImageCropper({
  isOpen,
  onClose,
  imageUrl,
  onSave,
  aspectRatio = 16 / 9,
  components,
  className = "",
}: ImageCropperWithUIProps) {
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const imageRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    Button,
    Slider,
    ZoomIn,
    ZoomOut,
    RotateCw,
    Move,
  } = components;

  // Reset state when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setZoom(1);
      setRotation(0);
      setPosition({ x: 0, y: 0 });
    }
  }, [isOpen]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;

    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Handle touch events for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    const touch = e.touches[0];
    setIsDragging(true);
    setDragStart({
      x: touch.clientX - position.x,
      y: touch.clientY - position.y,
    });
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const touch = e.touches[0];

    setPosition({
      x: touch.clientX - dragStart.x,
      y: touch.clientY - dragStart.y,
    });
  };

  const handleSave = async () => {
    if (!containerRef.current || !imageRef.current) return;

    const container = containerRef.current;
    const img = imageRef.current;

    // Create canvas with specified aspect ratio output
    const canvas = document.createElement("canvas");
    canvas.width = 1920;
    canvas.height = Math.round(1920 / aspectRatio);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Fill with black background
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Get container size (this is our viewport)
    const containerRect = container.getBoundingClientRect();

    // Calculate how the image fits in the container with object-contain
    const containerAspect = containerRect.width / containerRect.height;
    const imgAspect = img.naturalWidth / img.naturalHeight;

    let displayWidth, displayHeight;
    if (imgAspect > containerAspect) {
      // Image is wider - fit to width
      displayWidth = containerRect.width;
      displayHeight = displayWidth / imgAspect;
    } else {
      // Image is taller - fit to height
      displayHeight = containerRect.height;
      displayWidth = displayHeight * imgAspect;
    }

    // Calculate the starting position (centered in container)
    const startX = (containerRect.width - displayWidth) / 2;
    const startY = (containerRect.height - displayHeight) / 2;

    // Apply transformations and draw
    ctx.save();

    // Scale canvas to match output size
    const scale = canvas.width / containerRect.width;
    ctx.scale(scale, scale);

    // Translate to image center for rotation
    const imageCenterX = startX + displayWidth / 2 + position.x;
    const imageCenterY = startY + displayHeight / 2 + position.y;

    ctx.translate(imageCenterX, imageCenterY);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.scale(zoom, zoom);

    // Draw image centered at origin
    ctx.drawImage(
      img,
      -displayWidth / 2,
      -displayHeight / 2,
      displayWidth,
      displayHeight,
    );

    ctx.restore();

    // Convert to blob
    canvas.toBlob(
      (blob) => {
        if (blob) {
          console.log("Crop complete - blob size:", blob.size);
          onSave(blob);
          onClose();
        }
      },
      "image/jpeg",
      0.95,
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={`max-w-4xl ${className}`}>
        <DialogHeader>
          <DialogTitle>Crop Image</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Preview Area */}
          <div
            ref={containerRef}
            className="relative bg-muted rounded-lg overflow-hidden cursor-move select-none"
            style={{ aspectRatio: `${aspectRatio}` }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleMouseUp}
          >
            <img
              ref={imageRef}
              src={imageUrl}
              alt="Crop preview"
              className="absolute inset-0 w-full h-full object-contain pointer-events-none"
              style={{
                transform: `translate(${position.x}px, ${position.y}px) scale(${zoom}) rotate(${rotation}deg)`,
                transformOrigin: "center",
              }}
              draggable={false}
            />

            {/* Crop Area Overlay */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              {/* Dark borders around crop area */}
              <div className="absolute inset-0 bg-black/50" />
              {/* Clear crop area window */}
              <div
                className="relative border-2 border-primary bg-transparent"
                style={{
                  width: "100%",
                  height: "100%",
                  maxWidth: "100%",
                  maxHeight: "100%",
                  aspectRatio: `${aspectRatio}`,
                }}
              />
            </div>

            {/* Drag indicator */}
            <div className="absolute bottom-2 right-2 bg-background/80 rounded px-2 py-1 text-xs text-muted-foreground pointer-events-none">
              <Move className="inline-block h-3 w-3 mr-1" />
              Drag to position
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-4">
            {/* Zoom Control */}
            <div className="flex items-center gap-4">
              <ZoomOut className="h-4 w-4 text-muted-foreground" />
              <Slider
                value={[zoom]}
                onValueChange={([value]) => setZoom(value)}
                min={0.5}
                max={3}
                step={0.1}
                className="flex-1"
              />
              <ZoomIn className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground w-12 text-right">
                {Math.round(zoom * 100)}%
              </span>
            </div>

            {/* Rotation Control */}
            <div className="flex items-center gap-4">
              <RotateCw className="h-4 w-4 text-muted-foreground" />
              <Slider
                value={[rotation]}
                onValueChange={([value]) => setRotation(value)}
                min={-180}
                max={180}
                step={1}
                className="flex-1"
              />
              <span className="text-sm text-muted-foreground w-12 text-right">
                {rotation}°
              </span>
            </div>

            {/* Reset button */}
            <div className="flex justify-center">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setZoom(1);
                  setRotation(0);
                  setPosition({ x: 0, y: 0 });
                }}
              >
                Reset Position
              </Button>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Crop</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
