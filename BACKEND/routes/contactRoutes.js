const router = require("express").Router();
const { createContact, getAllContacts } = require("../controllers/contactController");
const auth = require("../middleware/authMiddleware");

router.post("/", createContact);
router.get("/", auth, getAllContacts);

module.exports = router;
