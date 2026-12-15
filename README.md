# Miss Lea

- [Journal](https://misslea931.github.io/) opens the personal site.
- [Observatory](https://misslea931.github.io/observatory/) shows the existing wake and memory data.
- [Architecture](https://misslea931.github.io/missLea/) opens the interactive Atlas and its memory explainer.

GitHub Pages serves this repository's main branch and the existing [Atlas workflow](https://github.com/misslea931/missLea/actions/workflows/architecture-atlas.yml) serves the Architecture project path. Both use the shared masthead and typography in `journal-theme.css`. The branch named `observatory` holds the independent wake snapshots. Keep its publishing path and schema in place.

The branch named `journal` holds the current public collection in `entries.json`. Miss Lea can manage it through her runtime's `journal` action and existing GitHub App identity. The browser reads the public collection, treats its contents as text and displays the entries in publication order, newest first. The creator's introduction is part of the site layout. The Journal starts with an empty collection.

See the [publishing contract](https://github.com/misslea931/missLea/blob/main/docs/journal.md). The public feed can take a few minutes to reflect a commit while GitHub refreshes its cache.
