# [1628. 设计带解析函数的表达式树 (Design an Expression Tree With Evaluate Function) 🔒](https://leetcode.cn/problems/design-an-expression-tree-with-evaluate-function/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`树`、`设计`、`数组`、`数学`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/design-an-expression-tree-with-evaluate-function/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-an-expression-tree-with-evaluate-function/description/) | 源码：[JavaScript](./1628%20Design%20an%20Expression%20Tree%20With%20Evaluate%20Function.js) · [Go](./1628%20Design%20an%20Expression%20Tree%20With%20Evaluate%20Function.go) · [Rust](./1628%20Design%20an%20Expression%20Tree%20With%20Evaluate%20Function.rs)

## 题目描述

<p>给定一个算术表达式的后缀表示法的标记（token）&nbsp;<code>postfix</code>&nbsp;，构造并返回该表达式对应的二叉表达式树。</p>

<p><b>后缀</b>表示法是一种将操作数写在运算符之前的表示法。例如，表达式&nbsp;<code>4*(5-(2+7))</code>&nbsp;的后缀表示法表示为数组&nbsp;<code>postfix = ["4","5","7","2","+","-","*"]</code>&nbsp;。</p>

<p>抽象类&nbsp;<code>Node</code>&nbsp;需要用于实现二叉表达式树。我们将通过&nbsp;<code>evaluate</code>&nbsp;函数来测试返回的树是否能够解析树中的值。你不可以移除 <code>Node</code> 类，但你可以按需修改此类，也可以定义其他类来实现它。</p>

<p><a href="https://en.wikipedia.org/wiki/Binary_expression_tree"><strong>二叉表达式树</strong></a>是一种表达算术表达式的二叉树。二叉表达式树中的每一个节点都有零个或两个子节点。&nbsp;叶节点（有 0 个子节点的节点）表示操作数，非叶节点（有 2 个子节点的节点）表示运算符：&nbsp;<code>'+'</code>&nbsp;（加）、&nbsp;<code>'-'</code> （减）、&nbsp;<code>'*'</code> （乘）和&nbsp;<code>'/'</code> （除）。</p>

<p>我们保证任何子树对应值的绝对值不超过&nbsp;<code>10<sup>9</sup></code>&nbsp;，且所有操作都是有效的（即没有除以零的操作）</p>

<p><b>进阶：</b>&nbsp;你可以将表达式树设计得更模块化吗？例如，你的设计能够不修改现有的&nbsp;<code>evaluate</code>&nbsp;的实现就能支持更多的操作符吗？</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><strong><img alt="" src="./images/untitled-diagram.png" style="width: 242px; height: 241px;" /></strong></p>

<pre>
<b>输入：</b> s = ["3","4","+","2","*","7","/"]
<b>输出：</b> 2
<b>解释：</b> 此表达式可解析为上述二叉树，其对应表达式为 (<code>(3+4)*2)/7) = 14/7 = 2.</code>
</pre>

<p><strong>示例 2:</strong></p>

<p><strong><img alt="" src="./images/untitled-diagram2.png" style="width: 222px; height: 232px;" /></strong></p>

<pre>
<strong>输入:</strong> s = ["4","5","7","2","+","-","*"]
<strong>输出:</strong> -16
<strong>解释:</strong> 此表达式可解析为上述二叉树，其对应表达式为 4*(5-<code>(2+7)) = 4*(-4) = -16.</code>
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt; 100</code></li>
	<li><code>s.length</code>&nbsp;是奇数。</li>
	<li><code>s</code>&nbsp;包含数字和字符&nbsp;<code>'+'</code>&nbsp;、&nbsp;<code>'-'</code>&nbsp;、&nbsp;<code>'*'</code>&nbsp;以及&nbsp;<code>'/'</code>&nbsp;。</li>
	<li>如果&nbsp;<code>s[i]</code>&nbsp;是数，则对应的整数不超过&nbsp;<code>10<sup>5</sup></code>&nbsp;。</li>
	<li><code>s</code>&nbsp;保证是一个有效的表达式。</li>
	<li>结果值和所有过程值的绝对值均不超过&nbsp;<code>10<sup>9</sup></code>&nbsp;。</li>
	<li>保证表达式不包含除以零的操作。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 输入是后缀表达式，运算符总在两个操作数之后出现，适合用栈还原二叉树。
