const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(compression());
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Sample imaging equipment data
const imagingData = {
  inkjetPrinters: [
    {
      id: 1,
      name: "HP OfficeJet Pro 9015e",
      brand: "HP",
      type: "Inkjet Printer",
      printSpeed: "22 ppm",
      connectivity: "WiFi, USB, Ethernet",
      features: "Auto Duplex, ADF",
      price: "₹19900",
      image: "/images/hp-inkjet-printer.jpg"
    },
    {
      id: 2,
      name: "Canon PIXMA TR8620",
      brand: "Canon",
      type: "Inkjet Printer",
      printSpeed: "15 ppm",
      connectivity: "WiFi, USB",
      features: "5-Color System, Auto Duplex",
      price: "₹14900",
      image: "/images/canon-inkjet-printer.jpg"
    },
    {
      id: 3,
      name: "Epson EcoTank ET-4760",
      brand: "Epson",
      type: "Inkjet Printer",
      printSpeed: "15 ppm",
      connectivity: "WiFi, USB, Ethernet",
      features: "Cartridge-Free, Auto Duplex",
      price: "₹29900",
      image: "/images/epson-ecotank-printer.jpg"
    }
  ],
  laserPrinters: [
    {
      id: 1,
      name: "Brother HL-L3270CDW",
      brand: "Brother",
      type: "Color Laser Printer",
      printSpeed: "25 ppm",
      connectivity: "WiFi, USB, Ethernet",
      features: "Auto Duplex, Mobile Print",
      price: "₹24900",
      image: "/images/brother-laser-printer.jpg"
    },
    {
      id: 2,
      name: "HP LaserJet Pro M404dn",
      brand: "HP",
      type: "Monochrome Laser",
      printSpeed: "38 ppm",
      connectivity: "USB, Ethernet",
      features: "Auto Duplex, Security",
      price: "₹17900",
      image: "/images/hp-laser-printer.jpg"
    },
    {
      id: 3,
      name: "Canon imageCLASS MF445dw",
      brand: "Canon",
      type: "Monochrome Laser MFP",
      printSpeed: "38 ppm",
      connectivity: "WiFi, USB, Ethernet",
      features: "Scan, Copy, Fax, ADF",
      price: "₹29900",
      image: "/images/canon-laser-mfp.jpg"
    }
  ],
  largeFormatPrinters: [
    {
      id: 1,
      name: "Epson SureColor P800",
      brand: "Epson",
      type: "Large Format Printer",
      printWidth: "17 inch",
      connectivity: "WiFi, USB, Ethernet",
      features: "UltraChrome HD Ink, Roll Paper",
      price: "₹1,29500",
      image: "/images/epson-large-format.jpg"
    },
    {
      id: 2,
      name: "Canon imagePROGRAF PRO-300",
      brand: "Canon",
      type: "Large Format Printer",
      printWidth: "13 inch",
      connectivity: "WiFi, USB",
      features: "10-Color Ink System, Borderless",
      price: "₹59900",
      image: "/images/canon-large-format.jpg"
    },
    {
      id: 3,
      name: "HP DesignJet T230",
      brand: "HP",
      type: "Large Format Printer",
      printWidth: "24 inch",
      connectivity: "WiFi, USB",
      features: "Mobile Printing, Compact Design",
      price: "₹99500",
      image: "/images/hp-designjet.jpg"
    }
  ],
  d3Printers: [
    {
      id: 1,
      name: "Formlabs Form 3",
      brand: "Formlabs",
      type: "SLA 3D Printer",
      buildVolume: "145 × 145 × 185 mm",
      connectivity: "WiFi, USB",
      features: "Low Force Stereolithography",
      price: "₹3,49900",
      image: "/images/formlabs-form3.jpg"
    },
    {
      id: 2,
      name: "Ultimaker S3",
      brand: "Ultimaker",
      type: "FDM 3D Printer",
      buildVolume: "230 × 190 × 200 mm",
      connectivity: "WiFi, USB, Ethernet",
      features: "Dual Extrusion, Auto Leveling",
      price: "₹4,99500",
      image: "/images/ultimaker-s3.jpg"
    },
    {
      id: 3,
      name: "Prusa i3 MK3S+",
      brand: "Prusa",
      type: "FDM 3D Printer",
      buildVolume: "250 × 210 × 210 mm",
      connectivity: "USB, SD Card",
      features: "Auto Bed Leveling, Filament Sensor",
      price: "₹74900",
      image: "/images/prusa-mk3s.jpg"
    }
  ]
};

// Routes
app.get('/', (req, res) => {
  res.render('index', {
    title: 'SuperFine Imaging Solution',
    imagingData: imagingData
  });
});

app.get('/inkjet-printers', (req, res) => {
  res.render('category', {
    title: 'Inkjet Printers',
    category: 'inkjetPrinters',
    products: imagingData.inkjetPrinters
  });
});

app.get('/laser-printers', (req, res) => {
  res.render('category', {
    title: 'Laser Printers',
    category: 'laserPrinters',
    products: imagingData.laserPrinters
  });
});

app.get('/large-format-printers', (req, res) => {
  res.render('category', {
    title: 'Large Format Printers',
    category: 'largeFormatPrinters',
    products: imagingData.largeFormatPrinters
  });
});

app.get('/3d-printers', (req, res) => {
  res.render('category', {
    title: '3D Printers',
    category: 'd3Printers',
    products: imagingData.d3Printers
  });
});

app.get('/product/:category/:id', (req, res) => {
  const { category, id } = req.params;
  const product = imagingData[category]?.find(p => p.id == id);

  if (!product) {
    return res.status(404).render('404', { title: 'Product Not Found' });
  }

  res.render('product', {
    title: product.name,
    product: product,
    category: category
  });
});

app.get('/about', (req, res) => {
  res.render('about', { title: 'About Us' });
});

app.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact Us' });
});

// API Routes
app.get('/api/products', (req, res) => {
  res.json(imagingData);
});

app.get('/api/products/:category', (req, res) => {
  const category = req.params.category;
  if (imagingData[category]) {
    res.json(imagingData[category]);
  } else {
    res.status(404).json({ error: 'Category not found' });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page Not Found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render('error', { 
    title: 'Server Error',
    error: err.message 
  });
});

app.listen(PORT, () => {
  console.log(`🚀 SuperFine Imaging Solution Website running on http://localhost:${PORT}`);
  console.log(`📱 Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
