const express= require('express');
const router=express.Router();
const linkController=require("../controllers/linkControllers");

router.post('/links',linkController.createShort);
router.get('/links',linkController.listLinks);
router.get('/links/:code/stats',linkController.getStats);
router.delete("/links/:code", linkController.deleteLink);
module.exports=router;