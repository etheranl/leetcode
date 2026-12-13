# [921. 使括号有效的最少添加 (Minimum Add to Make Parentheses Valid)](https://leetcode.cn/problems/minimum-add-to-make-parentheses-valid/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`字符串`、`括号序列`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-add-to-make-parentheses-valid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/description/) | 源码：[JavaScript](./921%20Minimum%20Add%20to%20Make%20Parentheses%20Valid.js) · [Go](./921%20Minimum%20Add%20to%20Make%20Parentheses%20Valid.go) · [Rust](./921%20Minimum%20Add%20to%20Make%20Parentheses%20Valid.rs)

## 题目描述

<p>只有满足下面几点之一，括号字符串才是有效的：</p>

<ul>
	<li>它是一个空字符串，或者</li>
	<li>它可以被写成&nbsp;<code>AB</code>&nbsp;（<code>A</code>&nbsp;与&nbsp;<code>B</code>&nbsp;连接）, 其中&nbsp;<code>A</code> 和&nbsp;<code>B</code>&nbsp;都是有效字符串，或者</li>
	<li>它可以被写作&nbsp;<code>(A)</code>，其中&nbsp;<code>A</code>&nbsp;是有效字符串。</li>
</ul>

<p>给定一个括号字符串 <code>s</code> ，在每一次操作中，你都可以在字符串的任何位置插入一个括号</p>

<ul>
	<li>例如，如果 <code>s = "()))"</code> ，你可以插入一个开始括号为 <code>"(()))"</code> 或结束括号为 <code>"())))"</code> 。</li>
</ul>

<p>返回 <em>为使结果字符串 <code>s</code> 有效而必须添加的最少括号数</em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "())"
<strong>输出：</strong>1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "((("
<strong>输出：</strong>3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s</code> 只包含&nbsp;<code>'('</code> 和&nbsp;<code>')'</code>&nbsp;字符。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 栈

> **思考**
>
> 添加最少括号使序列合法。栈匹配后剩余的左右括号都必须各补一个配对。左括号入栈，右括号优先与栈顶左括号抵消，否则入栈；结束时栈长即为答案。

这个问题属于经典的括号匹配问题，可以使用“贪心 + 栈”来解决。

遍历字符串 $s$ 的每个字符 $c$：

- 若 $c$ 为左括号，直接将 $c$ 入栈；
- 若 $c$ 为右括号，此时如果栈不为空，且栈顶元素为左括号，则将栈顶元素出栈，表示匹配成功；否则将 $c$ 入栈。

遍历结束后，栈中剩余的元素个数即为需要添加的括号数。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Stack

> **Thinking**
>
> We must add the fewest parentheses to make the string valid. Whatever remains on a matching stack needs one counterpart each. Push a left parenthesis; a right one pops a matching left if possible, otherwise it stays. The final stack size is the answer.

This problem is a classic parenthesis matching problem, which can be solved using "Greedy + Stack".

Iterate through each character $c$ in the string $s$:

- If $c$ is a left parenthesis, directly push $c$ into the stack;
- If $c$ is a right parenthesis, at this point if the stack is not empty, and the top element of the stack is a left parenthesis, then pop the top element of the stack, indicating a successful match; otherwise, push $c$ into the stack.

After the iteration ends, the number of remaining elements in the stack is the number of parentheses that need to be added.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入括号串 s"]) --> A["初始化空栈 stk 遍历字符 c"]
    A --> B{"c 为右括号且栈顶为左括号?"}
    B -->|"是"| C["弹出栈顶左括号完成配对"]
    B -->|"否"| D["将 c 压入栈 stk"]
    C --> E{"遍历完所有字符?"}
    D --> E
    E -->|"否"| A
    E -->|"是"| Z(["返回栈内剩余字符数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[921 Minimum Add to Make Parentheses Valid.js](./921%20Minimum%20Add%20to%20Make%20Parentheses%20Valid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var minAddToMakeValid = function (s) {
    const l = s.length;
    s = s.replace('()', '');
    return s.length === l ? l : minAddToMakeValid(s);
};
```

### Go

> 源码：[921 Minimum Add to Make Parentheses Valid.go](./921%20Minimum%20Add%20to%20Make%20Parentheses%20Valid.go)

```go
// @desc see:https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/description/

func minAddToMakeValid(s string) int {
	stk := []rune{}
	for _, c := range s {
		if c == ')' && len(stk) > 0 && stk[len(stk)-1] == '(' {
			stk = stk[:len(stk)-1]
		} else {
			stk = append(stk, c)
		}
	}
	return len(stk)
}
```

### Rust

> 源码：[921 Minimum Add to Make Parentheses Valid.rs](./921%20Minimum%20Add%20to%20Make%20Parentheses%20Valid.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/description/

impl Solution {
    pub fn min_add_to_make_valid(s: String) -> i32 {
        let (ans, cnt) = s.bytes().fold((0, 0), |(ans, cnt), c| {
            if c == b'(' {
                (ans, cnt + 1)
            } else if cnt > 0 {
                (ans, cnt - 1)
            } else {
                (ans + 1, cnt)
            }
        });
        ans + cnt
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #921](https://leetcode.cn/problems/minimum-add-to-make-parentheses-valid/description/) · [LeetCode #921](https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/description/)。
