const express = require("express");
const router = express.Router();

// marker D <b id="ghvf-canary-js-1" title="ghvf-attr">GHVF-CANARY-JS-1</b>
router.get("/echo", (req, res) => {
  res.send("<p>" + req.query.msg + "</p>");
});
// marker E <i id="ghvf-canary-js-2" data-ghvf="1">GHVF-CANARY-JS-2</i>

module.exports = router;
