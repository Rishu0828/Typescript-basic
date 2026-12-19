import { Router } from "express";
import { asyncHandler } from "../utils/error.utils.js";
import {
  createNoteController,
  getNoteController,
} from "../controllers/notes.controller.js";

const router = Router();

/**
 * POST /api/notes
 * req.body: { title: string, content: string }
 */

router.post("/", asyncHandler(createNoteController));

/**
 * GET /api/notes/:id
 * Retrieves a specific note by its ID.
 */
router.get("/:id", asyncHandler<{ id: string }>(getNoteController));

export default router;
