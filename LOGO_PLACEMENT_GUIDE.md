# 🎨 Gbewa Logo Placement Guide

This guide shows you exactly where and how to place your official Gbewa logo throughout the website.

## 📁 File Structure for Logos

Create these folders and place your logo files:

```
public/
├── images/
│   ├── logo.png              # Main logo for navbar (120x40px)
│   ├── logo-white.png        # White version for footer (150x50px)
│   ├── logo-hero.png         # Large logo for hero section (300x100px) - optional
│   ├── favicon.ico           # Website favicon (32x32px)
│   └── logo-og.png           # Open Graph image (1200x630px)
```

## 🎯 Logo Placement Locations

### 1. **Navbar Logo** (Required)
- **File**: `src/components/sections/Navbar.tsx`
- **Location**: Lines 32-45
- **Image**: `public/images/logo.png`
- **Recommended Size**: 120x40px
- **Current Status**: ✅ Already implemented

### 2. **Footer Logo** (Required)
- **File**: `src/components/sections/Footer.tsx`
- **Location**: Lines 22-35
- **Image**: `public/images/logo-white.png`
- **Recommended Size**: 150x50px
- **Current Status**: ✅ Already implemented

### 3. **Hero Section Logo** (Optional)
- **File**: `src/components/sections/HeroSection.tsx`
- **Location**: Lines 27-38 (currently commented out)
- **Image**: `public/images/logo-hero.png`
- **Recommended Size**: 300x100px
- **Current Status**: ⚠️ Ready to uncomment when logo is available

### 4. **Favicon** (Recommended)
- **File**: `src/app/favicon.ico`
- **Image**: `public/favicon.ico`
- **Size**: 32x32px
- **Current Status**: ❌ Needs to be replaced

### 5. **Open Graph Image** (SEO)
- **File**: `src/app/layout.tsx`
- **Image**: `public/images/logo-og.png`
- **Size**: 1200x630px
- **Current Status**: ❌ Needs to be added

## 🔧 How to Implement

### Step 1: Add Your Logo Files
1. Create the `public/images/` folder
2. Add your logo files with the exact names mentioned above
3. Ensure proper sizes for optimal display

### Step 2: Update Components (Already Done!)
All components are already set up to use your logos. Just add the files!

### Step 3: Uncomment Hero Logo (Optional)
If you want a large logo in the hero section, uncomment lines 27-38 in `HeroSection.tsx`:

```tsx
<div className="mb-4">
  <Image 
    src="/images/logo-hero.png" 
    alt="Gbewa Logo" 
    width={300}
    height={100}
    className="h-20 w-auto"
    priority
  />
</div>
```

### Step 4: Add Favicon
Replace `src/app/favicon.ico` with your official favicon.

### Step 5: Add Open Graph Image
Update `src/app/layout.tsx` to include your Open Graph image:

```tsx
openGraph: {
  title: "Gbewa - Fast Food Delivery App",
  description: "Experience the fastest food delivery in your city...",
  type: "website",
  locale: "en_US",
  images: [
    {
      url: "/images/logo-og.png",
      width: 1200,
      height: 630,
      alt: "Gbewa Logo"
    }
  ]
}
```

## 🎨 Logo Design Recommendations

### Colors to Use:
- **Primary**: #1565c0 (Blue)
- **Accent**: #de3802 (Orange/Red)
- **White**: For dark backgrounds
- **Dark**: For light backgrounds

### File Formats:
- **PNG**: For transparent backgrounds
- **SVG**: For scalable vector graphics (best for web)
- **ICO**: For favicon only

### Sizing Guidelines:
- **Navbar**: Keep height around 32-40px
- **Footer**: Can be slightly larger, 40-50px height
- **Hero**: Can be much larger, 80-100px height
- **Favicon**: Exactly 32x32px

## 🚀 Testing Your Logo

After adding your logo files:

1. **Run the development server**:
   ```bash
   npm run dev
   ```

2. **Check these locations**:
   - Navbar (top of every page)
   - Footer (bottom of every page)
   - Hero section (if uncommented)
   - Browser tab (favicon)

3. **Test on different devices**:
   - Desktop
   - Tablet
   - Mobile

## 🔧 Troubleshooting

### Logo Not Showing?
1. Check file path is correct
2. Ensure file exists in `public/images/`
3. Check file permissions
4. Verify file isn't corrupted

### Logo Too Large/Small?
1. Adjust the `width` and `height` props in the Image component
2. Use CSS classes like `h-8` or `h-12` to control size
3. Ensure original image has good resolution

### Logo Pixelated?
1. Use higher resolution images
2. Consider using SVG format
3. Ensure image is at least 2x the display size for retina screens

## 📱 Mobile Considerations

- Logos automatically scale on mobile devices
- Consider providing smaller logo versions for mobile if needed
- Test on actual mobile devices to ensure readability

---

**Need Help?** Check the comments in each component file for specific implementation details!
