const express = require("express");
const router = express.Router();
const { sendBulkMail } = require("../controllers/mailController");

router.get("/send-mails", sendBulkMail);

module.exports = router;