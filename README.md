# Penton Grafton Parish Council Website

A modern, accessible website for Penton Grafton Parish Council, serving the communities of Penton Mewsey, Penton Grafton, and Weyhill in Hampshire.

## Features

- ✨ Modern, clean design with a fresh look
- 📱 Fully responsive and mobile-friendly
- ♿ Accessible (WCAG compliant)
- ⚡ Fast performance with Next.js 14
- 🎨 Tailwind CSS for beautiful styling
- 📝 TypeScript for type safety and maintainability

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **React**: Version 19

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd penton-grafton-parish-council
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the production application
- `npm start` - Start the production server
- `npm run lint` - Run ESLint for code quality

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Header.tsx        # Navigation header
│   ├── Footer.tsx        # Footer
│   └── Hero.tsx          # Hero section
├── public/               # Static assets
└── README.md            # This file
```

## Deployment

The easiest way to deploy is using [Vercel](https://vercel.com):

```bash
npm install -g vercel
vercel
```

Or deploy to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## Customization

### Adding Images

Replace the placeholder gradients with actual images by:
1. Adding images to the `public/images` folder
2. Using Next.js `Image` component in the sections

### Updating Content

Edit the content in `app/page.tsx` to update:
- Section text
- Contact information
- Events and activities

### Styling

Modify colors and styles in:
- `app/globals.css` - Global CSS variables
- `tailwind.config.ts` - Tailwind configuration
- Individual components - Component-specific styles

## Accessibility Features

- Semantic HTML structure
- ARIA labels and attributes
- Keyboard navigation support
- Focus indicators
- Responsive typography
- High contrast text

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for Penton Grafton Parish Council.

## Support

For support or questions, please contact the parish council through the website contact form.
