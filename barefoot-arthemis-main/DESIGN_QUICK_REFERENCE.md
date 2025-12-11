# Quick Design System Reference

A cheat sheet for quickly applying the new design system to screens.

---

## 🎨 Import Statement

```typescript
import { Colors, Spacing, BorderRadius, Shadows, Typography } from '@/constants/designSystem';
```

---

## 🔵 Colors

### Background Colors
```typescript
backgroundColor: Colors.background,    // #F8F9FA - App background
backgroundColor: Colors.surface,       // #FFFFFF - Cards, modals
backgroundColor: Colors.surfaceAlt,    // #F5F7FA - Alternative surface
backgroundColor: Colors.primaryTint,   // #FFF4F0 - Very light orange
```

### Brand Colors
```typescript
backgroundColor: Colors.primary,       // #FF6B35 - Primary orange
backgroundColor: Colors.primaryDark,   // #E55A2B - Darker orange
backgroundColor: Colors.primaryLight,  // #FF8C61 - Lighter orange
backgroundColor: Colors.secondary,     // #4ECDC4 - Teal accent
```

### Text Colors
```typescript
color: Colors.text,           // #1A1A1A - Primary text
color: Colors.textSecondary,  // #6B7280 - Secondary text  
color: Colors.textTertiary,   // #9CA3AF - Tertiary/disabled
color: Colors.textInverse,    // #FFFFFF - On dark backgrounds
```

### Semantic Colors
```typescript
backgroundColor: Colors.success,   // #10B981 - Green
backgroundColor: Colors.error,     // #EF4444 - Red
backgroundColor: Colors.warning,   // #F59E0B - Orange
backgroundColor: Colors.info,      // #3B82F6 - Blue
```

### Border Colors
```typescript
borderColor: Colors.border,      // #E5E7EB - Default
borderColor: Colors.borderLight, // #F3F4F6 - Light
borderColor: Colors.borderDark,  // #D1D5DB - Dark
```

---

## 📏 Spacing

```typescript
padding: Spacing.xs,    // 4px
padding: Spacing.sm,    // 8px
padding: Spacing.md,    // 12px
padding: Spacing.base,  // 16px
padding: Spacing.lg,    // 20px
padding: Spacing.xl,    // 24px
padding: Spacing['2xl'], // 32px
padding: Spacing['3xl'], // 40px
padding: Spacing['4xl'], // 48px
padding: Spacing['5xl'], // 64px
```

### Common Patterns
```typescript
paddingHorizontal: Spacing.base,  // 16px left/right
paddingVertical: Spacing.md,      // 12px top/bottom
marginBottom: Spacing.lg,         // 20px
gap: Spacing.sm,                  // 8px (for flexbox)
```

---

## 🔘 Border Radius

```typescript
borderRadius: BorderRadius.none,  // 0
borderRadius: BorderRadius.sm,    // 4px
borderRadius: BorderRadius.base,  // 8px
borderRadius: BorderRadius.md,    // 12px
borderRadius: BorderRadius.lg,    // 16px
borderRadius: BorderRadius.xl,    // 20px
borderRadius: BorderRadius['2xl'], // 24px
borderRadius: BorderRadius.full,  // 9999px (circle)
```

### Usage
```typescript
// Small elements (badges, chips)
borderRadius: BorderRadius.sm

// Buttons, inputs
borderRadius: BorderRadius.base

// Cards
borderRadius: BorderRadius.md

// Large cards, modals
borderRadius: BorderRadius.lg

// Circles (avatars, icon buttons)
borderRadius: BorderRadius.full
```

---

## ✨ Shadows

```typescript
...Shadows.sm,   // Subtle shadow
...Shadows.base, // Default shadow
...Shadows.md,   // Medium shadow  
...Shadows.lg,   // Large shadow
...Shadows.xl,   // Extra large shadow
```

### Usage
```typescript
// Buttons
...Shadows.sm

// Cards
...Shadows.base
...Shadows.md

// Modals, overlays
...Shadows.lg
...Shadows.xl
```

---

## 📝 Typography

### Font Sizes
```typescript
fontSize: Typography.fontSize.xs,    // 11px
fontSize: Typography.fontSize.sm,    // 13px
fontSize: Typography.fontSize.base,  // 15px
fontSize: Typography.fontSize.lg,    // 17px
fontSize: Typography.fontSize.xl,    // 20px
fontSize: Typography.fontSize['2xl'], // 24px
fontSize: Typography.fontSize['3xl'], // 30px
fontSize: Typography.fontSize['4xl'], // 36px
```

### Font Weights
```typescript
fontWeight: Typography.fontWeight.normal,   // '400'
fontWeight: Typography.fontWeight.medium,   // '500'
fontWeight: Typography.fontWeight.semiBold, // '600'
fontWeight: Typography.fontWeight.bold,     // '700'
```

### Line Heights
```typescript
// Calculate line height
lineHeight: Typography.lineHeight.tight * fontSize    // 1.2
lineHeight: Typography.lineHeight.normal * fontSize   // 1.5
lineHeight: Typography.lineHeight.relaxed * fontSize  // 1.75
```

---

## 🧩 Common Components

