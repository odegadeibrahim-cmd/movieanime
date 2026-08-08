# IBRODE Business Website

Welcome to the IBRODE business website project! This project is built using Next.js and is designed to provide a professional online presence for the IBRODE business.

## Project Structure

The project is organized as follows:

```
ibrode-business-site
├── app
│   ├── about
│   │   └── page.tsx
│   ├── contact
│   │   └── page.tsx
│   ├── services
│   │   └── page.tsx
│   ├── privacy
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── robots.ts
│   ├── sitemap.ts
│   └── not-found.tsx
├── components
│   ├── footer.tsx
│   ├── header.tsx
│   ├── logo.tsx
│   ├── sections
│   │   ├── hero.tsx
│   │   ├── services.tsx
│   │   ├── about.tsx
│   │   ├── testimonials.tsx
│   │   └── contact.tsx
│   └── ui
│       ├── button.tsx
│       └── container.tsx
├── lib
│   ├── metadata.ts
│   ├── site-data.ts
│   └── utils.ts
├── public
│   ├── favicon.svg
│   ├── robots.txt
│   ├── site.webmanifest
│   └── sitemap.xml
├── styles
│   └── globals.css
├── .env.example
├── .eslintrc.json
├── .gitignore
├── next.config.js
├── netlify.toml
├── package.json
├── tsconfig.json
├── next-env.d.ts
└── postcss.config.js
```

## Features

- **Responsive Design**: The website is designed to be fully responsive, ensuring a great user experience on all devices.
- **SEO Ready**: The project includes SEO-friendly title tags and meta descriptions for better visibility on search engines.
- **Contact Information**: Easily accessible contact information including phone, email, and address.
- **Service Overview**: Detailed pages outlining the services offered by IBRODE.
- **Privacy Policy**: A dedicated page for the privacy policy to ensure compliance with regulations.

## Getting Started

To get started with the project, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd ibrode-business-site
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Run the development server:
   ```
   npm run dev
   ```

5. Open your browser and go to `http://localhost:3000` to view the website.

## Deployment

This project is configured for deployment on Netlify. To deploy:

1. Push your code to a Git repository (GitHub, GitLab, etc.).
2. Connect your repository to Netlify.
3. Set the build command to `npm run build` and the publish directory to `out`.

## Contact

For any inquiries, please reach out to us at:

- **Phone**: (123) 456-7890
- **Email**: info@ibrode.com
- **Address**: 123 IBRODE St, Business City, BC 12345

Thank you for checking out the IBRODE business website project!