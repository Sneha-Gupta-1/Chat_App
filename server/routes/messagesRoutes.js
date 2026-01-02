const {getAllMessage, addMessage} = require("../controllers/messageController");

const router = require("express").Router();

router.post("/addmessage/",addMessage);
router.post("/getMessage",getAllMessage);



module.exports=router;