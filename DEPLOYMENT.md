# Deployment Guide for SuperFine Imaging Solution

## 📋 Prerequisites

1. **GitHub Account**: Ensure you have access to the repository `https://github.com/abneesh/demo_website.git`
2. **Render Account**: Sign up at [render.com](https://render.com) if you haven't already

## 🚀 Step 1: Push Code to GitHub

Since the code is ready but needs authentication, follow these steps:

### Option A: Manual Upload
1. Go to `https://github.com/abneesh/demo_website`
2. Click "uploading an existing file" or "Add file" > "Upload files"
3. Upload all the files from this directory (except `node_modules/`)
4. Commit with message: "Initial commit: SuperFine Imaging Solution website"

### Option B: Command Line (if you have access)
```bash
# If you have GitHub CLI or proper authentication
git push -u origin master
```

## 🌐 Step 2: Deploy on Render

### 2.1 Connect Repository
1. Go to [render.com](https://render.com) and sign in
2. Click "New +" and select "Web Service"
3. Connect your GitHub account if not already connected
4. Select the repository: `abneesh/demo_website`
5. Click "Connect"

### 2.2 Configure Deployment Settings
Fill in the following settings:

**Basic Settings:**
- **Name**: `superfine-imaging-solution`
- **Region**: Choose closest to your users (e.g., Singapore for Asia)
- **Branch**: `master` (or `main` if that's your default)
- **Root Directory**: Leave empty (unless code is in a subdirectory)

**Build & Deploy:**
- **Runtime**: `Node`
- **Build Command**: `npm install`
- **Start Command**: `npm start`

**Environment:**
- **Node Version**: `18` (or latest LTS)

### 2.3 Environment Variables (Optional)
Add these if needed:
- `NODE_ENV`: `production`
- `PORT`: `3000` (Render will override this automatically)

### 2.4 Advanced Settings
- **Auto-Deploy**: `Yes` (deploys automatically on git push)
- **Health Check Path**: `/` (optional)

## 📁 Project Structure
```
demo_computer/
├── package.json          # Dependencies and scripts
├── server.js             # Main server file
├── .gitignore           # Git ignore rules
├── README.md            # Project documentation
├── DEPLOYMENT.md        # This deployment guide
├── views/               # EJS templates
│   ├── partials/        # Header and footer
│   ├── index.ejs        # Homepage
│   ├── category.ejs     # Product categories
│   ├── product.ejs      # Product details
│   ├── about.ejs        # About page
│   ├── contact.ejs      # Contact page
│   ├── 404.ejs          # Error page
│   └── error.ejs        # Server error page
└── public/              # Static assets
    ├── css/style.css    # Custom styles
    ├── js/main.js       # Client-side JavaScript
    └── images/logo.svg  # Company logo
```

## 🔧 Key Features Deployed

### Product Categories
- **Inkjet Printers**: `/inkjet-printers`
- **Laser Printers**: `/laser-printers`
- **Large Format Printers**: `/large-format-printers`
- **3D Printers**: `/3d-printers`

### API Endpoints
- `GET /api/products` - All products
- `GET /api/products/:category` - Products by category

### Pages
- Homepage: `/`
- About: `/about`
- Contact: `/contact`
- Product Details: `/product/:category/:id`

## 🌍 Expected URLs After Deployment

Once deployed on Render, your website will be available at:
- **Primary URL**: `https://superfine-imaging-solution.onrender.com`
- **Custom Domain** (if configured): Your custom domain

## 🔍 Testing Deployment

After deployment, test these key features:
1. **Homepage loads** with all categories
2. **Navigation works** between pages
3. **Product pages display** correctly
4. **Contact form** is functional
5. **API endpoints** return JSON data
6. **Mobile responsiveness** works

## 🛠️ Troubleshooting

### Common Issues:

**Build Fails:**
- Check that `package.json` is in the root directory
- Ensure all dependencies are listed in `package.json`
- Verify Node.js version compatibility

**App Crashes:**
- Check Render logs for error messages
- Ensure `PORT` environment variable is used: `process.env.PORT || 3000`
- Verify all required files are committed to git

**Static Files Not Loading:**
- Ensure `public/` directory is committed to git
- Check that Express static middleware is configured correctly

### Render Logs:
Access logs via Render dashboard:
1. Go to your service dashboard
2. Click "Logs" tab
3. Monitor for any errors during startup

## 📞 Support

If you encounter issues:
1. Check Render documentation: [render.com/docs](https://render.com/docs)
2. Review application logs in Render dashboard
3. Ensure all environment variables are set correctly

## 🎉 Success!

Once deployed successfully, your SuperFine Imaging Solution website will be live and accessible worldwide!

**Features Available:**
- ✅ Responsive design for all devices
- ✅ Product catalog with Indian pricing (₹)
- ✅ Shopping cart functionality
- ✅ Contact forms
- ✅ Professional company branding
- ✅ SEO-friendly URLs
- ✅ Fast loading with optimized assets
