## 2025-02-27 - Missing Input Length Limits (DoS Risk)
**Vulnerability:** The application was reading user-provided ZPL/TXT files into memory using `FileReader` without any size limits in `src/components/DropZone.jsx` and `src/App.jsx`.
**Learning:** This exposes the application to a client-side Denial of Service (DoS) attack or browser crashes if a user intentionally or accidentally uploads a massively large file (e.g. 500MB, 1GB).
**Prevention:** Always validate file sizes (`file.size`) against a reasonable upper bound (e.g. 2MB for text files) before attempting to read them into memory or sending them to backend APIs.
