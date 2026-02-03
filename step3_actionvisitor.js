import { lex } from "./step1_lexing.js";
import { SelectParser } from "./step2_parsing.js";

const parserInstance = new SelectParser();

const BaseSQLVisitor = parserInstance.getBaseCstVisitorConstructor();

const BaseSQLVisitorWithDefaults =
  parserInstance.getBaseCstVisitorConstructorWithDefaults();


class SQLToAstVisitor extends BaseSQLVisitor {
  constructor() {
    super();
    this.validateVisitor();
  }

  selectClause(ctx) {
    const columns = ctx.Identifier.map((identToken) => identToken.image);

    return `${columns.join(", ")}`;
  }

  selectStatement(ctx) {
    const select = this.visit(ctx.selectClause);
    const from = this.visit(ctx.fromClause);

    const where = this.visit(ctx.whereClause);

    return `SELECT_STMT ${select} ${from} ${where}`;
  }
  fromClause(ctx) {
    const tableName = ctx.Identifier[0].image;

      return `FROM_CLAUSE ${tableName}`;
  }

  whereClause(ctx) {
    const condition = this.visit(ctx.expression);

    return `WHERE_CLAUSE ${condition}`;
  }

  expression(ctx) {
    const lhs = this.visit(ctx.lhs[0]);
    const operator = this.visit(ctx.relationalOperator);
    const rhs = this.visit(ctx.rhs[0]);

    return `EXPRESSION ${lhs} ${operator} ${rhs}`;
  }

  // these two visitor methods will return a string.
  atomicExpression(ctx) {
    if (ctx.Integer) {
      return ctx.Integer[0].image;
    } else {
      return ctx.Identifier[0].image;
    }
  }

  relationalOperator(ctx) {
    if (ctx.GreaterThan) {
      return ctx.GreaterThan[0].image;
    } else {
      return ctx.LessThan[0].image;
    }
  }
}
const toAstVisitorInstance = new SQLToAstVisitor();

export function toAstVisitor(inputText) {
  const lexResult = lex(inputText);

  // ".input" is a setter which will reset the parser's internal's state.
  parserInstance.input = lexResult.tokens;

  // Automatic CST created when parsing
  const cst = parserInstance.selectStatement();

  if (parserInstance.errors.length > 0) {
    throw Error(
      "Sad sad panda, parsing errors detected!\n" +
        parserInstance.errors[0].message,
    );
  }

  const ast = toAstVisitorInstance.visit(cst);
  return ast;
}

