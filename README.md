# Global Tech Engineering Website

A professional static website for Global Tech Engineering - a leading manufacturer of Mechanical Seals, Rotary Joints, and Seal Support Systems for industrial applications.

## Features

- Responsive design with modern UI/UX
- Multiple pages covering products, industries, quality, and contact information
- Animated elements using AOS (Animate On Scroll) library
- Interactive product slider
- Mobile-friendly navigation
- SEO optimized with meta tags

## Technologies Used

- HTML5
- CSS3 (custom styles in `css/style.css`)
- JavaScript (custom scripts in `js/main.js`)
- Font Awesome icons
- Google Fonts (Poppins)
- AOS Animation Library

## Running the Website

### Method 1: Using Python (Recommended)

If you have Python installed, run:

```bash
python3 -m http.server 8000
```

Then open your browser and navigate to:
```
http://localhost:8000
```

### Method 2: Using Node.js

If you have Node.js installed, you can use `http-server`:

```bash
npx http-server -p 8000
```

Then open your browser and navigate to:
```
http://localhost:8000
```

### Method 3: Using PHP

If you have PHP installed:

```bash
php -S localhost:8000
```

Then open your browser and navigate to:
```
http://localhost:8000
```

### Method 4: Direct File Opening

You can also open `index.html` directly in your browser by double-clicking the file. However, some features may not work properly without a local server.

## Website Structure

```
.
├── index.html                          # Homepage
├── about.html                          # About page
├── contact.html                        # Contact page
├── industries.html                     # Industries overview
├── products.html                       # Products overview
├── quality.html                        # Quality policy
├── industry-*.html                     # Individual industry pages
├── product-*.html                      # Individual product pages
├── css/
│   └── style.css                       # Main stylesheet
├── js/
│   └── main.js                         # Main JavaScript file
└── README.md                           # This file
```

## Pages

- **Home** (`index.html`) - Landing page with hero section, about, industries, products, quality, and testimonials
- **About** (`about.html`) - Company information and history
- **Industries** (`industries.html`) - Industries served with detailed pages for each sector
- **Products** (`products.html`) - Product catalog with detailed pages for each product line
- **Quality** (`quality.html`) - Quality policy and certifications
- **Contact** (`contact.html`) - Contact form and company details

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

To make changes to the website:

1. Edit HTML files for content changes
2. Modify `css/style.css` for styling updates
3. Update `js/main.js` for functionality changes
4. Refresh your browser to see changes

## Notes

- The website uses external CDN links for Font Awesome and AOS library
- Images are loaded from Unsplash via CDN
- No build process or compilation required
- All assets are loaded from CDN, so an internet connection is required for full functionality

## Support

For any issues or questions, please contact the development team.
