# Moodle Plugin CSS Builder

Reusable build scaffolding for Moodle plugin CSS and SCSS workflows.

## Commands

- `npx @call-learning/moodle-plugin-css-builder init <target>`
- `npx @call-learning/moodle-plugin-css-builder sync <target>`
- `npx @call-learning/moodle-plugin-css-builder sync --check <target>`
- `npx @call-learning/moodle-plugin-css-builder sync --force <target>`

## GitHub Install

You can run the tool directly from GitHub without publishing to npm first:

```bash
npx github:call-learning/moodle-plugin-css-builder init /path/to/plugin
```

For updates:

```bash
npx github:call-learning/moodle-plugin-css-builder sync /path/to/plugin
```

## What it manages

- `Gruntfile.js`
- `.grunt/library.js`
- `.grunt/README.md`
- `.stylelintignore`

The intent is to keep one canonical source of truth for the build logic and copy it into plugin projects as needed.

## Release Notes

When you cut a release:

- bump the version in `package.json`
- tag the repository
- publish to npm if you want the non-GitHub `npx` form to work
