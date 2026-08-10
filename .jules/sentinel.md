## 2024-02-13 - [Denial of Service via Unbounded FileReader]
**Vulnerability:** Unvalidated file uploads in `DropZone.jsx` and `App.jsx` allowed users to select unlimited files of arbitrary sizes, causing the browser to exhaust memory and freeze via `FileReader.readAsText()`.
**Learning:** Client-side file processing without limits is a DoS vector. Even without server involvement, unbounded memory allocation via `FileReader` crashes the application layer.
**Prevention:** Always implement `MAX_FILES` and `MAX_FILE_SIZE` checks before loading file contents into memory or UI state. Truncate error messages to avoid UI freezing when rejecting thousands of files.
