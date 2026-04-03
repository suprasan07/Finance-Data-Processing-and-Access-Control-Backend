const express = require("express");
const {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
} = require("../controllers/recordController");

const auth = require("../middleware/auth");
const roleCheck = require("../middleware/role");

const router = express.Router();

router.post("/", auth, roleCheck("admin"), createRecord);
router.get("/", auth, getRecords);
router.put("/:id", auth, roleCheck("admin"), updateRecord);
router.delete("/:id", auth, roleCheck("admin"), deleteRecord);

module.exports = router;