const express = require("express");
const Note = require("../models/Note");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// GET ALL NOTES
router.get("/", auth, async (req, res) => {
  try {
    const notes = await Note.find();
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch notes" });
  }
});

// ADD NEW NOTE
router.post("/", auth, async (req, res) => {
  try {
    const { department, semester, subject, title, content } = req.body;

    const note = await Note.create({
      department,
      semester,
      subject,
      title,
      content,
    });

    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ message: "Failed to add note" });
  }
});
// UPDATE NOTE
router.put("/:id", auth, async (req, res) => {
  try {
    const { department, semester, subject, title, content } = req.body;

    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { department, semester, subject, title, content },
      { new: true }
    );

    res.json(updatedNote);
  } catch (error) {
    res.status(500).json({ message: "Failed to update note" });
  }
});

// DELETE NOTE
router.delete("/:id", auth, async (req, res) => {
  try {
    await Note.findByIdAndDelete(req.params.id);
    res.json({ message: "Note deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete note" });
  }
});


module.exports = router;
