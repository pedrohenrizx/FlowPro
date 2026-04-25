# 25 Improvements to FlowPro

## Global & PWA
1. **SweetAlert2 Integration:** Replace ugly native `alert()` and `confirm()` with a modern, stylized modal library.
2. **Dynamic Page Titles:** Automatically update the browser tab title based on the active route.
3. **PWA Manifest:** Add a `manifest.json` so users can install the app on mobile/desktop.
4. **Service Worker:** Implement a basic service worker to cache static assets for faster offline/subsequent loads.

## Auth & Profile
5. **Forgot Password Flow:** Add a "Forgot Password" page routing and UI.
6. **Settings Page:** Add a new view to manage user profile information.
7. **Settings Navigation:** Add a direct link to Settings from the sidebar.

## Dashboard
8. **Chart.js Integration:** Add graphical insights to the Dashboard.
9. **Pomodoro History Chart:** Render a dynamic bar chart displaying focus time over the last 7 days.

## Pomodoro Timer
10. **Custom Durations:** A settings modal to customize work, short break, and long break times.
11. **Local Storage Persistence:** Save custom Pomodoro durations across sessions.
12. **Mute/Unmute Toggle:** Allow users to disable the completion sound.
13. **Keyboard Shortcut (Spacebar):** Quick play/pause control for the timer.
14. **System Notifications:** Request browser permission and trigger native notifications when a session ends.

## Task Management
15. **Task Search:** Client-side text filtering to quickly find specific tasks by title/description.
16. **Advanced Sorting:** Sort tasks by Deadline, Priority, or Creation Date.
17. **Clear Completed:** A bulk action button to easily delete all checked-off tasks.
18. **Export Tasks:** A feature to download all user tasks as a structured JSON file for backup.

## Notes
19. **Markdown Support:** Integrate `marked.js` to render Markdown syntax into HTML in a reading view.
20. **Auto-save:** Debounce input events to automatically save notes as the user types, preventing data loss.
21. **Pinning System:** Allow users to pin important notes.
22. **Pinned Sorting:** Keep pinned notes at the top of the sidebar list automatically.
23. **Keyboard Shortcut (Ctrl+S / Cmd+S):** Intercept the save shortcut to trigger an immediate save without reloading the page.

## Calendar
24. **Year Navigation:** Add `<<` and `>>` buttons to quickly jump forward and backward by years.
25. **Interactive Task Modals:** Clicking a task in the calendar opens a stylized modal showing its description and details instead of just linking away.
