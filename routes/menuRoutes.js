const router = require("express").Router();
const menuCtrl = require("../controllers/menuController");
const auth = require("../middleware/auth");

router.get("/", menuCtrl.getAll);
router.post("/", auth, menuCtrl.create);     // protégé
router.put("/:id", auth, menuCtrl.update);   // protégé
router.delete("/:id", auth, menuCtrl.delete);// protégé

module.exports = router;