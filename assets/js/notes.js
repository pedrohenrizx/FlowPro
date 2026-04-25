let allNotes = [];
let currentNoteId = null;

document.addEventListener('DOMContentLoaded', () => {
    if (Parse.User.current()) {
        loadNotes();
    }
});

async function loadNotes() {
    const user = Parse.User.current();
    if (!user) return;

    const listEl = document.getElementById('notes-list');
    listEl.innerHTML = '<div class="p-4 text-center text-gray-500">Loading notes...</div>';

    const Note = Parse.Object.extend("Note");
    const query = new Parse.Query(Note);
    query.equalTo("user", user);
    query.descending("updatedAt");

    try {
        allNotes = await query.find();
        renderNotesList(allNotes);
    } catch (error) {
        console.error("Error loading notes", error);
        listEl.innerHTML = '<div class="p-4 text-center text-red-500">Error loading notes.</div>';
    }
}

function renderNotesList(notesToRender) {
    const listEl = document.getElementById('notes-list');
    listEl.innerHTML = '';

    if (notesToRender.length === 0) {
        listEl.innerHTML = '<div class="p-8 text-center text-gray-500 text-sm">No notes found. Create one!</div>';
        return;
    }

    notesToRender.forEach(note => {
        const title = escapeHTML(note.get('title') || 'Untitled Note');
        let contentPreview = note.get('content') || 'No content';
        contentPreview = contentPreview.replace(/<[^>]+>/g, ''); // Strip simple html
        if (contentPreview.length > 50) contentPreview = contentPreview.substring(0, 50) + '...';

        const dateStr = note.updatedAt.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

        const div = document.createElement('div');
        div.className = `p-4 border-b border-gray-100 dark:border-gray-700/50 cursor-pointer hover:bg-indigo-50 dark:hover:bg-gray-700 transition-colors ${currentNoteId === note.id ? 'bg-indigo-50 dark:bg-gray-700 border-l-4 border-l-primary' : ''}`;
        div.onclick = () => openNote(note.id);

        div.innerHTML = `
            <div class="flex justify-between items-start mb-1">
                <h3 class="font-medium text-gray-900 dark:text-white text-sm truncate pr-2 flex-1">${title}</h3>
                <span class="text-xs text-gray-400 whitespace-nowrap">${dateStr}</span>
            </div>
            <p class="text-xs text-gray-500 dark:text-gray-400 truncate">${escapeHTML(contentPreview)}</p>
        `;
        listEl.appendChild(div);
    });
}

function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g,
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

function searchNotes() {
    const query = document.getElementById('search-notes').value.toLowerCase();
    if (!query) {
        renderNotesList(allNotes);
        return;
    }

    const filtered = allNotes.filter(note => {
        const title = (note.get('title') || '').toLowerCase();
        const content = (note.get('content') || '').toLowerCase();
        return title.includes(query) || content.includes(query);
    });

    renderNotesList(filtered);
}

function createNewNote() {
    currentNoteId = null;
    document.getElementById('note-title').value = '';
    document.getElementById('note-content').value = '';
    document.getElementById('current-note-id').value = '';

    showEditor();
    renderNotesList(allNotes); // Removes active selection
    document.getElementById('note-title').focus();
    document.getElementById('btn-delete-note').classList.add('hidden');
}

function openNote(id) {
    const note = allNotes.find(n => n.id === id);
    if (!note) return;

    currentNoteId = id;
    document.getElementById('current-note-id').value = id;
    document.getElementById('note-title').value = note.get('title') || '';
    document.getElementById('note-content').value = note.get('content') || '';

    showEditor();
    renderNotesList(allNotes); // Updates active selection styling
    document.getElementById('btn-delete-note').classList.remove('hidden');
}

function showEditor() {
    document.getElementById('empty-editor-state').style.display = 'none';
    document.getElementById('editor-container').style.display = 'flex';
}

async function saveNote() {
    const user = Parse.User.current();
    if (!user) return;

    const btn = document.getElementById('btn-save-note');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-2"></i> Saving...';
    btn.disabled = true;

    const id = document.getElementById('current-note-id').value;
    const title = document.getElementById('note-title').value || 'Untitled Note';
    const content = document.getElementById('note-content').value;

    const Note = Parse.Object.extend("Note");
    let note;

    if (id) {
        // Update existing
        note = allNotes.find(n => n.id === id);
    } else {
        // Create new
        note = new Note();
        note.set("user", user);
    }

    note.set("title", title);
    note.set("content", content);

    try {
        await note.save();

        btn.innerHTML = '<i class="fa-solid fa-check mr-2"></i> Saved';
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
        }, 2000);

        if (!id) {
            currentNoteId = note.id;
            document.getElementById('current-note-id').value = note.id;
            document.getElementById('btn-delete-note').classList.remove('hidden');
        }

        await loadNotes(); // Reload list to update dates and snippets
        renderNotesList(allNotes); // maintain selection
    } catch (error) {
        console.error("Error saving note", error);
        alert("Failed to save note.");
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
}

async function deleteCurrentNote() {
    const id = document.getElementById('current-note-id').value;
    if (!id) return;

    if (!confirm('Are you sure you want to delete this note?')) return;

    const note = allNotes.find(n => n.id === id);
    if (!note) return;

    try {
        await note.destroy();
        currentNoteId = null;
        document.getElementById('editor-container').style.display = 'none';
        document.getElementById('empty-editor-state').style.display = 'flex';
        await loadNotes();
    } catch (error) {
        console.error("Error deleting note", error);
        alert("Failed to delete note.");
    }
}
