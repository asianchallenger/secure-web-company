const Contact = require("../models/Contact");

exports.createContact = async (req, res) => {
  const contact = await Contact.create(req.body);
  res.status(201).json({ success: true });
};

exports.getAllContacts = async (req, res) => {
  const contacts = await Contact.find();
  res.json(contacts);
};
