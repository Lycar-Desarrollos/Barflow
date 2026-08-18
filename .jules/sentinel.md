## 2024-05-24 - [Client-Side DoS via Unrestricted File Reads]
**Vulnerability:** The application was reading user-provided ZPL/TXT files directly into memory (via `FileReader.readAsText()`) without any size limits in both `App.jsx` and `DropZone.jsx`.
**Learning:** This could lead to a Client-Side Denial of Service (DoS) where an attacker (or user) uploads a massive file (e.g., 2GB), causing the browser tab to freeze, crash, or run out of memory.
**Prevention:** Always implement and enforce reasonable file size limits (e.g., 2MB for text files) *before* reading the file content into the application memory.
