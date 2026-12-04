# ddblm bookmarklet specification

What a ddblm bookmarklet is, from its source file to the bookmark in the browser, and what
`./blm build` publishes for programs that update those bookmarks (MyFox and its tweaks).

## 1. Source file

A bookmarklet is one file, `src/<id>.js`. It may share code with others through `@use`.

- `<id>` matches `[a-z0-9-]+`. It identifies the bookmarklet everywhere and never changes once the
  bookmarklet has been published.
- The file starts with a header of `// @key: value` lines, followed by the code.

| Key | Required | Meaning |
|---|---|---|
| `@label` | yes | Title of the bookmark. Must not contain `"` or `\`. |
| `@desc` | yes | Description, Russian. |
| `@icon` | yes | File name of the icon in `icons/`. The file must exist. |
| `@desc-en` | no | Description, English. Without it `@desc` is used for both languages. |
| `@use` | no | Names of shared snippets, separated by commas: `panel, fade` stands for `src/lib/panel.js` and `src/lib/fade.js`. The build puts them in front of the code, all inside one function. |
| `@token` | no | Placeholder of the API token, see section 5. |
| `@token-desc` | no | What the token is, Russian. |
| `@token-desc-en` | no | What the token is, English. |
| `@token-link` | no | Where to get a token. |

`@label` may change. The old labels are then kept in `previous_labels` (section 6). Any other
`@key` in the header is a build error.

## 2. Code

The code as a whole evaluates to `undefined`, for example by being a single
`(function () { … })();`. Any other value makes the browser replace the page with it.

## 3. Built URL

The build turns a source file into one URL:

```
javascript:<code on one line><marker>
```

The URL is written in the form Firefox stores it in, so that a bookmark made from it holds exactly
this string. The test is that Firefox's URL parser returns it unchanged:
`new URL(url).href === url`.

- Only printable ASCII, `0x20`–`0x7E`. No leading or trailing space.
- Any other character is written as the `%XX` of its UTF-8 bytes, hex digits in upper case. This
  includes a line break inside a template literal, which becomes `%0A`.
- A literal `%` in the code is written as `%25`: Firefox decodes `%XX` before running the code.
- `#` inside a string, a template literal or a regular expression is written as `\x23`. A raw `#`
  anywhere else in the URL is a build error.
- The URL, marker included, is at most **32768** characters. A longer one is a build error.
  Firefox refuses a bookmark whose URL is longer than 65536 characters.

## 4. Marker

The URL ends with a JavaScript comment:

```
/*ddblm:<id>:<hash>*/             without a token
/*ddblm:<id>:<hash>:<offset>*/    with a token
```

- `<hash>` is the first 16 hex digits, lower case, of the SHA-256 of the URL from `javascript:` up
  to the marker, the marker excluded, with the token placeholder in its place.
- `<offset>` is the position of the placeholder's first character in the URL, in decimal, counted
  from 0 at the `j` of `javascript:`.

The marker lets a bookmark prove that its code is an unmodified ddblm build, of whatever version:

1. Match `/\*ddblm:([a-z0-9-]+):([0-9a-f]{16})(?::(\d+))?\*/` at the very end of the bookmark's
   URL. Take everything before it as the body.
2. If there is an offset, the token is the run of characters from that offset up to the next `'`,
   `"` or `` ` ``. It must match the token character set (section 5). Replace it in the body with
   the bookmarklet's placeholder.
3. The bookmark is unmodified if the hash of the body equals `<hash>`.

## 5. Token

A bookmarklet that needs an API key declares one token with `@token`.

- The value of `@token` is the placeholder. It matches `__[A-Z0-9_]+__` and, like the id, never
  changes once published: it is part of every hash.
- The placeholder occurs in the code exactly once, at the end of a quoted string, so that the
  closing quote follows it.
- A token matches `[A-Za-z0-9._~-]+`.
- The token is stored only in the bookmark's URL, in place of the placeholder. It is not in the
  repository, not in `docs/blm_bookmarklets.json`, and the gallery does not remember it: there it
  lives in the input field until the page is reloaded.
- The gallery does not let a bookmarklet with a token be dragged until a valid token is entered.

## 6. `docs/blm_bookmarklets.json`

Written by `./blm build` next to `docs/blm_panel.css`.

```json
{
  "version": "20261204180911 (7c1e26492f44)",
  "bookmarklets": [
    {
      "id": "kpfinder",
      "label": "KPFinder",
      "url": "javascript:…/*ddblm:kpfinder:0123456789abcdef:1234*/",
      "token": "__KP_TOKEN__",
      "previous_hashes": [{"hash": "fedcba9876543210", "token_at": 1198}],
      "previous_labels": []
    }
  ]
}
```

| Field | Meaning |
|---|---|
| `version` | `YYYYMMDDHHMMSS (<12 hex>)`, the same shape as the first line of `blm_panel.css`: the build time in UTC and a digest of the content. The time is kept while the content does not change. |
| `id` | The id of section 1. |
| `label` | The current `@label`. |
| `url` | The current built URL, with the placeholder and the marker. |
| `token` | The placeholder. Present only if the bookmarklet has `@token`. |
| `previous_hashes` | Always present, may be empty. See below. |
| `previous_labels` | Always present, may be empty. Earlier values of `@label`, oldest first. |

Bookmarklets are listed in the order of their source file names. A bookmarklet removed from `src/`
is no longer listed.

`previous_hashes` covers the bookmarks made before the marker existed. Each entry is the hash of
one URL published then, taken over the whole URL in the form Firefox stored it, with the
placeholder in its place and computed as in section 4. `token_at` is the offset of the placeholder
in that URL and is present only for a bookmarklet with a token. The list is closed: versions built
with a marker are not added to it.

## 7. Updating a bookmark

A program that updates bookmarks to the current code follows these rules.

- A candidate is a bookmark with a `javascript:` URL that either
  - ends with a marker carrying the bookmarklet's id, whatever its title; or
  - has no marker and is titled with the bookmarklet's `label` or one of its `previous_labels`.
- It is updated only if its code is proven unmodified:
  - with a marker, by the check of section 4;
  - without a marker, if the hash of its whole URL is in `previous_hashes`. For an entry with
    `token_at` the token is first taken out and replaced with the placeholder as in section 4.
- An update sets the URL to the current `url`, with the placeholder replaced by the bookmark's
  token. The title is changed to the current `label` only if it was one of the `previous_labels`;
  a title the user gave is kept.
- Every other bookmark is left as it is. That includes one the user has edited and one whose token
  does not match the character set.

In Firefox the icon of a bookmarklet is given by CSS that selects the toolbar button by its label
and the `javascript` scheme (`docs/blm_panel.css`). A bookmark the user has renamed loses its icon.
