# [3703. 移除K-平衡子字符串 (Remove K-Balanced Substrings)](https://leetcode.cn/problems/remove-k-balanced-substrings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-k-balanced-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-k-balanced-substrings/description/) | 源码：[JavaScript](./3703%20Remove%20K-Balanced%20Substrings.js) · [Go](./3703%20Remove%20K-Balanced%20Substrings.go) · [Rust](./3703%20Remove%20K-Balanced%20Substrings.rs)

## 题目描述

<p>给你一个只包含 <code>'('</code> 和 <code>')'</code> 的字符串 <code>s</code>，以及一个整数 <code>k</code>。</p>

<p>如果一个 <strong>字符串</strong>&nbsp;恰好是 <code>k</code> 个&nbsp;<strong>连续&nbsp;</strong>的 <code>'('</code> 后面跟着 <code>k</code> 个&nbsp;<strong>连续&nbsp;</strong>的 <code>')'</code>，即 <code>'(' * k + ')' * k</code> ，那么称它是&nbsp;<strong>k-平衡&nbsp;</strong>的。</p>

<p>例如，如果 <code>k = 3</code>，k-平衡字符串是 <code>"((()))"</code>。</p>

<p>你必须&nbsp;<strong>重复地&nbsp;</strong>从 <code>s</code> 中移除所有&nbsp;<strong>不重叠 的 k-平衡子串</strong>，然后将剩余部分连接起来。持续这个过程直到不存在 k-平衡&nbsp;<strong>子串&nbsp;</strong>为止。</p>

<p>返回所有可能的移除操作后的最终字符串。</p>

<p><strong>子串&nbsp;</strong>是字符串中&nbsp;<strong>连续&nbsp;</strong>的&nbsp;<strong>非空&nbsp;</strong>字符序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "(())", k = 1</span></p>

<p><strong>输出:</strong> <span class="example-io">""</span></p>

<p><strong>解释:</strong></p>

<p>k-平衡子串是 <code>"()"</code></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">步骤</th>
			<th style="border: 1px solid black;">当前 <code>s</code></th>
			<th style="border: 1px solid black;"><code>k-平衡</code></th>
			<th style="border: 1px solid black;">结果 <code>s</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>(())</code></td>
			<td style="border: 1px solid black;"><code>(<s><strong>()</strong></s>)</code></td>
			<td style="border: 1px solid black;"><code>()</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>()</code></td>
			<td style="border: 1px solid black;"><s><strong><code>()</code></strong></s></td>
			<td style="border: 1px solid black;">Empty</td>
		</tr>
	</tbody>
</table>

<p>因此，最终字符串是 <code>""</code>。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "(()(", k = 1</span></p>

<p><strong>输出:</strong> <span class="example-io">"(("</span></p>

<p><strong>解释:</strong></p>

