## 2024-05-24 - DoS Prevention via File Size Limit
**Vulnerability:** File upload components (`DropZone.jsx` and `App.jsx`) were reading files entirely into memory (`FileReader.readAsText`) without any size restrictions.
**Learning:** This existed because file validation was previously only checking file extensions (`.txt`, `.zpl`) and assuming the user wouldn't upload massive files.
**Prevention:** Always implement a maximum file size check (e.g. `file.size > MAX_FILE_SIZE`) before processing any user-provided files, especially those being read into client-side memory or sent to a server.
