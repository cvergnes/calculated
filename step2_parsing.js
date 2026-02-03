
import {
  selectLexer,
  allTokens,
  IF,
  LR,
  RR,
  ELSE,
  StringLiteral,
  GreaterThan,
  LessThan, 
  NumberLiteral,
  EqualsOperator,
  NotEqualsOperator, 
  Plus,
  Minus,
  Multiply,
  Divide,
  Identifier,
} from "./step1_lexing.js";
import { CstParser } from "chevrotain";

// ----------------- parser -----------------
export class SelectParser extends CstParser {
  constructor() {
    super(allTokens);

    const $ = this;

    $.RULE("completeExpression", () => {
      $.OR([
        { ALT: () => $.SUBRULE($.IFExpression) },
        { ALT: () => $.SUBRULE($.Expression) },
      ]);
    });

    $.RULE("IFExpression", () => {
      $.CONSUME(IF);
      $.CONSUME(LR);
      $.SUBRULE($.conditionalExpression);
      $.CONSUME(RR);
      $.SUBRULE($.ArithmeticExpression);
      $.OPTION(() => {
        $.SUBRULE($.ElseClause);
      });
    });

    $.RULE("conditionalExpression", () => {
      $.SUBRULE($.atomicExpressionConditional);
      $.SUBRULE($.ConditionalOperator);
      $.SUBRULE2($.atomicExpressionConditional);
    });

    $.RULE("Expression", () => {
      $.CONSUME(Identifier);
    });

    $.RULE("ElseClause", () => {
      $.CONSUME(ELSE);
      $.SUBRULE($.ArithmeticExpression);
    });

    $.RULE("atomicExpressionConditional", () => {
      $.OR([
        { ALT: () => $.CONSUME(StringLiteral) },
        { ALT: () => $.CONSUME(Identifier) },
      ]);
    });

    $.RULE("ArithmeticExpression", () => {
      $.SUBRULE($.ArithmeticOperand);
      $.MANY(() => {
          $.SUBRULE($.ArithmeticOperator);
          $.SUBRULE($.ArithmeticExpression);  
        });
    });

     $.RULE("ArithmeticOperand", () => {
      $.OR([
        { ALT: () => $.CONSUME(StringLiteral) },
        { ALT: () => $.CONSUME(NumberLiteral) },
        { ALT: () => $.CONSUME(Identifier) },
      ]);
    });

    $.RULE("ConditionalOperator", () => {
      $.OR([
        { ALT: () => $.CONSUME(GreaterThan) },
        { ALT: () => $.CONSUME(LessThan) },
        { ALT: () => $.CONSUME(EqualsOperator) },
        { ALT: () => $.CONSUME(NotEqualsOperator) }
      ]);
    });

    $.RULE("ArithmeticOperator", () => {
      $.OR([
        { ALT: () => $.CONSUME(Plus) },
        { ALT: () => $.CONSUME(Minus) },
        { ALT: () => $.CONSUME(Multiply) },
        { ALT: () => $.CONSUME(Divide) }
      ]);
    });

    // very important to call this after all the rules have been defined.
    // otherwise the parser may not work correctly as it will lack information
    // derived during the self analysis phase.
    this.performSelfAnalysis();
  }
}

// We only ever need one as the parser internal state is reset for each new input.
const parserInstance = new SelectParser();

export const parse = (inputText) => {
  const lexResult = selectLexer.tokenize(inputText);

  parserInstance.input = lexResult.tokens;

  if (parserInstance.errors.length > 0) {
    throw Error(
      "Sad sad panda, parsing errors detected!\n" +
        parserInstance.errors[0].message,
    );
  }
}