<?php include 'includes/header.php'; ?>
<?php include 'includes/sidebar.php'; ?>

<div class="md:ml-64 p-4 md:p-8 h-screen flex flex-col">
    <div class="flex-1 max-w-7xl mx-auto w-full flex flex-col md:flex-row gap-6 h-full overflow-hidden">

        <!-- Sidebar for Notes List -->
        <div class="w-full md:w-80 flex flex-col bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden h-[40vh] md:h-full">
            <div class="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-800/50">
                <h2 class="text-lg font-bold text-gray-900 dark:text-white">My Notes</h2>
                <button onclick="createNewNote()" class="text-primary hover:text-indigo-700 transition-colors">
                    <i class="fa-solid fa-square-plus text-2xl"></i>
                </button>
            </div>
            <div class="p-4 border-b border-gray-200 dark:border-gray-700">
                <div class="relative">
                    <input type="text" id="search-notes" placeholder="Search notes..." oninput="searchNotes()" class="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-primary focus:border-primary text-sm">
                    <i class="fa-solid fa-magnifying-glass absolute left-3 top-2.5 text-gray-400"></i>
                </div>
            </div>
            <div class="flex-1 overflow-y-auto" id="notes-list">
                <!-- Notes loaded via JS -->
                <div class="p-4 text-center text-gray-500">Loading notes...</div>
            </div>
        </div>

        <!-- Note Editor Area -->
        <div class="flex-1 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col overflow-hidden h-[55vh] md:h-full" id="editor-container" style="display: none;">
            <div class="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                <input type="text" id="note-title" placeholder="Note Title" class="text-xl font-bold bg-transparent border-none focus:outline-none focus:ring-0 text-gray-900 dark:text-white w-full mr-4 placeholder-gray-400">
                <div class="flex space-x-2 items-center">
                    <button onclick="togglePinCurrentNote()" id="btn-pin-note" class="text-gray-400 hover:text-yellow-500 transition-colors hidden mr-2" title="Pin Note">
                        <i class="fa-solid fa-thumbtack text-xl"></i>
                    </button>
                    <button onclick="saveNote()" id="btn-save-note" class="bg-primary hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center">
                        <i class="fa-solid fa-floppy-disk mr-2"></i> Save
                    </button>
                    <button onclick="deleteCurrentNote()" id="btn-delete-note" class="bg-red-100 hover:bg-red-200 text-red-700 dark:bg-red-900/30 dark:hover:bg-red-900/50 dark:text-red-400 px-4 py-2 rounded-lg text-sm font-medium transition-colors hidden">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            </div>
            <div class="flex-1 overflow-y-auto flex">
                <div class="w-1/2 p-4 border-r border-gray-200 dark:border-gray-700">
                    <textarea id="note-content" oninput="handleNoteInput()" class="w-full h-full resize-none bg-transparent border-none focus:outline-none focus:ring-0 text-gray-800 dark:text-gray-200" placeholder="Start typing your note here in Markdown..."></textarea>
                </div>
                <div class="w-1/2 p-4 overflow-y-auto prose dark:prose-invert max-w-none bg-gray-50 dark:bg-gray-800/50" id="note-preview">
                    <!-- Markdown Preview -->
                </div>
            </div>
            <div class="p-2 border-t border-gray-200 dark:border-gray-700 text-right text-xs text-gray-400" id="save-status">
                All changes saved
            </div>
            <input type="hidden" id="current-note-id">
        </div>

        <!-- Empty State -->
        <div class="flex-1 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col items-center justify-center text-center p-8 h-[55vh] md:h-full" id="empty-editor-state">
            <div class="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4 text-gray-400 dark:text-gray-500">
                <i class="fa-solid fa-book-open text-3xl"></i>
            </div>
            <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-2">No note selected</h3>
            <p class="text-gray-500 dark:text-gray-400 text-sm max-w-sm">Select a note from the list or create a new one to start writing.</p>
            <button onclick="createNewNote()" class="mt-6 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                Create New Note
            </button>
        </div>

    </div>
</div>

<script src="assets/js/auth.js"></script>
<!-- Marked.js for Markdown -->
<script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
<script src="assets/js/notes.js"></script>

<?php include 'includes/footer.php'; ?>
