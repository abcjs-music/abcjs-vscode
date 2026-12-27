# abcjs-vscode

This is an editor for the ABC music notation, powered by the [abcjs](https://abcjs.net/) library.

It is an extension for Visual Studio Code and is available at [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=alensiljak.abcjs-vscode) or through the Extensions panel in VS Code.

ABC notation - 🔤 - is known as the "Markdown for music". Learn more at the ABC Notation [homepage](https://abcnotation.com/).

## Features

The extension displays the music sheet based on the Abc notation in the current editor.
Clicking the note on the displayed sheet will select it in the editor.

Minimalistic tune

![Screenshot 1](https://imgur.com/v5y0qVB.png)

And a bit more elaborate:

![Screenshot 2](https://imgur.com/HMILUbe.png)

### Print Preview

This command will display a print-ready sheet in a browser. There you can print it to PDF or paper.

![Print Preview](https://imgur.com/4enTxxd.png)

### Export

The Export command will export an HTML page with the rendered score sheet.

The Export SVG command will export the score sheet as SVG.

## Usage

Press Ctrl+Shift+P and type "abcjs" to access the available commands.

Available commands:

- `abcjs-vscode: Show Preview`
- `abcjs-vscode: Print Preview`
- `abcjs-vscode: Export Sheet to HTML`
- `abcjs-vscode: Export Sheet as SVG`

The Viewer works both with new text files in the editor and existing `.abc` files.

## Requirements

The abcjs library is currently loaded from CDN and not packaged with the extension.
Drag-to-edit is off by default. Enabling it lets the preview request pitch changes in the displayed document. A compromised CDN script could request changes without a drag. Enable this feature only if you trust the CDN and the script it serves.

## Extension Settings

In VSCode Settings, look for `abcjs vscode` configuration section. Editing the settings will apply them immediately to the Viewer. For convenience, you can arrange the window layout and keep the Settings window open in order to apply the settings to the current sheet preview.

Drag-to-edit can be configured with:

- `abcjs-vscode.dragToEdit.enabled`
- `abcjs-vscode.dragToEdit.selectionColor`
- `abcjs-vscode.dragToEdit.dragColor`
- `abcjs-vscode.dragToEdit.selectTypes`

<!--
Include if your extension adds any VS Code settings through the `contributes.configuration` extension point.

For example:

This extension contributes the following settings:

* `myExtension.enable`: enable/disable this extension
* `myExtension.thing`: set to `blah` to do something
-->

Drag a single note to change its pitch. Chords, grace groups and inline fields are left intact. Both LF and CRLF line endings are supported.

## Release Notes

See [CHANGELOG.org](CHANGELOG.org).

--------------------------------------------------------------------------------------------------

## Development

The package manager is npm.

### Publishing

Publishing runs from GitHub Actions using trusted publishing (OIDC) — no personal access token (PAT) is stored anywhere. Microsoft retires global PATs on January 27, 2027.

Prerequisites (one-time):

- `.github/workflows/publish.yml` is on `master` (tag pushes only trigger workflows on the default branch).
- A trusted publishing policy on the [Marketplace publisher page](https://marketplace.visualstudio.com/manage/publishers/alensiljak) trusts this repository and that workflow for publisher `alensiljak`.

#### Making a release

1. Bump `"version"` in `package.json` and add an entry to `CHANGELOG.org`.
2. Commit, then tag that commit with the same version (leading `v`) and push the tag:

```sh
git tag v2.10.1
git push origin v2.10.1
```

3. The workflow verifies that the tag matches the `package.json` version, runs lint and the unit tests, and publishes with `npx @vscode/vsce publish --oidc`. Follow the run under the repository's Actions tab; the extension appears on the Marketplace a few minutes later.

The tag only triggers the workflow — the published version is always the one in `package.json` at the tagged commit, which is why the guard step fails the run if the two differ.

#### Manual upload (alternative)

```sh
npx vsce package
```

Then, from the [publishers page](https://marketplace.visualstudio.com/manage/publishers/alensiljak), upload the .vsix package.

#### CLI with a PAT (deprecated)

`npm run publish` (`npx vsce publish`) still works with a personal access token, but PATs are deprecated and global PATs stop working on January 27, 2027. Prefer the tag-driven workflow above.

- [Bundling](https://code.visualstudio.com/api/working-with-extensions/bundling-extension)

Note that the vscode engine version must start with a cared (^), otherwise it gets rejected by vscode on installation most of the time.

## License

See [license](LICENSE).

## References

- https://github.com/softawaregmbh/vscode-abc/

<!--
Documentation:

- [vscode API](https://code.visualstudio.com/api)
- [Samples](https://github.com/Microsoft/vscode-extension-samples)
- Editor
  - [Custom Editor](https://code.visualstudio.com/api/extension-guides/custom-editors)
  - [Editing sample](https://github.com/microsoft/vscode-extension-samples/blob/master/document-editing-sample/src/extension.ts#L8-L20)
  - [Show Offset extension](https://github.com/ramya-rao-a/show-offset/blob/master/src/extension.ts)
- [Text Document Show Options](https://code.visualstudio.com/api/references/vscode-api#TextDocumentShowOptions)
- [Syntax](https://code.visualstudio.com/api/language-extensions/syntax-highlight-guide)
- [Publishing](https://code.visualstudio.com/api/working-with-extensions/publishing-extension)

vsce publish
Use a local version with
npm run publish
~yarn vsce publish~.
-->
