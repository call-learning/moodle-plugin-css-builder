#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const templates = path.join(root, 'templates');

const usage = () => {
    console.log([
        'Usage:',
        '  moodle-plugin-css-builder init <target>',
        '  moodle-plugin-css-builder sync <target> [--check] [--force]',
        '',
        'Commands:',
        '  init   Create the target files if they do not exist.',
        '  sync   Update the target files from the canonical templates.',
        '',
        'Options:',
        '  --check   Report differences without writing files.',
        '  --force   Overwrite existing files.',
    ].join('\n'));
};

const readTemplate = relativePath => fs.readFileSync(path.join(templates, relativePath), 'utf8');

const files = [
    ['Gruntfile.js', 'Gruntfile.js'],
    ['.stylelintignore', '.stylelintignore'],
    ['.grunt/library.js', '.grunt/library.js'],
    ['.grunt/README.md', '.grunt/README.md'],
];

const parseArgs = argv => {
    const result = {
        command: null,
        target: null,
        check: false,
        force: false,
    };

    for (const arg of argv) {
        if (arg === '--check') {
            result.check = true;
            continue;
        }
        if (arg === '--force') {
            result.force = true;
            continue;
        }
        if (!result.command) {
            result.command = arg;
            continue;
        }
        if (!result.target) {
            result.target = arg;
            continue;
        }
    }

    return result;
};

const ensureParentDir = filePath => {
    fs.mkdirSync(path.dirname(filePath), {recursive: true});
};

const syncFile = (sourceRel, targetRel, targetRoot, mode) => {
    const source = readTemplate(sourceRel);
    const target = path.join(targetRoot, targetRel);
    const exists = fs.existsSync(target);
    const current = exists ? fs.readFileSync(target, 'utf8') : null;

    if (mode.check) {
        return {changed: !exists || current !== source, target};
    }

    if (mode.command === 'init' && exists && !mode.force) {
        return {changed: false, target};
    }

    if (exists && current === source) {
        return {changed: false, target};
    }

    ensureParentDir(target);
    fs.writeFileSync(target, source);
    return {changed: true, target};
};

const main = () => {
    const args = parseArgs(process.argv.slice(2));

    if (!args.command || !args.target) {
        usage();
        process.exit(args.command ? 1 : 0);
    }

    if (!['init', 'sync'].includes(args.command)) {
        usage();
        process.exit(1);
    }

    const targetRoot = path.resolve(process.cwd(), args.target);
    const results = files.map(([sourceRel, targetRel]) => syncFile(sourceRel, targetRel, targetRoot, args));
    const changed = results.filter(result => result.changed);

    if (args.check) {
        if (changed.length > 0) {
            console.log('Files differ:');
            changed.forEach(result => console.log(`- ${path.relative(process.cwd(), result.target)}`));
            process.exit(1);
        }
        console.log('All files are in sync.');
        return;
    }

    if (args.command === 'init') {
        console.log(changed.length > 0 ? 'Initialized target files.' : 'Target files already exist.');
        return;
    }

    console.log(changed.length > 0 ? 'Updated target files.' : 'Target files already in sync.');
};

main();
