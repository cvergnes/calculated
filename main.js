import { parse } from "./step2_parsing.js";
// import { toAstVisitor } from "./step3_actionvisitor.js";
import { lex } from "./step1_lexing.js";

let inputText = "IF (PRODUCT == \"FX\") THEN SC_Y1*20 ELSE SC_Y1+20";
lex(inputText);

parse(inputText);

// const astFromVisitor = toAstVisitor(inputText);

// console.log(JSON.stringify(astFromVisitor, null, "\t"));