/**
 * @file Graphql grammar
 * @author George Tsopanoglou <gtsop+github@protonmail.com>
 * @license AGPLv3
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: "graphql",

  rules: {
    // TODO: add the actual grammar rules
    source_file: ($) =>
      repeat(choice($.keyword, $.scalar, $.identifier, $.type, $.comment)),

    keyword: (_) =>
      token(
        choice("enum", "fragment", "mutation", "on", "query", "scalar", "type"),
      ),

    scalar: (_) => token(choice("Int", "Float", "String", "Boolean", "ID")),

    identifier: (_) => token(/[a-z][a-zA-Z_]+/),

    type: (_) => token(/[A-Z][a-zA-Z_]+/),

    comment: (_) => token(/#.*\n/),
  },
});

