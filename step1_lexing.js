// Written Docs for this tutorial step can be found here:
// https://chevrotain.io/docs/tutorial/step1_lexing.html

// Tutorial Step 1:
// Implementation of A lexer for a simple SELECT statement grammar
import { createToken, Lexer } from "chevrotain";

// the vocabulary will be exported and used in the Parser definition.
// export const tokenVocabulary = {}

// createToken is used to create a TokenType
// The Lexer's output will contain an array of token Objects created by metadata
export const Identifier = createToken({
name: "Identifier",
pattern: /[a-zA-Z]\w*/,
});

// We specify the "longer_alt" property to resolve keywords vs identifiers ambiguity.
// See: https://github.com/chevrotain/chevrotain/blob/master/examples/lexer/keywords_vs_identifiers/keywords_vs_identifiers.js
export const IF = createToken({
name: "IF",
pattern: /IF/,
longer_alt: Identifier,
});

export const THEN = createToken({
name: "THEN",
pattern: /THEN/,
longer_alt: Identifier,
});
export const ELSE = createToken({
name: "Where",
pattern: /WHERE/,
longer_alt: Identifier,
});

export const LR = createToken({ name: "LR", pattern: /\(/ });
export const RR = createToken({ name: "RR", pattern: /\)/ });
export const Integer = createToken({ name: "Integer", pattern: /0|[1-9]\d*/ });
export const GreaterThan = createToken({ name: "GreaterThan", pattern: />/ });
export const LessThan = createToken({ name: "LessThan", pattern: /</ });
export const Plus = createToken({ name: "Plus", pattern: /\+/ });
export const Minus = createToken({ name: "Minus", pattern: /-/ });
export const Multiply = createToken({ name: "Multiply", pattern: /\*/ });
export const Divide = createToken({ name: "Divide", pattern: /\// });
export const WhiteSpace = createToken({
name: "WhiteSpace",
pattern: /\s+/,
group: Lexer.SKIPPED,
});


export const NumberLiteral = createToken({
  name: "NumberLiteral",
  pattern: /[1-9]\d*/,
});

export const StringLiteral = createToken({
  name: "StringLiteral",
  pattern: /"([^"\\]*(\\.[^"\\]*)*)"/,
});

export const EqualsOperator = createToken({
  name: "EqualsOperator",
  pattern: /==/,
});

export const NotEqualsOperator = createToken({
  name: "NotEqualsOperator",
  pattern: /!=/,
});

export const OrOperator = createToken({
  name: "OrOperator",
  pattern: /\|\|/,
});

export const AndOperator = createToken({
  name: "AndOperator",
  pattern: /&&/,
});

// The order of tokens is important
export const allTokens = [
WhiteSpace,
// "keywords" appear before the Identifier
IF,
THEN,
ELSE,
LR,
RR,
Plus,
Minus,
Multiply,
Divide,
Integer,
GreaterThan,
LessThan,
EqualsOperator,
NotEqualsOperator,
OrOperator,
AndOperator, 
NumberLiteral,
StringLiteral,

// The Identifier must appear after the keywords because all keywords are valid identifiers.
Identifier
];

export const selectLexer = new Lexer(allTokens);

export function lex(inputText) {
const lexingResult = selectLexer.tokenize(inputText);

if (lexingResult.errors.length > 0) {
  console.error(lexingResult.errors);
  throw Error("Sad Sad Panda, lexing errors detected");
}

return lexingResult;
}