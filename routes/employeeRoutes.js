const router = require("express").Router();
const ctrl = require("../controllers/menuController");
const auth = require("../middleware/auth");

// Page publique
router.get("/page", ctrl.renderMenuPage); // GET /menu/page → pour afficher la page EJS

// API JSON
router.get("/", ctrl.getAll);          // GET /api/menu
router.post("/", auth, ctrl.create);   // POST /api/menu
router.put("/:id", auth, ctrl.update); // PUT /api/menu/:id
router.delete("/:id", auth, ctrl.delete); // DELETE /api/menu/:id

module.exports = router;
