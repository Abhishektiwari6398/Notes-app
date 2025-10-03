import { Router } from "express";
import { changeCurrentPassword, getCurrentUser, LoginUser, LogoutUser, refreshAccessToken, registerUser, updateAccountDetails, updateUserAvatar } from "../controllers/authController.js";
import { VerifyJwt } from "../middlewares/authMiddlewares.js";
import { upload } from "../middlewares/multerMiddlewares.js";

const router=Router();

router.route("/register").post(
    upload.fields([
        { name: 'avatar', maxCount: 1 }
    ]),
    registerUser);
router.route("/login").post(LoginUser);
router.route("/logout").post(VerifyJwt,LogoutUser);
router.route("/refresh-token").post(refreshAccessToken);
router.route("/current-user").get(VerifyJwt,getCurrentUser)
router.route("/update-account").patch(VerifyJwt,updateAccountDetails);
router.route("/change-password").patch(VerifyJwt,changeCurrentPassword);
router.route("/avatar").patch(VerifyJwt, upload.single("avatar"), updateUserAvatar)

export default router;