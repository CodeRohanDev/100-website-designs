# 5 Salon Website Designs

This workspace contains 5 completely different salon website designs, each with unique color themes and design approaches. All websites share the same content but have distinct visual identities with professional Unsplash images.

## Websites Overview

### 1. Saloon One - "Luxe Salon" 
**Theme:** Elegant Gold & Black (Luxury)
- **Colors:** Gold (#D4AF37), Black (#1a1a1a), Cream (#F5F5DC)
- **Fonts:** Playfair Display, Lato
- **Style:** Sophisticated, high-end luxury aesthetic with gold accents
- **Hero Image:** Luxury salon interior

### 2. Saloon Two - "Bloom Beauty"
**Theme:** Modern Pink & White (Contemporary)
- **Colors:** Hot Pink (#FF69B4), Light Pink (#FFB6C1), White
- **Fonts:** Poppins, Inter
- **Style:** Fresh, modern, vibrant with rounded corners and gradients
- **Hero Image:** Modern salon interior

### 3. Saloon Three - "Nature's Touch"
**Theme:** Earthy Green & Cream (Natural/Organic)
- **Colors:** Forest Green (#2D5016), Sage (#87A96B), Cream (#FAF3E0)
- **Fonts:** Merriweather, Lora
- **Style:** Natural, organic, earthy with warm tones
- **Hero Image:** Natural salon setting

### 4. Saloon Four - "Vivid Salon"
**Theme:** Bold Purple & Navy (Vibrant)
- **Colors:** Purple (#6A0DAD), Violet (#8A2BE2), Navy (#001F3F)
- **Fonts:** Montserrat, Raleway
- **Style:** Bold, energetic, vibrant with strong contrasts
- **Hero Image:** Vibrant salon interior

### 5. Saloon Five - "Pure Salon"
**Theme:** Minimalist Teal & Gray (Clean/Modern)
- **Colors:** Teal (#008080), Gray (#333333), Light Gray (#F5F5F5)
- **Fonts:** Oswald, Roboto
- **Style:** Clean, minimalist, modern with sharp lines
- **Hero Image:** Minimalist salon interior

## Pages Included (All Websites)

Each website includes the following pages:

### Home Page
- Hero section with background image from Unsplash
- Features section highlighting key benefits
- Services preview with icons
- Testimonials preview
- Call-to-action section

### About Page
- Company story and mission
- Team member profiles with photos
- Values and approach

### Services Page
- Comprehensive service listings
- Pricing information
- Service categories (Hair, Spa, Nails)

### Gallery Page
- 12 professional salon images from Unsplash
- Hover effects and animations
- Responsive grid layout

### Testimonials Page
- 6 client reviews with ratings
- Star ratings display
- Professional layout

### Contact Page
- Contact form with validation
- Business information
- Hours of operation
- Location details

### Legal Page
- Privacy policy
- Terms of service
- Cancellation policy
- Health & safety information

## Enhanced Features

### Header/Navigation
- Sticky navigation bar
- Mobile-responsive menu
- Smooth transitions
- Brand logo and styling

### Footer
- 4-column layout
- Social media icons
- Quick links
- Business hours
- Contact information
- Copyright and legal links

### Images
- Hero sections use high-quality Unsplash images
- Gallery pages feature 12 professional salon photos
- Hover effects and zoom animations
- Optimized with Next.js Image component

## Technology Stack

- **Framework:** Next.js 16.1.4
- **React:** 19.2.3
- **Styling:** Tailwind CSS 4
- **TypeScript:** 5
- **Fonts:** Google Fonts
- **Images:** Unsplash API

## Running the Projects

To run any of the salon websites:

```bash
# Navigate to the project folder
cd saloon-one  # or saloon-two, saloon-three, saloon-four, saloon-five

# Install dependencies (if not already installed)
npm install

# Run development server
npm run dev
```

The website will be available at `http://localhost:3000`

## Image Configuration

All projects are configured to load images from Unsplash via Next.js Image optimization. The `next.config.ts` file includes:

```typescript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'images.unsplash.com',
    },
  ],
}
```

## Content Highlights

### Homepage Sections
1. **Hero** - Full-screen background image with overlay and CTA buttons
2. **Features** - 3-column grid highlighting key benefits
3. **Services** - Service cards with icons and descriptions
4. **Testimonials** - Client reviews preview
5. **Call-to-Action** - Final conversion section

### Gallery Images
Each gallery includes professional photos of:
- Salon interiors
- Hair styling work
- Beauty treatments
- Nail art
- Spa services
- Client transformations

## Design Philosophy

Each design was created to appeal to different target audiences:

1. **Luxe Salon** - High-end clientele seeking premium services with elegant gold and black theme
2. **Bloom Beauty** - Young, trendy customers wanting modern styles with fresh pink and white colors
3. **Nature's Touch** - Eco-conscious clients preferring organic products with earthy green tones
4. **Vivid Salon** - Bold personalities seeking dramatic transformations with vibrant purple theme
5. **Pure Salon** - Minimalists appreciating clean, sophisticated design with teal and gray palette

## Customization

To customize for your salon:

1. **Update Business Information**
   - Edit contact details in Footer and Contact pages
   - Update business hours
   - Change location information

2. **Replace Images**
   - Update Unsplash URLs in hero sections
   - Replace gallery images with your own photos
   - Add your logo

3. **Modify Services**
   - Edit service descriptions in Services page
   - Update pricing
   - Add or remove service categories

4. **Customize Colors**
   - Modify color variables in `globals.css`
   - Update Tailwind classes throughout components

5. **Update Content**
   - Edit testimonials with real client reviews
   - Update team member information
   - Customize about page content

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Features

- Next.js Image optimization
- Lazy loading for images
- Responsive images with srcset
- Optimized fonts from Google Fonts
- CSS optimization with Tailwind
- Fast page transitions

## Accessibility

- Semantic HTML structure
- Alt text for all images
- Keyboard navigation support
- ARIA labels where appropriate
- Color contrast compliance
- Responsive design for all devices

## License

This project is for demonstration purposes. Replace all placeholder content with your actual business information before deployment.

## Support

For questions or issues, please refer to:
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Unsplash API Documentation](https://unsplash.com/developers)
