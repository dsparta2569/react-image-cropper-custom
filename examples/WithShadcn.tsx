import React, { useState } from 'react';
import { ImageCropper } from '../src/ImageCropper';

// This example shows how to use the cropper with shadcn/ui components
// Note: You need to have shadcn/ui installed in your project

export function WithShadcnExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState('https://picsum.photos/800/600');

  const handleSave = (croppedBlob: Blob) => {
    console.log('Cropped image:', croppedBlob);
    // Convert to file for upload
    const file = new File([croppedBlob], 'cropped-image.jpg', {
      type: 'image/jpeg',
    });
    
    // Example: Upload to a server
    const formData = new FormData();
    formData.append('image', file);
    
    // fetch('/api/upload', {
    //   method: 'POST',
    //   body: formData,
    // });
  };

  // These would be imported from your shadcn/ui components
  // import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "./ui/dialog";
  // import { Button } from "./ui/button";
  // import { Slider } from "./ui/slider";
  // import { ZoomIn, ZoomOut, RotateCw, Move } from "lucide-react";
  
  const components = {
    Dialog: ({ open, onOpenChange, children }: any) => (
      <div className={`fixed inset-0 z-50 ${open ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-black/50" onClick={() => onOpenChange(false)} />
        <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-lg max-w-4xl w-full mx-4">
          {children}
        </div>
      </div>
    ),
    DialogContent: ({ children, className }: any) => (
      <div className={`p-6 ${className}`}>{children}</div>
    ),
    DialogHeader: ({ children }: any) => (
      <div className="mb-4">{children}</div>
    ),
    DialogTitle: ({ children }: any) => (
      <h2 className="text-xl font-semibold">{children}</h2>
    ),
    DialogFooter: ({ children }: any) => (
      <div className="flex justify-end gap-2 mt-6">{children}</div>
    ),
    Button: ({ onClick, children, variant = 'default', size = 'default' }: any) => (
      <button
        onClick={onClick}
        className={`px-4 py-2 rounded-md font-medium transition-colors ${
          variant === 'outline' 
            ? 'border border-gray-300 bg-white hover:bg-gray-50 text-gray-900' 
            : 'bg-blue-600 text-white hover:bg-blue-700'
        } ${
          size === 'sm' ? 'px-3 py-1.5 text-sm' : 'px-4 py-2'
        }`}
      >
        {children}
      </button>
    ),
    Slider: ({ value, onValueChange, min, max, step, className }: any) => (
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value[0]}
        onChange={(e) => onValueChange([parseFloat(e.target.value)])}
        className={`w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer ${className}`}
        style={{
          background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${((value[0] - min) / (max - min)) * 100}%, #e5e7eb ${((value[0] - min) / (max - min)) * 100}%, #e5e7eb 100%)`
        }}
      />
    ),
    ZoomIn: ({ className }: any) => (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
      </svg>
    ),
    ZoomOut: ({ className }: any) => (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" />
      </svg>
    ),
    RotateCw: ({ className }: any) => (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    Move: ({ className }: any) => (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
      </svg>
    ),
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Shadcn/UI Image Cropper Example</h1>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Image URL:</label>
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter image URL"
          />
        </div>
        
        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Open Image Cropper
        </button>
        
        {imageUrl && (
          <div className="mt-4">
            <img 
              src={imageUrl} 
              alt="Preview" 
              className="max-w-xs h-auto rounded-md border shadow-sm"
            />
          </div>
        )}
      </div>

      <ImageCropper
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        imageUrl={imageUrl}
        onSave={handleSave}
        aspectRatio={16/9}
        components={components}
      />
    </div>
  );
}
