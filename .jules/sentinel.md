## 2024-05-18 - Local Storage Parsing Vulnerability & File Input DoS
**Vulnerability:** Found insecure deserialization of `barflow_settings` from `localStorage` without structural validation, risking a TypeError and potential CSS injection in print styles. Also missing file size restrictions in the frontend ZPL dropzone.
**Learning:** `JSON.parse` cannot be trusted to return an object with expected properties. Client-side code needs validation of data read from persistent storage. Unbounded file upload endpoints present DoS risk through browser memory exhaustion.
**Prevention:** Validate schemas after `JSON.parse` and fallback gracefully to defaults. Restrict all frontend inputs reading into memory with upper bounds on length/size.
