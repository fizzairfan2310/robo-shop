const Item = require("../models/itemModel");

exports.getAllItems = async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (item) {
      res.json(item);
    } else {
      res.status(404).json({ message: "Item not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createItem = async (req, res) => {
  try {
    console.log("Received file:", req.file); // Debug log
    console.log("Request body:", req.body); // Debug log
    const itemData = {
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      image: req.file ? `/uploads/${req.file.filename}` : null,
    };
    const item = new Item(itemData);
    const newItem = await item.save();
    res.status(201).json(newItem);
  } catch (error) {
    console.error("Create item error:", error); // Debug log
    res.status(400).json({ message: error.message });
  }
};

exports.updateItem = async (req, res) => {
  try {
    const itemData = {
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      image: req.file
        ? `/uploads/${req.file.filename}`
        : req.body.image || null,
    };
    const item = await Item.findByIdAndUpdate(req.params.id, itemData, {
      new: true,
    });
    if (item) {
      res.json(item);
    } else {
      res.status(404).json({ message: "Item not found" });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteItem = async (req, res) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (item) {
      res.json({ message: "Item deleted" });
    } else {
      res.status(404).json({ message: "Item not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
