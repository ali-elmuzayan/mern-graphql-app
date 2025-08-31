# Tailwind CSS Configuration Guide

## 🎨 Custom Configuration Overview

This project uses Tailwind CSS v4 with a comprehensive custom configuration that makes it easy to maintain consistent design and easily change themes.

## 📁 Configuration Files

- `tailwind.config.js` - Main Tailwind configuration
- `postcss.config.js` - PostCSS configuration for processing
- `src/index.css` - Contains Tailwind directives

## 🎯 Custom Color Palette

### Primary Colors (Blue Theme)

```javascript
primary: {
  50: '#eff6ff',   // Lightest
  500: '#3b82f6',  // Main
  900: '#1e3a8a',  // Darkest
}
```

### Secondary Colors (Gray Theme)

```javascript
secondary: {
  50: '#f8fafc',   // Lightest
  500: '#64748b',  // Main
  900: '#0f172a',  // Darkest
}
```

### Accent Colors (Purple Theme)

```javascript
accent: {
  50: '#fdf4ff',   // Lightest
  500: '#d946ef',  // Main
  900: '#701a75',  // Darkest
}
```

### Status Colors

- `success` - Green palette for success states
- `warning` - Yellow palette for warnings
- `error` - Red palette for errors

## 🔧 How to Change Colors

### Method 1: Edit the Config File

1. Open `tailwind.config.js`
2. Find the `colors` section in `theme.extend`
3. Modify the hex values for any color palette
4. Restart your dev server

### Method 2: Quick Theme Changes

Replace the entire color object in `tailwind.config.js`:

```javascript
// For a green theme
colors: {
  primary: {
    50: '#f0fdf4',
    100: '#dcfce7',
    // ... continue with green shades
  }
}
```

## 🎨 Custom Components

### Shadows

- `shadow-soft` - Subtle shadow for cards
- `shadow-medium` - Medium shadow for buttons
- `shadow-strong` - Strong shadow for modals

### Animations

- `animate-fade-in` - Fade in animation
- `animate-slide-up` - Slide up animation
- `animate-bounce-slow` - Slow bounce animation

### Spacing

- `spacing-18` - 4.5rem
- `spacing-88` - 22rem
- `spacing-128` - 32rem

## 🌙 Dark Mode

Dark mode is configured with `class` strategy. To toggle:

```javascript
// Add/remove 'dark' class to html element
document.documentElement.classList.toggle("dark");
```

## 📱 Responsive Breakpoints

- `xs: 475px` - Extra small devices
- `sm: 640px` - Small devices (default)
- `md: 768px` - Medium devices (default)
- `lg: 1024px` - Large devices (default)
- `xl: 1280px` - Extra large devices (default)
- `2xl: 1536px` - 2X large devices (default)
- `3xl: 1600px` - Custom 3X large devices

## 🚀 Usage Examples

### Basic Button

```jsx
<button className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg">
  Click me
</button>
```

### Card Component

```jsx
<div className="bg-white dark:bg-secondary-800 rounded-xl p-6 shadow-soft">
  <h3 className="text-xl font-semibold text-secondary-800 dark:text-secondary-200">
    Card Title
  </h3>
  <p className="text-secondary-600 dark:text-secondary-300">
    Card content goes here
  </p>
</div>
```

### Grid Layout

```jsx
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">{/* Grid items */}</div>
```

## 🎯 Best Practices

1. **Use semantic color names**: `primary-500` instead of `blue-500`
2. **Leverage dark mode**: Always provide dark mode variants
3. **Use custom shadows**: `shadow-soft`, `shadow-medium`, `shadow-strong`
4. **Consistent spacing**: Use the custom spacing scale
5. **Responsive design**: Use the custom breakpoints

## 🔄 Making Changes

1. Edit `tailwind.config.js`
2. Run `npm run dev` to see changes
3. Use browser dev tools to test different color combinations
4. Commit your changes to version control

## 📚 Additional Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Tailwind Color Palette Generator](https://uicolors.app/create)
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)
