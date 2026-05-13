const express = require("express");

const router = express.Router();

const {

    addResult,

    getResults,

    deleteResult,

    updateResult,

} = require("../controllers/resultController");


router.post("/", addResult);

router.get("/", getResults);
router.delete(
    "/:id",
    deleteResult
);
router.put(
    "/:id",
    updateResult
);


module.exports = router;