import React, { useState } from 'react';
import { ImageCropper } from '../src/ImageCropper';

// Example with basic HTML elements (no external UI library)
const BasicDialog = ({ open, onOpenChange, children }: any) => (
  <div 
    className={`fixed inset-0 z-50 ${open ? 'block' : 'hidden'}`}
    style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
  >
    <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg p-6 max-w-4xl w-full mx-4">
      {children}
    </div>
  </div>
);

const BasicButton = ({ onClick, children, variant = 'default', size = 'default' }: any) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded ${
      variant === 'outline' 
        ? 'border border-gray-300 bg-white hover:bg-gray-50' 
        : 'bg-blue-600 text-white hover:bg-blue-700'
    } ${
      size === 'sm' ? 'px-3 py-1.5 text-sm' : 'px-4 py-2'
    }`}
  >
    {children}
  </button>
);

const BasicSlider = ({ value, onValueChange, min, max, step, className }: any) => (
  <input
    type="range"
    min={min}
    max={max}
    step={step}
    value={value[0]}
    onChange={(e) => onValueChange([parseFloat(e.target.value)])}
    className={`w-full ${className}`}
  />
);

const BasicIcon = ({ className, children }: any) => (
  <span className={className}>{children}</span>
);

export function BasicExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState('https://picsum.photos/800/600');

  const handleSave = (croppedBlob: Blob) => {
    console.log('Cropped image:', croppedBlob);
    // Create a download link
    const url = URL.createObjectURL(croppedBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cropped-image.jpg';
    a.click();
    URL.revokeObjectURL(url);
  };

  const components = {
    Dialog: BasicDialog,
    DialogContent: ({ children, className }: any) => <div className={className}>{children}</div>,
    DialogHeader: ({ children }: any) => <div className="mb-4">{children}</div>,
    DialogTitle: ({ children }: any) => <h2 className="text-xl font-semibold">{children}</h2>,
    DialogFooter: ({ children }: any) => <div className="flex justify-end gap-2 mt-6">{children}</div>,
    Button: BasicButton,
    Slider: BasicSlider,
    ZoomIn: ({ className }: any) => <BasicIcon className={className}>🔍+</BasicIcon>,
    ZoomOut: ({ className }: any) => <BasicIcon className={className}>🔍-</BasicIcon>,
    RotateCw: ({ className }: any) => <BasicIcon className={className}>↻</BasicIcon>,
    Move: ({ className }: any) => <BasicIcon className={className}>✋</BasicIcon>,
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Basic Image Cropper Example</h1>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">Image URL:</label>
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded"
            placeholder="Enter image URL"
          />
        </div>
        
        <BasicButton onClick={() => setIsOpen(true)}>
          Open Image Cropper
        </BasicButton>
        
        {imageUrl && (
          <div className="mt-4">
            <img 
              src={imageUrl} 
              alt="Preview" 
              className="max-w-xs h-auto rounded border"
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
