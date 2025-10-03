import Router from "express";
import { VerifyJwt } from "../middlewares/authMiddlewares.js";
import { createNotes, deleteNotes, getNotes, getNotesById, updateNotes } from "../controllers/notesController.js";
const router=Router();


router.route("/create-notes").post(VerifyJwt,createNotes);
router.route("/getNotes").get(VerifyJwt,getNotes)
router.route("/:id").get(VerifyJwt,getNotesById);
router.route("/update-notes/:id").patch(VerifyJwt,updateNotes);
router.route("/delete-notes/:id").delete(VerifyJwt,deleteNotes);

export default router;