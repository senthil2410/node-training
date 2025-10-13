import express from "express"
import { handleLogin, handleUserDashboard } from "../controller/userController.js";
import authenticate from "../middleware/authenticate.js";
import authorize from "../middleware/authorize.js";

const router=express.Router();

router.post("/login",handleLogin);
router.get("/dashboard",authenticate,authorize("admin"),handleUserDashboard);

export default router;



