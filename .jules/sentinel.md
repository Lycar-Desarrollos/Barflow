## 2024-08-20 - Adding Content Security Policy
**Vulnerability:** Application missing CSP header, making it potentially vulnerable to XSS and unauthorized resource loading.
**Learning:** It is important to define boundaries for resources loaded in a client-side app (like the labelary API endpoint and fonts).
**Prevention:** Always include a CSP meta tag in static HTML projects to enforce resource boundaries.