<p>k-平衡子串是 <code>"()"</code></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">步骤</th>
			<th style="border: 1px solid black;">当前 <code>s</code></th>
			<th style="border: 1px solid black;"><code>k-平衡</code></th>
			<th style="border: 1px solid black;">结果 <code>s</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>(()(</code></td>
			<td style="border: 1px solid black;"><code>(<s><strong>()</strong></s>(</code></td>
			<td style="border: 1px solid black;"><code>((</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>((</code></td>
			<td style="border: 1px solid black;">-</td>
			<td style="border: 1px solid black;"><code>((</code></td>
		</tr>
	</tbody>
</table>

<p>因此，最终字符串是 <code>"(("</code>。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "((()))()()()", k = 3</span></p>

<p><strong>输出:</strong> <span class="example-io">"()()()"</span></p>

<p><strong>解释:</strong></p>

<p>k-平衡子串是 <code>"((()))"</code></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">步骤</th>
			<th style="border: 1px solid black;">当前 <code>s</code></th>
			<th style="border: 1px solid black;"><code>k-平衡</code></th>
			<th style="border: 1px solid black;">结果 <code>s</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>((()))()()()</code></td>
			<td style="border: 1px solid black;"><code><s><strong>((()))</strong></s>()()()</code></td>
			<td style="border: 1px solid black;"><code>()()()</code></td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>()()()</code></td>
			<td style="border: 1px solid black;">-</td>
			<td style="border: 1px solid black;"><code>()()()</code></td>
		</tr>
	</tbody>
</table>

<p>因此，最终字符串是 <code>"()()()"</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由 <code>'('</code> 和 <code>')'</code> 组成。</li>
	<li><code>1 &lt;= k &lt;= s.length / 2</code></li>
</ul>

## 解题思路（中文）

### 方法一：栈

> **思考**
>
> 反复在字符串中查找并删除 $k$ 段连续括号，朴素替换会多次扫描同一段。连续相同字符可以压缩，栈中只存「字符及其个数」。每当栈顶恰好积累 $k$ 个右括号、且其下至少还有 $k$ 个左括号时立即消去，级联删除在一次遍历中完成。

我们用一个栈来维护当前字符串的状态。栈中的每个元素是一个二元组，表示某个字符及其连续出现的次数。

遍历字符串中的每个字符：

- 如果栈不为空且栈顶元素的字符与当前字符相同，则将栈顶元素的计数加一。
- 否则，将当前字符和计数 1 作为一个新元素压入栈中。
- 如果当前字符是 `')'`，且栈中至少有两个元素，且栈顶元素的计数等于 $k$，且栈顶元素的前一个元素的计数大于等于 $k$，则弹出栈顶元素，并将前一个元素的计数减去 $k$。如果前一个元素的计数变为 0，则也将其弹出。

遍历结束后，栈中剩下的元素即为最终字符串的状态。我们将这些元素按顺序连接起来，得到结果字符串。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Stack

> **Thinking**
>
> Repeatedly searching for and deleting $k$-balanced runs would rescan the same region many times. Consecutive equal characters can be compressed, so the stack stores only a character and its count. Whenever the top holds exactly $k$ closing parentheses and the run beneath it has at least $k$ opening ones, we cancel them immediately, so cascading deletions finish in one pass.

We use a stack to maintain the current state of the string. Each element in the stack is a pair representing a character and its consecutive count.

Traverse each character in the string:

- If the stack is not empty and the character of the top element matches the current character, increment the count of the top element.
- Otherwise, push the current character with count 1 as a new element onto the stack.
- If the current character is `')'`, and there are at least two elements in the stack, and the count of the top element equals $k$, and the count of the previous element is greater than or equal to $k$, then pop the top element and subtract $k$ from the count of the previous element. If the count of the previous element becomes 0, pop it as well.

After traversal, the remaining elements in the stack represent the final state of the string. We concatenate these elements in order to get the result string.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入括号串 s 与 k"]) --> A["初始化字符与连续计数的合并栈"]
    A --> B["遍历字符 c: 与栈顶同字符则计数加一, 否则压新项"]
    B --> C{"栈顶为 ) 且计数等于 k, 下方为 ( 且计数 ≥ k?"}
    C -->|"是"| D["弹出栈顶 k 个 ) 并从下方 ( 减去 k"]
    C -->|"否"| E{"字符串遍历完成?"}
    D --> E
    E -->|"否"| B
    E -->|"是"| Z(["将栈中剩余片段拼接返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3703 Remove K-Balanced Substrings.js](./3703%20Remove%20K-Balanced%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-k-balanced-substrings/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
var removeSubstring = function(s, k) {
    const chars = [];
    const cnts = [];
    for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if (chars.length > 0 && chars[chars.length - 1] === c) {
            cnts[cnts.length - 1]++;
        } else {
            chars.push(c);
            cnts.push(1);
        }
        const len = chars.length;
        if (c === ')' && len > 1 && cnts[len - 1] === k && cnts[len - 2] >= k) {
            chars.pop();
            cnts.pop();
            cnts[len - 2] -= k;
            if (cnts[len - 2] === 0) {
                chars.pop();
                cnts.pop();
            }
        }
    }
    const out = [];
    for (let i = 0; i < chars.length; i++) {
        out.push(chars[i].repeat(cnts[i]));
    }
    return out.join('');
};
```

### Go

> 源码：[3703 Remove K-Balanced Substrings.go](./3703%20Remove%20K-Balanced%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/remove-k-balanced-substrings/description/

func removeSubstring(s string, k int) string {
	type pair struct {
		ch    byte
		count int
	}
	stk := make([]pair, 0)
	for i := 0; i < len(s); i++ {
		c := s[i]
		if len(stk) > 0 && stk[len(stk)-1].ch == c {
			stk[len(stk)-1].count++
		} else {
			stk = append(stk, pair{c, 1})
		}
		if c == ')' && len(stk) > 1 {
			top := &stk[len(stk)-1]
			prev := &stk[len(stk)-2]
			if top.count == k && prev.count >= k {
				stk = stk[:len(stk)-1]
				prev.count -= k
				if prev.count == 0 {
					stk = stk[:len(stk)-1]
				}
			}
		}
	}
	res := make([]byte, 0)
	for _, p := range stk {
		for i := 0; i < p.count; i++ {
			res = append(res, p.ch)
		}
	}
	return string(res)
}
```

### Rust

> 源码：[3703 Remove K-Balanced Substrings.rs](./3703%20Remove%20K-Balanced%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-k-balanced-substrings/description/

impl Solution {
    pub fn remove_substring(s: String, k: i32) -> String {
        let k = k as usize;
        let mut stk: Vec<(u8, usize)> = Vec::new();
        for c in s.bytes() {
            if let Some(top) = stk.last_mut() {
                if top.0 == c {
                    top.1 += 1;
                } else {
                    stk.push((c, 1));
                }
            } else {
                stk.push((c, 1));
            }
            let len = stk.len();
            if c == b')' && len > 1 && stk[len - 1].1 == k && stk[len - 2].1 >= k {
                stk.pop();
                stk[len - 2].1 -= k;
                if stk[len - 2].1 == 0 {
                    stk.pop();
                }
            }
        }
        let mut res = Vec::new();
        for (ch, count) in stk {
            res.resize(res.len() + count, ch);
        }
        String::from_utf8(res).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3703](https://leetcode.cn/problems/remove-k-balanced-substrings/description/) · [LeetCode #3703](https://leetcode.com/problems/remove-k-balanced-substrings/description/)。
