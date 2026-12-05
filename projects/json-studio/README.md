# JSON Studio

A dependency-free browser workspace for developers working with JSON. Format configuration files, validate payloads, minify data and compare two documents structurally.

## Quick start

Requires Python 3 (for a local web server) and a modern browser.

```sh
cd projects/json-studio
python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000. On Windows, use `py -m http.server 8000 --bind 127.0.0.1` if needed.

No package installation, API keys or backend required. Do not open index.html directly via file:// because browsers restrict module imports.

## Features

- Format with two spaces, four spaces or tabs; minify and validate.
- Import local JSON files, copy output and export valid JSON.
- Compare documents by structure: additions, removals and changed values with JSON Pointer paths.
- Object property order is ignored; arrays are compared by index.
- Responsive layout, keyboard-accessible controls and local-only processing.

## Test

Node.js 20+:

```sh
node --test core.test.mjs
```

## Limitations

Standard JavaScript JSON.parse semantics apply: duplicate object keys keep the last value, and large integers may lose precision. Do not use this tool for lossless transformation of financial or other arbitrary-precision data. Input is limited to 2 MiB per editor; comparison displays at most 500 changes. Array comparison is positional, not a minimal edit script. This is a local tool, not a hosted service.

## License

MIT. See LICENSE.
