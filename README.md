# TestLab button for TinyMCE (tiny_testlab)

Inserts TestLab exercises, shown by [filter_testlab](https://github.com/blagojevicboban/moodle-filter_testlab), into any
text edited with TinyMCE. Choose a ready exercise, optionally give it a title, and see it before you insert it. A double
click on an exercise edits it.

**Status: 0.2.0 alpha.** Two unit testing exercises (interactive) and one test design exercise (read only).

Needs `filter_testlab`. Moodle 4.5 to 5.3. Put the plugin in `lib/editor/tiny/plugins/testlab`.

Tests: `node --import ./tests/register.mjs --test tests/*.test.mjs`, with the filter next to this directory as
`moodle-filter_testlab` or its path in `FILTER_TESTLAB`.

License: GNU GPL v3 or later.