### Card
```typescript
const cardStyle = {
  backgroundColor: Colors.surface,
  borderRadius: BorderRadius.md,
  padding: Spacing.base,
  borderWidth: 1,
  borderColor: Colors.borderLight,
  ...Shadows.base,
};
```

### Primary Button
```typescript
const buttonStyle = {
  backgroundColor: Colors.primary,
  borderRadius: BorderRadius.base,
  paddingVertical: Spacing.md,
  paddingHorizontal: Spacing.lg,
  alignItems: 'center',
  ...Shadows.sm,
};

const buttonText = {
  color: Colors.textInverse,
  fontSize: Typography.fontSize.base,
  fontWeight: Typography.fontWeight.bold,
};
```

### Secondary Button
```typescript
const secondaryButton = {
  backgroundColor: Colors.surfaceAlt,
  borderRadius: BorderRadius.base,
  paddingVertical: Spacing.md,
  paddingHorizontal: Spacing.lg,
  borderWidth: 1,
  borderColor: Colors.border,
};

const secondaryButtonText = {
  color: Colors.text,
  fontSize: Typography.fontSize.base,
  fontWeight: Typography.fontWeight.semiBold,
};
```

### Input Field
```typescript
const inputStyle = {
  backgroundColor: Colors.surface,
  borderWidth: 1,
  borderColor: Colors.border,
  borderRadius: BorderRadius.base,
  paddingVertical: Spacing.md,
  paddingHorizontal: Spacing.base,
  fontSize: Typography.fontSize.base,
  color: Colors.text,
};
```

### Section Header
```typescript
const sectionHeader = {
  fontSize: Typography.fontSize.xl,
  fontWeight: Typography.fontWeight.bold,
  color: Colors.text,
  marginBottom: Spacing.md,
};
```

### Screen Container
```typescript
const container = {
  flex: 1,
  backgroundColor: Colors.background,
};
```

---

## 💡 Quick Conversions

### Old → New

| Old | New |
|-----|-----|
| `backgroundColor: '#FFF'` | `backgroundColor: Colors.surface` |
| `backgroundColor: '#F5F5F5'` | `backgroundColor: Colors.background` |
| `color: '#333'` | `color: Colors.text` |
| `color: '#666'` | `color: Colors.textSecondary` |
| `color: '#999'` | `color: Colors.textTertiary` |
| `padding: 15` | `padding: Spacing.base` |
| `padding: 20` | `padding: Spacing.lg` |
| `borderRadius: 10` | `borderRadius: BorderRadius.base` |
| `borderRadius: 15` | `borderRadius: BorderRadius.md` |
| `fontSize: 16` | `fontSize: Typography.fontSize.base` |
| `fontSize: 18` | `fontSize: Typography.fontSize.lg` |
| `fontWeight: 'bold'` | `fontWeight: Typography.fontWeight.bold` |

---

## ✅ Before/After Example

### Before
```typescript
const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#FF8C42',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
});
```

### After
```typescript
import { Colors, Spacing, BorderRadius, Shadows, Typography } from '@/constants/designSystem';

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.base,
    marginBottom: Spacing.base,
    ...Shadows.base,
  },
  title: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.full,
    ...Shadows.sm,
  },
});
```

---

## 🎯 Best Practices

1. **Always import the design system** at the top of your file
2. **Never use magic numbers** - use design tokens
3. **Be consistent** - same spacing for similar elements
4. **Use semantic colors** - `Colors.error` for errors, not random red
5. **Layer shadows properly** - sm for buttons, md for cards
6. **Match text hierarchy** - bigger = bolder = more important

---

## 🚫 Don't Do This

```typescript
// ❌ Magic numbers
padding: 17,
fontSize: 19,
borderRadius: 13,

// ❌ Hardcoded colors
backgroundColor: '#FF6B35',
color: '#333',

// ❌ Inline styles without tokens
style={{ padding: 15, margin: 10 }}

// ❌ Inconsistent spacing
marginTop: 15,
marginBottom: 18,
paddingLeft: 12,
paddingRight: 20,
```

---

## ✅ Do This Instead

```typescript
// ✅ Use design tokens
padding: Spacing.lg,
fontSize: Typography.fontSize.xl,
borderRadius: BorderRadius.md,

// ✅ Use color constants
backgroundColor: Colors.primary,
color: Colors.text,

// ✅ Create a style with tokens
const myStyle = {
  padding: Spacing.base,
  margin: Spacing.sm,
};

// ✅ Consistent spacing
marginVertical: Spacing.base,
paddingHorizontal: Spacing.lg,
```

---

## 🔍 Finding the Right Values

### For Spacing
- **xs/sm**: Small gaps, icon margins
- **md/base**: Default padding, margins
- **lg/xl**: Section spacing, large padding
- **2xl+**: Page margins, major sections

### For Shadows
- **sm**: Buttons, small cards
- **base/md**: Standard cards
- **lg/xl**: Modals, overlays

### For Border Radius
- **sm**: Tags, badges
- **base**: Buttons, inputs
- **md**: Cards
- **lg**: Large cards, modals
- **full**: Circles, pills

---

Print this out or keep it handy while styling!
