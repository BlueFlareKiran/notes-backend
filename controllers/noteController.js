import pool from '../db/connectDB.js';
import { notes } from '../db/notes.js';

export const getNotes = async (req, res) => {
    const result = await pool.query(`select * from notes`);
    res.status(200).json({ success: true, data: result.rows });
}

export const createNote = async (req, res) => {
    const { title, content } = req.body;
    if (!title || !content) {
        return res.status(400).json({ success: false, message: "Title or Content is required." });
    }
    const result = await pool.query(`insert into notes (title,content) values ($1,$2) Returning * `,[title,content]);
    res.status(201).json({ success: true, message: "Note is Created.", data: result.rows[0] })
}

export const searchNote = async (req, res) => {
    const SearchQuery = req.query.q;
    if (!SearchQuery) {
        return res.status(400).json({ success: false, message: "Search term is required" });
    }
    const result = await pool.query(`select * from notes where title like $1`,[SearchQuery]);
    res.json({ success: true, message: "Matching notes found", data: result.rows });
}

export const getNoteById = async (req, res,next) => {
    const id = parseInt(req.params.id);
    const result = await pool.query(`select * from notes where id = $1`,[id]);
    if (result.rows.length === 0) {
        return next(new Error("Note not found"));
    }
    res.json({ success: true, message: "Matching note found", data: result.rows });
}

export const deleteNote = async (req, res) => {
    const id = parseInt(req.params.id);
    const result = await pool.query(`delete from notes where id = $1 returning *`,[id]);
    if (result.rows.length === 0) {
        return res.status(404).json({ success: false, message: "Note not found" });
    }
    res.json({ success: true, message: "The note is deleted", data: result.rows });
}

export const updateNote = async (req, res) => {
    const id = parseInt(req.params.id);
    const { title, content } = req.body;
    const result = await pool.query(`update notes set title = $1,content = $2 where id = $3 returning *`,[title,content,id]);
    res.json({ success: true, message: "The note is updated", data: result.rows[0] });
}