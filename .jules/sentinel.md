## 2024-05-24 - Missing Input Length Limits on File Uploads
**Vulnerability:** Client-Side Denial of Service (DoS) due to unbounded file reads using FileReader.readAsText().
**Learning:** The application parsed and loaded user files completely into memory before validating their length. Large files could easily crash or freeze the browser tab.
**Prevention:** Always enforce a file size limit (e.g., 2MB limit on `file.size`) on the client side before attempting to process the file's contents with FileReader.
