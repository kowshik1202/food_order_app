const express =require("express")
const { testApiController } = require("../controllers/testController")
const router =express.Router()

router.get("/",testApiController)

module.exports = router
