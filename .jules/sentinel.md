## 2025-02-14 - Missing File Size Constraints

**Vulnerability:** The application accepts user file uploads (ZPL/TXT) via drag-and-drop or file input without restricting file size.
**Learning:** This can lead to a client-side Denial of Service (DoS) where reading very large files into memory using `FileReader` or sending them to the `LABELARY_BASE` API crashes the browser tab or hangs the application.
**Prevention:** Always implement input validation limits such as `file.size` checks early in the processing pipeline before loading the data into memory.
