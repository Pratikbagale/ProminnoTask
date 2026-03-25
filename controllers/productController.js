const productModel = require("../models/productModel");
const PDFDocument = require("pdfkit");
const path = require("path");

// add products
exports.addProduct = (req, res) => {
  console.log("Body:", req.body);
  console.log("File:", req.file);

  const title = req.body?.title;
  const description = req.body?.description;
  const price = req.body?.price;

  if (!title || !description || !price) {
    return res.status(400).json({ message: "All fields required" });
  }

  const data = {
    seller_id: req.user.id,
    title,
    description,
    price,
    image_url: req.file ? req.file.path : null
  };

  productModel.addProduct(data, (err) => {
    if (err) return res.status(500).json(err);
    res.status(201).json({ message: "Product added" });
  });
};


exports.getProducts = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 5;
  const offset = (page - 1) * limit;

  productModel.getProductsBySeller(
    req.user.id,
    limit,
    offset,
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
};

// updating products
exports.updateProduct = (req, res) => {
  productModel.updateProduct(
    req.params.id,
    req.user.id,
    req.body,
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Updated" });
    }
  );
};

// deleting products
exports.deleteProduct = (req, res) => {
  productModel.deleteProduct(req.params.id, req.user.id, (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Deleted" });
  });
};

exports.generateProductPDF = (req, res) => {
  const productId = req.params.id;

  productModel.getProductById(productId, req.user.id, (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    const data = result[0];

    const doc = new PDFDocument();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `inline; filename=product_${productId}.pdf`
    );

    doc.pipe(res);

    // 📄 Content
    doc.fontSize(20).text("Product Details", { align: "center" });
    doc.moveDown();

    doc.fontSize(14).text(`Product Name: ${data.title}`);
    doc.moveDown();
    doc.text(`Description: ${data.description}`);
    doc.moveDown();
    doc.text(`Price: ₹${data.price}`);
    doc.moveDown();

    // 🖼️ Image
    if (data.image_url) {
      const imagePath = path.resolve(data.image_url);

      try {
        doc.text("Product Image:");
        doc.moveDown();
        doc.image(imagePath, {
          fit: [250, 250],
          align: "center"
        });
      } catch (error) {
        doc.text("Image not found");
      }
    }

    doc.end();
  });
};