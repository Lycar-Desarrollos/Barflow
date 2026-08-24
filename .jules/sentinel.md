## 2026-08-24 - Client-Side DoS via Unbounded File Reading
**Vulnerability:** The application allowed users to select and read files of any size via FileReader without validation, causing memory exhaustion and client-side Denial of Service (DoS) when extremely large files were processed.
**Learning:** Client-side parsing using FileReader loads entire file contents into memory. Without file size limits, large files or a malicious user uploading massive text files can crash the browser tab or freeze the application.
**Prevention:** Always implement a maximum file size check (e.g., `file.size <= MAX_FILE_SIZE`) on the client side before calling `FileReader.readAsText` or any other method that loads complete file contents into memory.
