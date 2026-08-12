## 2024-05-18 - Client-Side CSS Injection via Untrusted LocalStorage

**Vulnerability:** Settings (like print orientation and sizing) were read from `localStorage` without validation and interpolated directly into an internal dynamically-created `<style>` tag on the print area inside `App.jsx`. A malicious script or user could manipulate the `localStorage` key `barflow_settings` to inject arbitrary CSS, leading to potential UI redressing, data exfiltration through CSS attributes, or layout destruction.

**Learning:** Data sourced from `localStorage` cannot be implicitly trusted, as it persists across sessions and can be modified by any JavaScript executing in the same origin. When incorporating `localStorage` data into DOM manipulation (such as `innerHTML` or `textContent` for `<style>` blocks), it functions as an untrusted input vector.

**Prevention:** Always validate and sanitize data retrieved from `localStorage` against strict schemas or allowlists before utilizing it in string interpolation or passing it to browser APIs. In this case, we enforced validation against predefined arrays of acceptable values (e.g., `validSizes = ['4x6', '4x4', '4x3']`).
