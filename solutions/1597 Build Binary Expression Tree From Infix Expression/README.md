# [1597. 根据中缀表达式构造二叉表达式树 (Build Binary Expression Tree From Infix Expression) 🔒](https://leetcode.cn/problems/build-binary-expression-tree-from-infix-expression/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`树`、`字符串`、`二叉树`
>
> [力扣中文题面](https://leetcode.cn/problems/build-binary-expression-tree-from-infix-expression/description/) · [LeetCode 英文题面](https://leetcode.com/problems/build-binary-expression-tree-from-infix-expression/description/) | 源码：[JavaScript](./1597%20Build%20Binary%20Expression%20Tree%20From%20Infix%20Expression.js) · [Go](./1597%20Build%20Binary%20Expression%20Tree%20From%20Infix%20Expression.go) · [Rust](./1597%20Build%20Binary%20Expression%20Tree%20From%20Infix%20Expression.rs)

## 题目描述

<p><strong>二叉表达式树</strong> 是一种表达算术表达式的二叉树。二叉表达式树中的每一个节点都有零个或两个子节点。&nbsp;叶节点（有 0 个子节点的节点）表示操作数，非叶节点（有 2 个子节点的节点）表示运算符：&nbsp;<code>'+'</code>&nbsp;（加）、&nbsp;<code>'-'</code> （减）、&nbsp;<code>'*'</code> （乘）和&nbsp;<code>'/'</code> （除）。</p>

<p>对于每一个运算符为 <code>o</code> 的非叶节点，对应的<strong> <a href="http://baike.baidu.com/item/中缀表达式/2725244?fr=aladdin" target="_blank">中缀表达式</a></strong> 为&nbsp;<code>(A o B)</code>，其中&nbsp;<code>A</code>&nbsp;是左子树所表达的表达式，&nbsp;<code>B</code>&nbsp;是右子树所表达的表达式。</p>

<p>给定一个<strong> 中缀表达式 </strong>字符串&nbsp;<code>s</code>，其中包含操作数、上面提到的运算符，以及括号&nbsp;<code>'('</code>&nbsp;与&nbsp;<code>')'</code>&nbsp;。</p>

<p>返回一个有效的<strong> 二叉表达式树</strong>，其 <a href="http://baike.baidu.com/item/中序遍历/757281?fr=aladdin" target="_blank"><strong>中序遍历</strong></a><sup> </sup>序列对应表达式 <code>s</code> 消除括号后的序列（详情参见下面的示例）<em>。</em></p>

<p><strong>注意，表达式的一般解析顺序适用于&nbsp;</strong><code>s</code>，即优先解析括号内的表达式，然后解析乘除法，最后解析加减法。</p>

<p>同时，操作数在 <code>s</code> 和树的中序遍历中 <strong>出现顺序相同</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/ex1-4.png" style="width: 250px; height: 161px;" />
<pre>
<strong>输入：</strong>s = "3*4-2*5"
<strong>输出：</strong>[-,*,*,3,4,2,5]
<strong>解释：</strong>上面是唯一一种有效的二叉表达式树，其中序遍历生成 s 。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/ex1-2.png" style="width: 150px; height: 210px;" />
<pre>
<strong>输入：</strong>s = "2-3/(5*2)+1"
<strong>输出：</strong>[+,-,1,2,/,null,null,null,null,3,*,null,null,5,2]
<strong>解释：</strong>上面的树的中序遍历为 2-3/5*2+1 ，与 s 消除括号后相同。该树还会生成正确的结果，其操作数的顺序与 s 中出现的顺序相同。
下面的树也是一个有效的二叉表达式树，具有与 s 相同的中序遍历，但它不是一个有效的答案，因为它的求值结果不同。
<img alt="" src="./images/ex1-1.png" style="width: 201px; height: 281px;" />
下面的树也是无效的。尽管它的计算结果相等并与上述树等效，但其中序遍历不会产生 s ，并且其操作数与 s 中的顺序也不相同。
<img alt="" src="./images/ex1-3.png" style="width: 281px; height: 281px;" />
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "1+2+3+4+5"
<strong>输出：</strong>[+,+,5,+,4,null,null,+,3,null,null,1,2]
<strong>解释：</strong>二叉树 [+,+,5,+,+,null,null,1,2,3,4] 也是诸多有效的二叉表达式树之一。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code>&nbsp;中包含数字和字符&nbsp;<code>'('</code>、&nbsp;<code>')'</code>、<code>'+'</code>、&nbsp;<code>'-'</code>、&nbsp;<code>'*'</code>、&nbsp;<code>'/'</code> 。</li>
	<li><code>s</code>&nbsp;中的操作数 <strong>恰好</strong> 是一位数字。</li>
	<li>题目数据保证 <code>s</code> 是一个有效的表达式。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 由中缀表达式建二叉表达式树，须遵守括号、先乘除后加减，且中序遍历去掉括号后与原串一致。表达式长度不超过 $100$，用栈做一遍算符优先级分析即可。
>
> 维护操作数栈与运算符栈：数字生成叶节点；运算符按优先级弹出并与栈顶两个操作数合成内部节点；括号用于改变弹出时机。扫完后弹出剩余运算符，栈中最后的节点即为根。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Build an expression tree from an infix string, honoring parentheses and precedence, so that an inorder walk (without parentheses) reproduces $s$. The length is at most $100$, so one precedence parse with stacks is enough.
>
> Keep an operand stack and an operator stack: digits become leaves; an operator pops while it has lower-or-equal precedence and builds an internal node from two operands; parentheses control when to pop. After the scan, flush remaining operators; the last node is the root.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入中缀表达式 s"]) --> A["初始化操作数节点栈 ops 与运算符栈 opt"]
    A --> B{"遍历表达式字符 ch 的类型?"}
    B -->|"数字"| C["构建叶节点并压入 ops 栈"]
    B -->|"左括号 '('"| D["直接压入 opt 栈"]
    B -->|"右括号 ')'"| E["循环弹 opt 栈顶合并 ops 顶部两节点建树直到 '('"]
    B -->|"运算符"| F["先弹优先级 ≥ ch 的运算符建子树，再入 opt 栈"]
    C -->|"继续"| B
    D -->|"继续"| B
    E -->|"继续"| B
    F -->|"继续"| B
    B -->|"扫描结束"| Z(["弹出 opt 剩余符号合并建树并返回 ops 栈顶"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1597 Build Binary Expression Tree From Infix Expression.js](./1597%20Build%20Binary%20Expression%20Tree%20From%20Infix%20Expression.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/build-binary-expression-tree-from-infix-expression/description/
 */

/**
 * Definition for a binary tree node.
 * function Node(val, left, right) {
 *     this.val = (val===undefined ? " " : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {string} s
 * @return {Node}
 */
var expTree = function(s) {
  const operators = new Map([['+', 1], ['-', 1], ['*', 2], ['/', 2]]);
  const operatorStack = [];
  const operandStack = [];

  for (let i = 0; i < s.length; i++) {
    const char = s[i];

    if (char >= '0' && char <= '9') {
      operandStack.push(createNode(char));
    } else if (char === '(') {
      operatorStack.push(char);
    } else if (char === ')') {
      while (operatorStack.length > 0 && operatorStack[operatorStack.length - 1] !== '(') {
        processOperator();
      }
      operatorStack.pop();
    } else if (operators.has(char)) {
      while (operatorStack.length > 0 && operatorStack[operatorStack.length - 1] !== '('
        && operators.get(operatorStack[operatorStack.length - 1]) >= operators.get(char)) {
        processOperator();
      }
      operatorStack.push(char);
    }
  }

  while (operatorStack.length > 0) {
    processOperator();
  }

  return operandStack[0];

  function processOperator() {
    const operator = operatorStack.pop();
    const right = operandStack.pop();
    const left = operandStack.pop();
    const node = createNode(operator);
    node.left = left;
    node.right = right;
    operandStack.push(node);
  }

  function createNode(val) {
    return new Node(val);
  }
};
```

### Go

> 源码：[1597 Build Binary Expression Tree From Infix Expression.go](./1597%20Build%20Binary%20Expression%20Tree%20From%20Infix%20Expression.go)

```go
// @desc see:https://leetcode.com/problems/build-binary-expression-tree-from-infix-expression/description/

/**
 * Definition for a binary tree node.
 * type Node struct {
 *     Val byte
 *     Left *Node
 *     Right *Node
 * }
 */

func expTree(s string) *Node {
	precedence := map[byte]int{'+': 1, '-': 1, '*': 2, '/': 2}
	var opStack []byte
	var nodeStack []*Node

	processOperator := func() {
		op := opStack[len(opStack)-1]
		opStack = opStack[:len(opStack)-1]
		right := nodeStack[len(nodeStack)-1]
		left := nodeStack[len(nodeStack)-2]
		nodeStack = nodeStack[:len(nodeStack)-2]
		nodeStack = append(nodeStack, &Node{Val: op, Left: left, Right: right})
	}

	for i := 0; i < len(s); i++ {
		ch := s[i]
		if ch >= '0' && ch <= '9' {
			nodeStack = append(nodeStack, &Node{Val: ch})
		} else if ch == '(' {
			opStack = append(opStack, ch)
		} else if ch == ')' {
			for len(opStack) > 0 && opStack[len(opStack)-1] != '(' {
				processOperator()
			}
			opStack = opStack[:len(opStack)-1]
		} else if prec, ok := precedence[ch]; ok {
			for len(opStack) > 0 && opStack[len(opStack)-1] != '(' && precedence[opStack[len(opStack)-1]] >= prec {
				processOperator()
			}
			opStack = append(opStack, ch)
		}
	}

	for len(opStack) > 0 {
		processOperator()
	}

	return nodeStack[0]
}
```

### Rust

> 源码：[1597 Build Binary Expression Tree From Infix Expression.rs](./1597%20Build%20Binary%20Expression%20Tree%20From%20Infix%20Expression.rs)

```rust
// @desc see:https://leetcode.com/problems/build-binary-expression-tree-from-infix-expression/description/

use std::cell::RefCell;
use std::rc::Rc;

#[derive(Debug, PartialEq, Eq)]
pub struct Node {
    pub val: char,
    pub left: Option<Rc<RefCell<Node>>>,
    pub right: Option<Rc<RefCell<Node>>>,
}

impl Node {
    #[inline]
    pub fn new(val: char) -> Self {
        Node {
            val,
            left: None,
            right: None,
        }
    }
}

impl Solution {
    pub fn exp_tree(s: String) -> Option<Rc<RefCell<Node>>> {
        fn prec(op: char) -> i32 {
            match op {
                '+' | '-' => 1,
                '*' | '/' => 2,
                _ => 0,
            }
        }

        fn process_operator(
            op_stack: &mut Vec<char>,
            node_stack: &mut Vec<Option<Rc<RefCell<Node>>>>,
        ) {
            let op = op_stack.pop().unwrap();
            let right = node_stack.pop().unwrap();
            let left = node_stack.pop().unwrap();
            node_stack.push(Some(Rc::new(RefCell::new(Node { val: op, left, right }))));
        }

        let mut op_stack = Vec::new();
        let mut node_stack = Vec::new();

        for ch in s.chars() {
            match ch {
                '0'..='9' => {
                    node_stack.push(Some(Rc::new(RefCell::new(Node::new(ch)))));
                }
                '(' => op_stack.push(ch),
                ')' => {
                    while op_stack.last().is_some_and(|&c| c != '(') {
                        process_operator(&mut op_stack, &mut node_stack);
                    }
                    op_stack.pop();
                }
                '+' | '-' | '*' | '/' => {
                    while op_stack
                        .last()
                        .is_some_and(|&c| c != '(' && prec(c) >= prec(ch))
                    {
                        process_operator(&mut op_stack, &mut node_stack);
                    }
                    op_stack.push(ch);
                }
                _ => {}
            }
        }

        while !op_stack.is_empty() {
            process_operator(&mut op_stack, &mut node_stack);
        }

        node_stack.pop().flatten()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1597](https://leetcode.cn/problems/build-binary-expression-tree-from-infix-expression/description/) · [LeetCode #1597](https://leetcode.com/problems/build-binary-expression-tree-from-infix-expression/description/)。
