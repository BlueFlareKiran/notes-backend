import express from 'express'
const router = express.Router();
import { notes } from '../db/notes.js';
import { createNote, deleteNote, getNoteById, getNotes, searchNote, updateNote } from '../controllers/noteController.js';


router.get('/', getNotes);
router.post('/', createNote);
router.get('/search', searchNote);
router.get('/:id', getNoteById);
router.delete('/:id', deleteNote);
router.put('/:id', updateNote);

export default router;