# [20. 有效的括号 (Valid Parentheses)](https://leetcode.cn/problems/valid-parentheses/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`、`括号序列`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-parentheses/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-parentheses/description/) | 源码：[JavaScript](./20%20Valid%20Parentheses.js) · [Go](./20%20Valid%20Parentheses.go) · [Rust](./20%20Valid%20Parentheses.rs)

## 题目描述

<p>给定一个只包括 <code>'('</code>，<code>')'</code>，<code>'{'</code>，<code>'}'</code>，<code>'['</code>，<code>']'</code>&nbsp;的字符串 <code>s</code> ，判断字符串是否有效。</p>

<p>有效字符串需满足：</p>

<ol>
	<li>左括号必须用相同类型的右括号闭合。</li>
	<li>左括号必须以正确的顺序闭合。</li>
	<li>每个右括号都有一个对应的相同类型的左括号。</li>
</ol>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "()"</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "()[]{}"</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "(]"</span></p>

<p><span class="example-io"><b>输出：</b>false</span></p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "([])"</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>
</div>

<p><strong class="example">示例 5：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "([)]"</span></p>

<p><span class="example-io"><b>输出：</b>false</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>
	<li><code>s</code> 仅由括号 <code>'()[]{}'</code> 组成</li>
</ul>

## 解题思路（中文）

### 方法一：栈

> **思考**
>
> 把已经相邻的 $()$、 $[]$ 和 $\{\}$ 反复从字符串中删去，直到不能再删，结果是正确的。每一轮都要重新扫描， $n \le 10^4$ 时最坏会退化成 $O(n^2)$，括号层层嵌套时也容易超时。
>
> 瓶颈在于配对并不只看相邻的两个字符。后出现的左括号必须先被闭合，更早的左括号还要留在原处；像 $([)]$ 这种交错，局部删除已经无法把字符串消成空串。
>
> 于是匹配是后进先出的：当前右括号唯一合法的对象，就是最近一个尚未闭合的左括号。栈用来记录这些尚未完成的匹配。读到左括号时，把与之对应的右括号压入栈顶，也就是把下一次允许出现的右括号放在最上面；读到右括号时只和栈顶比较。不相等说明类型或顺序已经错了。扫完之后栈里还有元素，则说明仍有左括号没有闭合。

用哈希表 $d$ 记录每种左括号对应的右括号，用栈 $\textit{stk}$ 保存尚未匹配的右括号。从左到右扫描字符串 $s$。当前字符是左括号时，将 $d$ 中对应的右括号压入 $\textit{stk}$；当前字符是右括号时，若 $\textit{stk}$ 为空，或弹出的栈顶与该字符不相等，则返回 `false`。

扫描结束后，若 $\textit{stk}$ 为空，说明每一对括号都按正确的类型和顺序闭合，返回 `true`；否则仍有左括号没有闭合，返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Stack

> **Thinking**
>
> Repeatedly deleting adjacent pairs $()$, $[]$, and $\{\}$ until nothing is left is correct, but each pass rescans the string. With $n \le 10^4$, deeply nested input falls to $O(n^2)$ and can easily time out.
>
> The bottleneck is that a match is more than two neighboring characters. A later opener must close first, while an earlier one stays open. Once the brackets cross, as in $([)]$, deleting neighbors cannot reduce the string to empty.
>
> Matching is therefore last-in, first-out: the only legal partner of the current closer is the most recent unmatched opener. A stack keeps those unfinished matches. An opener pushes its closer, so the closer allowed next sits on top, and a closer is compared only with that top. A mismatch means the type or the order is already wrong, and a non-empty stack at the end means some opener never closed.

We use a hash table $d$ to map each opening bracket to its closing bracket, and a stack $\textit{stk}$ to store closers that have not been matched yet. Scan $s$ from left to right. When the current character is an opening bracket, push the corresponding closer from $d$ onto $\textit{stk}$. When it is a closing bracket, return `false` if $\textit{stk}$ is empty or the popped top is different from that character.

After the scan, return `true` if $\textit{stk}$ is empty: every pair has been closed in the right type and order. If the stack still holds a closer, some opening bracket was never matched, so return `false`.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入括号串 s"]) --> A["初始化空栈 stack 与右左括号映射"]
    A --> B["遍历字符 ch"]
    B --> C{"ch 为左括号?"}
    C -->|"是"| D["ch 入栈"]
    C -->|"否"| E{"栈非空且栈顶匹配 ch?"}
    E -->|"是"| F["弹出栈顶元素"]
    E -->|"否"| G(["返回 false"])
    D --> B
    F --> B
    B -->|"遍历结束"| Z(["返回 stack 是否为空"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[20 Valid Parentheses.js](./20%20Valid%20Parentheses.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-parentheses/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function (s) {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const ch of s) {
    if (!pairs[ch]) stack.push(ch);
    else if (stack.pop() !== pairs[ch]) return false;
  }
  return stack.length === 0;
};
```

### Go

> 源码：[20 Valid Parentheses.go](./20%20Valid%20Parentheses.go)

```go
// @desc see:https://leetcode.com/problems/valid-parentheses/description/

func isValid(s string) bool {
	stk := []byte{}
	d := map[byte]byte{'(': ')', '[': ']', '{': '}'}
	for i := 0; i < len(s); i++ {
		c := s[i]
		if v, ok := d[c]; ok {
			stk = append(stk, v)
		} else if len(stk) == 0 || stk[len(stk)-1] != c {
			return false
		} else {
			stk = stk[:len(stk)-1]
		}
	}
	return len(stk) == 0
}
```

### Rust

> 源码：[20 Valid Parentheses.rs](./20%20Valid%20Parentheses.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-parentheses/description/

use std::collections::HashMap;

impl Solution {
    pub fn is_valid(s: String) -> bool {
        let d: HashMap<char, char> = [('(', ')'), ('[', ']'), ('{', '}')]
            .iter()
            .copied()
            .collect();
        let mut stk = Vec::new();
        for c in s.chars() {
            if let Some(&v) = d.get(&c) {
                stk.push(v);
            } else if stk.pop() != Some(c) {
                return false;
            }
        }
        stk.is_empty()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #20](https://leetcode.cn/problems/valid-parentheses/description/) · [LeetCode #20](https://leetcode.com/problems/valid-parentheses/description/)。
