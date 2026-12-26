# Sansha Synergy Enterprises Website

A responsive corporate website for Sansha Synergy Enterprises, showcasing civil and telecom infrastructure services, project capabilities, project photographs, contact details, and WhatsApp enquiry access.

## Features

- Responsive desktop and mobile design
- Sticky navigation with mobile menu
- Full-width infrastructure hero section
- About and company overview
- Civil and telecom service cards
- Project gallery using real project photographs
- Office address and telephone details
- WhatsApp enquiry link
- Dynamic copyright year
- Corporate navy, gold, and light-gray color palette

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts
  - Montserrat
  - Poppins
  - Inter

No framework, package manager, or build step is required.

## Project Structure

```text
SSE_Website_1/
|-- index.html
|-- README.md
|-- Action/
|   `-- index_action.js
|-- Assets/
|   |-- Herosection_img1.jpg
|   |-- Expertise_img_1.jpg
|   |-- Expertise_img_6.jpg
|   `-- G1.jpg to G12.jpg
`-- Styling/
    `-- index_styling.css
```

## Local Preview

Open `index.html` directly in a browser, or run a local static server from the parent directory:

```powershell
cd D:\Income_Projects\Sansha_Website_Development
python -m http.server 5500
```

Then open:

```text
http://localhost:5500/SSE_Website_1/
```

The Python command requires Python to be installed. VS Code Live Server can also serve the project.

## Customization

### Brand Colors

Main theme variables are defined near the top of `Styling/index_styling.css`:

```css
--navy: #192F72;
--gold: #D3A629;
--light: #F5F7FA;
```

### Contact Information

Update the telephone and office details in `index.html`:

- Phone link: `tel:+919344829638`
- Phone display: `9344829638`
- WhatsApp: `https://wa.me/919344829638`
- Office address: update the text inside the `<address>` element

Ensure the WhatsApp number includes the international country code and contains no spaces or symbols.

### Images

Place or replace project images in the `Assets` directory. Preserve the filenames used in `index.html`, or update the corresponding `src` attributes.

Before deployment, remove image metadata containing sensitive location or device information.

### Navigation

Navigation links use page section anchors:

- `#home`
- `#about`
- `#expertise`
- `#projects`
- `#contact`

## Deployment

This static site can be deployed to Netlify, Vercel, GitHub Pages, Apache, Nginx, or standard web hosting.

1. Upload the complete `SSE_Website_1` directory.
2. Set `index.html` as the entry document.
3. Configure the domain and DNS records.
4. Enable HTTPS/SSL.
5. Redirect HTTP traffic to HTTPS.
6. Verify all styles, scripts, and image paths after deployment.

For a route such as `/enterprises`, the server or hosting provider must serve `SSE_Website_1/index.html` at that route.

## Recommended Security Headers

Configure these headers in the deployment platform or web server:

```text
Content-Security-Policy: default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; script-src 'self'
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), camera=(), microphone=()
X-Frame-Options: SAMEORIGIN
```

For production, a stricter CSP should be tested because the current stylesheet and script are bundled as local files.

## Browser Support

The design uses modern HTML, CSS Grid, CSS Flexbox, and standard JavaScript APIs. It is compatible with current versions of Chrome, Edge, Firefox, and Safari.

## Maintenance

- Review contact details periodically.
- Replace outdated project photographs as required.
- Optimize large images before deployment to improve page speed.
- Test the mobile navigation and WhatsApp link after domain changes.
- Run responsive and accessibility checks after major layout updates.
