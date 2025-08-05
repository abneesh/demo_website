# Super Fine Imaging Solution - Imaging & Printing Website

A comprehensive imaging and printing solutions e-commerce website built with Node.js, Express, and Bootstrap.

## 🚀 Features

- **Modern Design**: Responsive design with Bootstrap 5
- **Product Categories**: Inkjet Printers, Laser Printers, Large Format Printers, 3D Printers
- **Product Details**: Detailed product pages with specifications
- **Shopping Cart**: Add to cart functionality with local storage
- **Search**: Product search functionality
- **Contact Form**: Contact page with form validation
- **About Page**: Company information and team details
- **API Endpoints**: RESTful API for product data

## 🛠️ Technologies Used

- **Backend**: Node.js, Express.js
- **Frontend**: EJS templating, Bootstrap 5, Font Awesome
- **Styling**: Custom CSS with animations and responsive design
- **JavaScript**: Vanilla JS for interactivity
- **Security**: Helmet.js for security headers
- **Performance**: Compression middleware

## 📦 Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd demo_computer
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the server**:
   ```bash
   npm start
   ```

4. **For development with auto-restart**:
   ```bash
   npm run dev
   ```

5. **Open your browser** and navigate to `http://localhost:3000`

## 📁 Project Structure

```
demo_computer/
├── server.js              # Main server file
├── package.json           # Dependencies and scripts
├── README.md             # Project documentation
├── views/                # EJS templates
│   ├── partials/         # Header and footer partials
│   ├── index.ejs         # Homepage
│   ├── category.ejs      # Product category pages
│   ├── product.ejs       # Individual product pages
│   ├── about.ejs         # About page
│   ├── contact.ejs       # Contact page
│   └── 404.ejs          # Error page
└── public/              # Static files
    ├── css/
    │   └── style.css    # Custom styles
    ├── js/
    │   └── main.js      # Client-side JavaScript
    └── images/          # Product images (placeholder)
```

## 🌐 Pages and Routes

### Main Pages
- **Homepage** (`/`) - Featured products and categories
- **Inkjet Printers** (`/inkjet-printers`) - Inkjet printer category page
- **Laser Printers** (`/laser-printers`) - Laser printer category page
- **Large Format Printers** (`/large-format-printers`) - Large format printer category page
- **3D Printers** (`/3d-printers`) - 3D printer category page
- **About** (`/about`) - Company information
- **Contact** (`/contact`) - Contact form and information

### Product Pages
- **Product Details** (`/product/:category/:id`) - Individual product pages

### API Endpoints
- **All Products** (`/api/products`) - JSON data for all products
- **Category Products** (`/api/products/:category`) - JSON data for specific category

## 🎨 Features Implemented

### Frontend Features
- Responsive navigation with dropdown menus
- Hero section with call-to-action buttons
- Product cards with hover effects
- Shopping cart with local storage
- Product search modal
- Contact form with validation
- Smooth scrolling and animations
- Loading states and notifications

### Backend Features
- Express.js server with middleware
- EJS templating engine
- Static file serving
- Error handling (404 and 500 pages)
- Security headers with Helmet
- GZIP compression
- CORS support

### Sample Data
The website includes sample data for:
- **Inkjet Printers**: HP OfficeJet Pro 9015e, Canon PIXMA TR8620, Epson EcoTank ET-4760
- **Laser Printers**: Brother HL-L3270CDW, HP LaserJet Pro M404dn, Canon imageCLASS MF445dw
- **Large Format Printers**: Epson SureColor P800, Canon imagePROGRAF PRO-300, HP DesignJet T230
- **3D Printers**: Formlabs Form 3, Ultimaker S3, Prusa i3 MK3S+

## 🔧 Customization

### Adding New Products
Edit the `hardwareData` object in `server.js` to add new products:

```javascript
const hardwareData = {
  processors: [
    {
      id: 3,
      name: "New Processor",
      brand: "Brand",
      cores: 16,
      threads: 32,
      baseSpeed: "3.5 GHz",
      boostSpeed: "5.0 GHz",
      price: "₹49999",
      image: "/images/new-processor.jpg"
    }
  ]
};
```

### Styling
Modify `public/css/style.css` to customize the appearance:
- Colors are defined in CSS variables at the top
- Responsive breakpoints are included
- Hover effects and animations can be adjusted

### JavaScript Functionality
Update `public/js/main.js` to add new features:
- Shopping cart functionality
- Search capabilities
- Form handling
- Animations and interactions

## 🚀 Deployment

### Local Development
```bash
npm run dev  # Uses nodemon for auto-restart
```

### Production
```bash
npm start    # Standard Node.js start
```

### Environment Variables
Create a `.env` file for production settings:
```
NODE_ENV=production
PORT=3000
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Mohit Tanwar**
- GitHub: [Your GitHub Profile]
- Email: [Your Email]

## 🙏 Acknowledgments

- Bootstrap team for the excellent CSS framework
- Font Awesome for the icons
- Express.js community for the robust web framework
