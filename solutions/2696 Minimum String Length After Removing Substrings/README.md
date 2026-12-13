# [2696. 删除子串后的字符串最小长度 (Minimum String Length After Removing Substrings)](https://leetcode.cn/problems/minimum-string-length-after-removing-substrings/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`栈`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-string-length-after-removing-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-string-length-after-removing-substrings/description/) | 源码：[JavaScript](./2696%20Minimum%20String%20Length%20After%20Removing%20Substrings.js) · [Go](./2696%20Minimum%20String%20Length%20After%20Removing%20Substrings.go) · [Rust](./2696%20Minimum%20String%20Length%20After%20Removing%20Substrings.rs)

## 题目描述

<p>给你一个仅由 <strong>大写</strong> 英文字符组成的字符串 <code>s</code> 。</p>

<p>你可以对此字符串执行一些操作，在每一步操作中，你可以从 <code>s</code> 中删除 <strong>任一个</strong> <code>"AB"</code> 或 <code>"CD"</code> 子字符串。</p>

<p>通过执行操作，删除所有&nbsp;<code>"AB"</code> 和 <code>"CD"</code> 子串，返回可获得的最终字符串的 <strong>最小</strong> 可能长度。</p>

<p><strong>注意</strong>，删除子串后，重新连接出的字符串可能会产生新的&nbsp;<code>"AB"</code> 或 <code>"CD"</code> 子串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "ABFCACDB"
<strong>输出：</strong>2
<strong>解释：</strong>你可以执行下述操作：
- 从 "<em><strong>AB</strong></em>FCACDB" 中删除子串 "AB"，得到 s = "FCACDB" 。
- 从 "FCA<em><strong>CD</strong></em>B" 中删除子串 "CD"，得到 s = "FCAB" 。
- 从 "FC<strong><em>AB</em></strong>" 中删除子串 "AB"，得到 s = "FC" 。
最终字符串的长度为 2 。
可以证明 2 是可获得的最小长度。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "ACBBD"
<strong>输出：</strong>5
<strong>解释：</strong>无法执行操作，字符串长度不变。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 仅由大写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：栈

> **思考**
>
> $\textit{AB}$、 $\textit{CD}$ 可删除且可能连锁。反复 `replace` 最坏平方。相邻可消时与括号匹配相同，栈顶与当前字符恰好组成这两对则弹出，否则入栈。
>
> 预先压入空哨兵省去空栈判断，剩余长度减一即答案。

我们遍历字符串 $s$，对于当前遍历到的字符 $c$，如果栈不为空且栈顶元素 $\textit{top}$ 与 $c$ 可以组成 $\textit{AB}$ 或 $\textit{CD}$，则弹出栈顶元素，否则将 $c$ 入栈。

最后栈中剩余的元素个数就是最终字符串的长度。

> 在实现上，我们可以在栈中预先放入一个空字符，这样就不需要在遍历字符串时判断栈是否为空了，最后返回栈的大小减一即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Stack

> **Thinking**
>
> $\textit{AB}$ and $\textit{CD}$ may be deleted and can cascade. Repeated `replace` is quadratic in the worst case. The rule matches parentheses: pop when the top and the current character form one of those pairs, otherwise push.
>
> A dummy empty top avoids an empty-stack test; the leftover length minus one is the answer.

We traverse the string $s$. For the current character $c$ we are traversing, if the stack is not empty and the top element of the stack $\textit{top}$ can form $\textit{AB}$ or $\textit{CD}$ with $c$, then we pop the top element of the stack, otherwise we push $c$ into the stack.

The number of remaining elements in the stack is the length of the final string.

> In implementation, we can pre-place an empty character in the stack, so there is no need to judge whether the stack is empty when traversing the string. Finally, we can return the size of the stack minus one.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化空字符栈 stk"]
    A --> B["依次遍历字符 c"]
    B --> C{"栈顶与 c 恰好组成 AB 或 CD?"}
    C -->|"是"| D["弹出栈顶元素 stk.pop()"]
    C -->|"否"| E["将 c 压入栈 stk.push(c)"]
    D --> Z(["遍历结束返回 stk.length"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2696 Minimum String Length After Removing Substrings.js](./2696%20Minimum%20String%20Length%20After%20Removing%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-string-length-after-removing-substrings/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minLength(s) {
    const stk = [];
    for (const c of s) {
        if ((stk.at(-1) === 'A' && c === 'B') || (stk.at(-1) === 'C' && c === 'D')) {
            stk.pop();
        } else {
            stk.push(c);
        }
    }
    return stk.length;
}
```

### Go

> 源码：[2696 Minimum String Length After Removing Substrings.go](./2696%20Minimum%20String%20Length%20After%20Removing%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/minimum-string-length-after-removing-substrings/description/

func minLength(s string) int {
	stk := []byte{' '}
	for _, c := range s {
		if (c == 'B' && stk[len(stk)-1] == 'A') || (c == 'D' && stk[len(stk)-1] == 'C') {
			stk = stk[:len(stk)-1]
		} else {
			stk = append(stk, byte(c))
		}
	}
	return len(stk) - 1
}
```

### Rust

> 源码：[2696 Minimum String Length After Removing Substrings.rs](./2696%20Minimum%20String%20Length%20After%20Removing%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-string-length-after-removing-substrings/description/

impl Solution {
    pub fn min_length(s: String) -> i32 {
        let mut ans: Vec<u8> = Vec::new();

        for c in s.bytes() {
            if let Some(last) = ans.last() {
                if *last == b'A' && c == b'B' {
                    ans.pop();
                } else if *last == b'C' && c == b'D' {
                    ans.pop();
                } else {
                    ans.push(c);
                }
            } else {
                ans.push(c);
            }
        }

        ans.len() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2696](https://leetcode.cn/problems/minimum-string-length-after-removing-substrings/description/) · [LeetCode #2696](https://leetcode.com/problems/minimum-string-length-after-removing-substrings/description/)。
