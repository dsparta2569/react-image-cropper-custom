import React, { useState } from 'react';
import { ImageCropper } from '../src/ImageCropper';

// Mobile-optimized example with touch-friendly controls
export function MobileExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState('https://picsum.photos/800/600');

  const handleSave = (croppedBlob: Blob) => {
    console.log('Cropped image:', croppedBlob);
    
    // For mobile, you might want to save to device storage
    const url = URL.createObjectURL(croppedBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cropped-image.jpg';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Mobile-optimized components with larger touch targets
  const components = {
    Dialog: ({ open, onOpenChange, children }: any) => (
      <div className={`fixed inset-0 z-50 ${open ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-black/50" onClick={() => onOpenChange(false)} />
        <div className="fixed inset-0 bg-white flex flex-col">
          {children}
        </div>
      </div>
    ),
    DialogContent: ({ children, className }: any) => (
      <div className={`flex-1 flex flex-col ${className}`}>{children}</div>
    ),
    DialogHeader: ({ children }: any) => (
      <div className="p-4 border-b bg-white">{children}</div>
    ),
    DialogTitle: ({ children }: any) => (
      <h2 className="text-lg font-semibold text-center">{children}</h2>
    ),
    DialogFooter: ({ children }: any) => (
      <div className="p-4 border-t bg-white flex gap-3">{children}</div>
    ),
    Button: ({ onClick, children, variant = 'default', size = 'default' }: any) => (
      <button
        onClick={onClick}
        className={`flex-1 py-3 px-4 rounded-lg font-medium text-base transition-colors ${
          variant === 'outline' 
            ? 'border-2 border-gray-300 bg-white hover:bg-gray-50 text-gray-900' 
            : 'bg-blue-600 text-white hover:bg-blue-700'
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
        className={`w-full h-6 bg-gray-200 rounded-lg appearance-none cursor-pointer ${className}`}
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
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4 text-center">Mobile Image Cropper</h1>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Image URL:</label>
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg text-base focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter image URL"
          />
        </div>
        
        <button
          onClick={() => setIsOpen(true)}
          className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-base font-medium"
        >
          Open Image Cropper
        </button>
        
        {imageUrl && (
          <div className="mt-4">
            <img 
              src={imageUrl} 
              alt="Preview" 
              className="w-full h-auto rounded-lg border shadow-sm"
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
