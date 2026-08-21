## 2025-02-17 - DoS risk from unbounded client-side file reading
**Vulnerability:** Application allows users to read arbitrarily large files into memory using FileReader without any file size limits in both `DropZone.jsx` and `App.jsx`.
**Learning:** Client-side only applications are still vulnerable to Denial of Service (DoS) if they read large amounts of user-supplied data into browser memory, leading to browser crashes or freezes.
**Prevention:** Always implement maximum file size checks before invoking `FileReader.readAsText()` or similar APIs to protect browser memory limits.
