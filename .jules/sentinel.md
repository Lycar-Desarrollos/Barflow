## 2025-05-23 - Client-side DoS via FileReader Memory Exhaustion
**Vulnerability:** The application reads files entirely into memory using `FileReader.readAsText()` without enforcing any file size limits in `DropZone.jsx` and `App.jsx`.
**Learning:** In a pure frontend architecture without a backend to enforce payload constraints, the browser is vulnerable to memory exhaustion (Denial of Service) if a user uploads a massively large file, causing the tab to crash.
**Prevention:** Always enforce a reasonable maximum file size limit (e.g., 10MB) before attempting to read file contents into memory via FileReader.
