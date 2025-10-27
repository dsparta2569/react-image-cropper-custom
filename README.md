# React Image Cropper Custom

A highly customizable, TypeScript-first React image cropper component with drag-to-move, zoom, rotation, and touch support. Built with modern React patterns and zero external dependencies.

[![npm version](https://badge.fury.io/js/react-image-cropper-custom.svg)](https://badge.fury.io/js/react-image-cropper-custom)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## ✨ Features

- ✅ **TypeScript-first** - Full type safety and IntelliSense support
- ✅ **Lightweight** - Zero external dependencies beyond React
- ✅ **Customizable** - Works with any UI library (shadcn/ui, Material-UI, etc.)
- ✅ **Mobile-friendly** - Touch support for mobile devices
- ✅ **Canvas-based** - High-quality image output
- ✅ **Flexible** - Customizable aspect ratios and styling
- ✅ **Modern React** - Built with hooks and functional components
- ✅ **Drag & Drop** - Intuitive drag-to-position interface
- ✅ **Zoom & Rotate** - Precise image manipulation controls

## 📦 Installation

```bash
npm install react-image-cropper-custom
```

```bash
yarn add react-image-cropper-custom
```

```bash
pnpm add react-image-cropper-custom
```

## 🚀 Quick Start

### Basic Usage

```tsx
import React, { useState } from 'react';
import { ImageCropper } from 'react-image-cropper-custom';

// You need to provide your own UI components
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
// import { Button } from './ui/button';
// import { Slider } from './ui/slider';
// import { ZoomIn, ZoomOut, RotateCw, Move } from 'lucide-react';

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState('');

  const handleSave = (croppedBlob: Blob) => {
    // Handle cropped image
    console.log('Cropped image:', croppedBlob);
  };

  const components = {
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
  };

  return (
    <div>
      <button onClick={() => setIsOpen(true)}>Crop Image</button>
      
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
```

### With Shadcn/UI

```tsx
import React, { useState } from 'react';
import { ImageCropper } from 'react-image-cropper-custom';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Slider } from "./ui/slider";
import { ZoomIn, ZoomOut, RotateCw, Move } from "lucide-react";

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState('');

  const handleSave = (croppedBlob: Blob) => {
    // Convert to file for upload
    const file = new File([croppedBlob], 'cropped-image.jpg', {
      type: 'image/jpeg',
    });
    // Upload or process the file
  };

  const components = {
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
  };

  return (
    <ImageCropper
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      imageUrl={imageUrl}
      onSave={handleSave}
      aspectRatio={16/9}
      components={components}
    />
  );
}
```

### Simple Cropper (No Dialog)

```tsx
import React from 'react';
import { SimpleCropper } from 'react-image-cropper-custom';

function MyComponent() {
  const handleCropComplete = (croppedImageUrl: string) => {
    // Handle cropped image URL
    console.log('Cropped image URL:', croppedImageUrl);
  };

  const components = {
    // ... your UI components
  };

  return (
    <SimpleCropper
      imageUrl="path/to/image.jpg"
      onCropComplete={handleCropComplete}
      onCancel={() => console.log('Cancelled')}
      components={components}
    />
  );
}
```

## 📚 API Reference

### ImageCropper Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isOpen` | `boolean` | - | Whether the cropper is open |
| `onClose` | `() => void` | - | Close handler |
| `imageUrl` | `string` | - | Image URL to crop |
| `onSave` | `(blob: Blob) => void` | - | Save handler (receives cropped image as Blob) |
| `aspectRatio` | `number` | `16/9` | Crop aspect ratio |
| `components` | `ExternalComponents` | - | Required UI components |
| `className` | `string` | `""` | Additional CSS classes |

### SimpleCropper Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `imageUrl` | `string` | - | Image URL to crop |
| `onCropComplete` | `(url: string) => void` | - | Complete handler (receives data URL) |
| `onCancel` | `() => void` | - | Cancel handler |
| `components` | `ExternalComponents` | - | Required UI components |
| `className` | `string` | `""` | Additional CSS classes |

### ExternalComponents Interface

```typescript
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
```

## 🎨 Styling

The component uses CSS classes that can be customized with your preferred styling solution:

- `bg-muted` - Background color for the crop area
- `text-muted-foreground` - Text color for labels
- `border-primary` - Border color for the crop area
- `bg-background/80` - Background for the drag indicator

## 📱 Mobile Support

The component includes full touch support for mobile devices:

- Touch drag to move image
- Touch-friendly controls
- Responsive design
- Optimized for mobile viewports

## 🔧 Customization

### Custom Aspect Ratios

```tsx
// Square crop
<ImageCropper aspectRatio={1} ... />

// Portrait crop
<ImageCropper aspectRatio={3/4} ... />

// Landscape crop
<ImageCropper aspectRatio={21/9} ... />
```

### Custom Styling

```tsx
<ImageCropper
  className="my-custom-cropper"
  components={components}
  // ... other props
/>
```

```css
.my-custom-cropper {
  /* Your custom styles */
}
```

## 🛠️ Development

### Prerequisites

- Node.js >= 14.0.0
- npm, yarn, or pnpm

### Setup

```bash
git clone https://github.com/dsparta2569/react-image-cropper-custom.git
cd react-image-cropper-custom
npm install
```

### Build

```bash
npm run build
```

### Development

```bash
npm run dev
```

### Type Check

```bash
npm run type-check
```

### Lint

```bash
npm run lint
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with modern React patterns
- Inspired by the need for a lightweight, customizable image cropper
- Thanks to the React community for excellent tooling and support

## 📞 Support

If you have any questions or need help, please:

1. Check the [Issues](https://github.com/dsparta2569/react-image-cropper-custom/issues) page
2. Create a new issue if your question isn't answered
3. Contact the maintainer

---

Made with ❤️ by [dsparta2569](https://github.com/dsparta2569)
