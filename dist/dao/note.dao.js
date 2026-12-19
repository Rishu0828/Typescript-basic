import NoteModel from "../models/notes.model.js";
class NoteDao {
    noteModel;
    constructor(noteModel) {
        this.noteModel = noteModel;
    }
    async createNote(note) {
        const newNote = await this.noteModel.create(note);
        return newNote;
    }
    async getNoteById(id) {
        const note = await this.noteModel.findById(id);
        return note;
    }
    async listNotes() {
        const notes = await this.noteModel.find();
        return notes;
    }
}
const NoteDaoInstance = new NoteDao(NoteModel);
export default NoteDaoInstance;
