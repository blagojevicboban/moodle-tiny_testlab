# TestLab button for TinyMCE (tiny_testlab)

**Website:** [TestLab on CodeLab Edu](https://codelabedu.com/software-testing-lab-moodle) · [playground](https://codelabedu.com/play-testlab) · [free question packs](https://codelabedu.com/packs)

Inserts TestLab exercises, shown by [filter_testlab](https://github.com/blagojevicboban/moodle-filter_testlab), into any
text edited with TinyMCE. Choose a ready exercise, optionally give it a title, and see it before you insert it. A double
click on an exercise edits it.

**Status: 1.0.0 stable.** Every ready exercise of the filter: test design, coverage, unit testing, web services, web applications, load testing and test documents.

Needs `filter_testlab`. Moodle 4.5 to 5.3. Put the plugin in `lib/editor/tiny/plugins/testlab`.

Tests: `node --import ./tests/register.mjs --test tests/*.test.mjs`, with the filter next to this directory as
`moodle-filter_testlab` or its path in `FILTER_TESTLAB`.

License: GNU GPL v3 or later.

## Support the project

This plugin is free and open source, and every feature in it stays free. If it is useful in your teaching, you can support its development:

- [Sponsor on GitHub](https://github.com/sponsors/blagojevicboban)
- [Donate via PayPal](https://paypal.me/blagojevicboban)

A donation is voluntary. It does not unlock features or buy support. Bug reports and ideas are just as welcome in the issue tracker of this repository.