>
> 扫描记号：数字直接入栈；遇到运算符则弹出右、左孩子挂到新结点再入栈。栈底即整棵树的根。
>
> 求值时叶子返回整数值，内部结点对左右子树结果做对应四则运算（除法整除）。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The input is postfix, so an operator always follows its two operands and a stack rebuilds the tree.
>
> Digits are pushed; an operator pops the right then left child, attaches them, and pushes the new node. The remaining node is the root.
>
> Evaluation returns the integer at a leaf and applies the operator to the two children, using integer division.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入后缀表达式序列 postfix"]) --> A["初始化结点栈并逐项扫描记号"]
    A --> B{"当前记号是数字还是运算符?"}
    B -->|"数字"| C["构造叶结点直接入栈"]
    B -->|"运算符"| D["弹出右孩子与左孩子挂到新结点再入栈"]
    C --> E["全部扫描完毕得栈顶根结点"]
    D --> E
    E --> Z(["调用 evaluate 递归计算四则运算返回结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1628 Design an Expression Tree With Evaluate Function.js](./1628%20Design%20an%20Expression%20Tree%20With%20Evaluate%20Function.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-an-expression-tree-with-evaluate-function/description/
 */

/**
 * This is the interface for the expression tree Node.
 * You should not remove it, and you can define some classes to implement it.
 */
var Node = function() {
  if (this.constructor === Node) {
    throw new Error('Cannot instanciate abstract class');
  }
};

Node.prototype.evaluate = function() {
  throw new Error('Cannot call abstract method');
};

class NumberNode extends Node {
  constructor(value) {
    super();
    this.value = parseInt(value);
  }

  evaluate() {
    return this.value;
  }
}

class OperatorNode extends Node {
  constructor(operator, left, right) {
    super();
    this.operator = operator;
    this.left = left;
    this.right = right;
  }

  evaluate() {
    const leftValue = this.left.evaluate();
    const rightValue = this.right.evaluate();

    switch (this.operator) {
      case '+':
        return leftValue + rightValue;
      case '-':
        return leftValue - rightValue;
      case '*':
        return leftValue * rightValue;
      case '/':
        return Math.floor(leftValue / rightValue);
      default:
        throw new Error('Unknown operator');
    }
  }
}

/**
 * This is the TreeBuilder class.
 * You can treat it as the driver code that takes the postinfix input
 * and returns the expression tree representing it as a Node.
 */
class TreeBuilder {
  buildTree(postfix) {
    const stack = [];
    const operators = new Set(['+', '-', '*', '/']);

    for (const token of postfix) {
      if (operators.has(token)) {
        const right = stack.pop();
        const left = stack.pop();
        stack.push(new OperatorNode(token, left, right));
      } else {
        stack.push(new NumberNode(token));
      }
    }

    return stack[0];
  }
}
```

### Go

> 源码：[1628 Design an Expression Tree With Evaluate Function.go](./1628%20Design%20an%20Expression%20Tree%20With%20Evaluate%20Function.go)

```go
// @desc see:https://leetcode.com/problems/design-an-expression-tree-with-evaluate-function/description/

import "strconv"

type Node interface {
	Evaluate() int
}

type numberNode struct {
	value int
}

func (n *numberNode) Evaluate() int {
	return n.value
}

type operatorNode struct {
	op    string
	left  Node
	right Node
}

func (n *operatorNode) Evaluate() int {
	leftVal := n.left.Evaluate()
	rightVal := n.right.Evaluate()
	switch n.op {
	case "+":
		return leftVal + rightVal
	case "-":
		return leftVal - rightVal
	case "*":
		return leftVal * rightVal
	case "/":
		return leftVal / rightVal
	default:
		return 0
	}
}

type TreeBuilder struct{}

func Constructor() TreeBuilder {
	return TreeBuilder{}
}

func (this *TreeBuilder) BuildTree(postfix []string) Node {
	var stack []Node
	for _, token := range postfix {
		if token == "+" || token == "-" || token == "*" || token == "/" {
			right := stack[len(stack)-1]
			left := stack[len(stack)-2]
			stack = stack[:len(stack)-2]
			stack = append(stack, &operatorNode{op: token, left: left, right: right})
		} else {
			val, _ := strconv.Atoi(token)
			stack = append(stack, &numberNode{value: val})
		}
	}
	return stack[0]
}
```

### Rust

> 源码：[1628 Design an Expression Tree With Evaluate Function.rs](./1628%20Design%20an%20Expression%20Tree%20With%20Evaluate%20Function.rs)

```rust
// @desc see:https://leetcode.com/problems/design-an-expression-tree-with-evaluate-function/description/

pub trait Node {
    fn evaluate(&self) -> i32;
}

struct NumberNode {
    value: i32,
}

impl Node for NumberNode {
    fn evaluate(&self) -> i32 {
        self.value
    }
}

struct OperatorNode {
    op: char,
    left: Box<dyn Node>,
    right: Box<dyn Node>,
}

impl Node for OperatorNode {
    fn evaluate(&self) -> i32 {
        let l = self.left.evaluate();
        let r = self.right.evaluate();
        match self.op {
            '+' => l + r,
            '-' => l - r,
            '*' => l * r,
            '/' => l / r,
            _ => 0,
        }
    }
}

pub struct TreeBuilder;

impl TreeBuilder {
    pub fn new() -> Self {
        TreeBuilder
    }

    pub fn build_tree(&self, postfix: Vec<String>) -> Box<dyn Node> {
        let mut stack: Vec<Box<dyn Node>> = Vec::new();
        for token in postfix {
            match token.as_str() {
                "+" | "-" | "*" | "/" => {
                    let right = stack.pop().unwrap();
                    let left = stack.pop().unwrap();
                    let op = token.chars().next().unwrap();
                    stack.push(Box::new(OperatorNode { op, left, right }));
                }
                _ => {
                    let value = token.parse::<i32>().unwrap();
                    stack.push(Box::new(NumberNode { value }));
                }
            }
        }
        stack.pop().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1628](https://leetcode.cn/problems/design-an-expression-tree-with-evaluate-function/description/) · [LeetCode #1628](https://leetcode.com/problems/design-an-expression-tree-with-evaluate-function/description/)。
