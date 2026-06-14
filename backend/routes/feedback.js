const router = require("express").Router()
const db = require("../db")

router.post("/",(req,res)=>{
const {email,rating,message}=req.body

db.query(
"INSERT INTO feedback(email,rating,message) VALUES(?,?,?)",
[email,rating,message],
()=> res.send("Saved")
)
})
router.get("/", (req, res) => {
  db.query("SELECT * FROM feedback", (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

module.exports = router