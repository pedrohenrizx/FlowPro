let allNotes = [];
let currentNoteId = null;
let autoSaveTimeout = null;

document.addEventListener('DOMContentLoaded', () => {
    if (Parse.User.current()) {
        loadNotes();
    }

    // Ctrl+S / Cmd+S shortcut
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
            e.preventDefault();
            if (document.getElementById('editor-container').style.display !== 'none') {
                saveNote();
            }
        }
    });
});

async function loadNotes() {
    const user = Parse.User.current();
    if (!user) return;

    const listEl = document.getElementById('notes-list');
    listEl.innerHTML = '<div class="p-4 text-center text-gray-500">Loading notes...</div>';

    const Note = Parse.Object.extend("Note");
    const query = new Parse.Query(Note);
    query.equalTo("user", user);
    query.addDescending("isPinned");
    query.addDescending("updatedAt");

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
        const isPinned = note.get('isPinned');

        const div = document.createElement('div');
        div.className = `p-4 border-b border-gray-100 dark:border-gray-700/50 cursor-pointer hover:bg-indigo-50 dark:hover:bg-gray-700 transition-colors ${currentNoteId === note.id ? 'bg-indigo-50 dark:bg-gray-700 border-l-4 border-l-primary' : ''}`;
        div.onclick = () => openNote(note.id);

        div.innerHTML = `
            <div class="flex justify-between items-start mb-1">
                <h3 class="font-medium text-gray-900 dark:text-white text-sm truncate pr-2 flex-1 flex items-center">
                    ${isPinned ? '<i class="fa-solid fa-thumbtack text-yellow-500 mr-2 text-xs"></i>' : ''}
                    ${title}
                </h3>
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
    document.getElementById('note-preview').innerHTML = '';

    showEditor();
    renderNotesList(allNotes); // Removes active selection
    document.getElementById('note-title').focus();
    document.getElementById('btn-delete-note').classList.add('hidden');
    document.getElementById('btn-pin-note').classList.add('hidden');
}

function openNote(id) {
    const note = allNotes.find(n => n.id === id);
    if (!note) return;

    currentNoteId = id;
    document.getElementById('current-note-id').value = id;
    document.getElementById('note-title').value = note.get('title') || '';
    const content = note.get('content') || '';
    document.getElementById('note-content').value = content;

    // Update preview
    document.getElementById('note-preview').innerHTML = marked.parse(content);

    showEditor();
    renderNotesList(allNotes); // Updates active selection styling
    document.getElementById('btn-delete-note').classList.remove('hidden');

    const pinBtn = document.getElementById('btn-pin-note');
    pinBtn.classList.remove('hidden');
    if (note.get('isPinned')) {
        pinBtn.classList.add('text-yellow-500');
        pinBtn.classList.remove('text-gray-400');
    } else {
        pinBtn.classList.remove('text-yellow-500');
        pinBtn.classList.add('text-gray-400');
    }
}

function handleNoteInput() {
    // Update markdown preview immediately
    const content = document.getElementById('note-content').value;
    document.getElementById('note-preview').innerHTML = marked.parse(content);

    // Auto-save logic
    document.getElementById('save-status').textContent = 'Unsaved changes...';
    if (autoSaveTimeout) clearTimeout(autoSaveTimeout);

    autoSaveTimeout = setTimeout(() => {
        saveNote(true);
    }, 2000);
}

function showEditor() {
    document.getElementById('empty-editor-state').style.display = 'none';
    document.getElementById('editor-container').style.display = 'flex';
}

async function saveNote(isAutoSave = false) {
    const user = Parse.User.current();
    if (!user) return;

    const btn = document.getElementById('btn-save-note');
    const originalText = btn.innerHTML;

    if (!isAutoSave) {
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-2"></i> Saving...';
        btn.disabled = true;
    }

    document.getElementById('save-status').textContent = 'Saving...';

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

        if (!isAutoSave) {
            btn.innerHTML = '<i class="fa-solid fa-check mr-2"></i> Saved';
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.disabled = false;
            }, 2000);
        }

        document.getElementById('save-status').textContent = 'All changes saved';

        if (!id) {
            currentNoteId = note.id;
            document.getElementById('current-note-id').value = note.id;
            document.getElementById('btn-delete-note').classList.remove('hidden');
            document.getElementById('btn-pin-note').classList.remove('hidden');
        }

        await loadNotes(); // Reload list to update dates and snippets
        renderNotesList(allNotes); // maintain selection
    } catch (error) {
        console.error("Error saving note", error);
        document.getElementById('save-status').textContent = 'Failed to save';
        if (!isAutoSave) {
            Swal.fire('Error', 'Failed to save note.', 'error');
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
    }
}

async function deleteCurrentNote() {
    const id = document.getElementById('current-note-id').value;
    if (!id) return;

    const result = await Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#4f46e5',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!'
    });

    if (!result.isConfirmed) return;

    const note = allNotes.find(n => n.id === id);
    if (!note) return;

    try {
        await note.destroy();
        currentNoteId = null;
        document.getElementById('editor-container').style.display = 'none';
        document.getElementById('empty-editor-state').style.display = 'flex';
        await loadNotes();
        Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'success',
            title: 'Note deleted',
            showConfirmButton: false,
            timer: 3000
        });
    } catch (error) {
        console.error("Error deleting note", error);
        Swal.fire('Error', 'Failed to delete note.', 'error');
    }
}

async function togglePinCurrentNote() {
    const id = document.getElementById('current-note-id').value;
    if (!id) return;

    const note = allNotes.find(n => n.id === id);
    if (!note) return;

    const currentlyPinned = note.get('isPinned') || false;
    note.set('isPinned', !currentlyPinned);

    try {
        await note.save();
        await loadNotes(); // reloads and re-sorts
        openNote(id); // refresh button state
    } catch (error) {
        console.error('Error toggling pin', error);
        Swal.fire('Error', 'Failed to pin note.', 'error');
    }
}
