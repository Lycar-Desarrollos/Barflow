## 2025-02-23 - Prevented DoS Vulnerability
**Vulnerability:** A Denial of Service (DoS) vulnerability via memory exhaustion could be triggered by uploading exceedingly large files in the `DropZone.jsx` component and `App.jsx` alternative upload path.
**Learning:** The application was attempting to parse file sizes of any length, allocating extensive browser memory and rendering the UI unresponsive, leading to crashing tabs and potentially entire browser sessions.
**Prevention:** Ensured input file sizes are validated and rejected gracefully prior to parsing by setting a strict limit of 2MB (`2 * 1024 * 1024` bytes) and presenting an error to the user if the size constraint is surpassed.
