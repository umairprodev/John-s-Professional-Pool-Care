# /images — John's Professional Pool Care

Place your pool images in this folder and update the HTML to reference them.

## Recommended Image Names

- hero-pool.jpg         — Hero section background (1920x1080, luxury pool)
- about-pool.jpg        — About section main image
- gallery-1.jpg         — Gallery item 1 (weekly maintenance)
- gallery-2.jpg         — Gallery item 2 (mosaic re-tiling)
- gallery-3.jpg         — Gallery item 3 (crack repair)
- gallery-4.jpg         — Gallery item 4 (villa pool)
- gallery-5.jpg         — Gallery item 5 (dolphin mosaic)
- gallery-6.jpg         — Gallery item 6 (pump installation)
- gallery-7.jpg         — Gallery item 7 (full re-tiling)
- gallery-8.jpg         — Gallery item 8 (chemical treatment)

## Implementation

To use real images, replace the `.gallery-placeholder` and `.about-img-main` divs with:

```html
<img src="images/your-image.jpg" alt="Descriptive alt text for SEO" loading="lazy" />
```

For the hero section background, update styles.css:
```css
.hero-bg {
  background-image: url('../images/hero-pool.jpg');
  background-size: cover;
  background-position: center;
}
```

## Image Tips
- Use WebP format for better performance
- Compress images (aim for <200KB each for gallery)
- Always include descriptive alt text for SEO
- Use lazy loading for gallery images
