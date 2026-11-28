# Corpus

**Quick start:** `make corpus-download` downloads 9 public ITU documents listed in
`itu-public-sources.json` and writes `sources.json` for you. Then run `make ingest`.

Put **public** ITU documents (PDF, .txt or .md) in `corpus/files/`, then list them in
`corpus/sources.json` (copy `sources.example.json`). Each entry needs:

- `file`: the file name in `corpus/files/`
- `title`: the title shown as the source
- `url`: the public link, so users can open the original

Only public documents. Never add internal or personal data.
The `files/` folder and `sources.json` are not committed to Git.
