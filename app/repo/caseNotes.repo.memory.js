class CaseNotesRepoMemory {
  constructor() {
    this.notes = new Map(); // id -> note
  }

  async create(note) {
    this.notes.set(note.id, note);
    return note;
  }

  async findById(id) {
    return this.notes.get(id) || null;
  }

  async findByCaseId(caseId) {
    const all = Array.from(this.notes.values());
    return all
      .filter(n => n.caseId === caseId)
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  }
}

module.exports = { CaseNotesRepoMemory };
