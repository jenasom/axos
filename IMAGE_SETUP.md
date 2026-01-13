# Image Setup Guide

The application is now configured to use images across all sections of the website. To complete the setup, follow these steps:

## Image Placement

All images should be placed in the `public/images/` directory:

```
public/
└── images/
    ├── input_file_0.jpeg  (Laptop with "Every young person..." text)
    ├── input_file_1.jpeg  (Portrait with cap - Hero background)
    ├── input_file_2.jpeg  (Yellow wear - "I believe in young people")
    ├── input_file_3.jpeg  (Handshake - Collaboration)
    ├── input_file_4.jpeg  (Grey suit with laptop - Tech success)
    ├── input_file_5.jpeg  (Graduation gown - Academic excellence)
    ├── input_file_6.jpeg  (Speaking at podium)
    └── input_file_7.jpeg  (Adamawa '27 Campaign banner)
```

## Image Usage Across the Site

The following sections now use these images:

### 1. **Hero Section**
- **Image**: `input_file_1.jpeg`
- **Location**: Hero background with overlay
- **Purpose**: Main landing page visual featuring Ishaya Inuwa Durkwa
- **Usage**: Full-width background image with gradient overlay

### 2. **About Banner**
- **Image**: `input_file_7.jpeg`
- **Location**: AboutBanner component
- **Purpose**: Campaign visual for Adamawa '27
- **Usage**: Full-width banner with hover scale effect

### 3. **Philosophy Section**
- **Image**: `input_file_5.jpeg`
- **Location**: Philosophy component (left side)
- **Purpose**: Academic excellence representation
- **Usage**: Rounded image with shadow and hover effects

### 4. **Digital Empowerment Section**
- **Images**: 
  - `input_file_4.jpeg` (Grey suit with laptop)
  - `input_file_0.jpeg` (Laptop with text overlay)
- **Location**: DigitalEmpowerment component
- **Purpose**: Tech success and digital literacy messaging
- **Usage**: Side-by-side comparison layout

### 5. **Vision 2027 Section**
- **Images**:
  - `input_file_2.jpeg` (Yellow wear)
  - `input_file_3.jpeg` (Handshake)
- **Location**: Vision2027 component
- **Purpose**: Leadership and collaboration visuals
- **Usage**: Mixed layout with hover effects

### 6. **Impact Stories Section**
- **Image**: `input_file_6.jpeg`
- **Location**: ImpactStories component (left side)
- **Purpose**: Speaking engagement visual
- **Usage**: Full-height image with rounded corners

## Steps to Complete Setup

1. **Create the directories** (already done):
   ```bash
   mkdir -p public/images
   ```

2. **Copy image files** from your source to `public/images/`:
   - Place each image file with the exact filename as listed above
   - Ensure images are in JPEG format for optimal performance

3. **Verify the build** (optional):
   ```bash
   npm run build
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

## Image Specifications

For best results:
- **Format**: JPEG (already optimized)
- **Quality**: High quality, minimum 1920x1080 for hero images
- **Responsive**: All images will scale automatically based on screen size
- **Optimization**: Consider optimizing images using tools like ImageOptim or TinyPNG for faster loading

## Responsive Behavior

All images are configured with:
- Responsive sizing using CSS classes
- Object-fit for proper scaling
- Shadow and border effects for visual hierarchy
- Hover animations for interactivity
- Mobile-first design ensuring proper display on all devices

## Customization

To modify how images are displayed:
1. Edit `App.tsx` directly
2. Adjust the CSS classes (Tailwind CSS classes starting with `w-`, `h-`, `rounded-`, etc.)
3. Modify hover effects and transitions
4. Update alt text and image descriptions

All image paths follow the pattern: `/images/input_file_X.jpeg`

This ensures compatibility with Vite's static asset handling and production builds.
