## 2025-02-13 - [Denial of Service via Unrestricted File/Label Parsing]
**Vulnerability:** The application allowed uploading arbitrarily large files and generating an unlimited number of labels at once in `src/components/DropZone.jsx` and `src/App.jsx`.
**Learning:** Client-side processing of untrusted input needs limitations just like server-side processing to prevent browser resource exhaustion (DoS) and excessive API calls to Labelary.
**Prevention:** Implement file size limits and enforce bounds on the number of iterations or objects created when parsing user-provided data.

## 2025-02-13 - [Missing Content Security Policy]
**Vulnerability:** The application had no Content Security Policy in `index.html`, meaning any injected script could run and arbitrary resources could be loaded.
**Learning:** Even static/client-side apps need a CSP to serve as defense-in-depth against XSS.
**Prevention:** Always add a strict CSP to the HTML head that restricts sources to 'self' and explicit necessary external APIs (like Labelary and Google Fonts).