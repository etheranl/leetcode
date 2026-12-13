# [316. 去除重复字母 (Remove Duplicate Letters)](https://leetcode.cn/problems/remove-duplicate-letters/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`字符串`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-duplicate-letters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-duplicate-letters/description/) | 源码：[JavaScript](./316%20Remove%20Duplicate%20Letters.js) · [Go](./316%20Remove%20Duplicate%20Letters.go) · [Rust](./316%20Remove%20Duplicate%20Letters.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> ，请你去除字符串中重复的字母，使得每个字母只出现一次。必须保留未删除字母的相对顺序。需保证 <strong>返回结果的<span data-keyword="lexicographically-smaller-string-alien">字典序</span>最小</strong>（要求不能打乱其他字符的相对位置）。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong><code>s = "bcabc"</code>
<strong>输出<code>：</code></strong><code>"abc"</code>
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong><code>s = "cbacdcbc"</code>
<strong>输出：</strong><code>"acdb"</code></pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>
	<li><code>s</code> 由小写英文字母组成</li>
</ul>

<p>&nbsp;</p>

<p><strong>注意：</strong>该题与 1081 <a href="https://leetcode.cn/problems/smallest-subsequence-of-distinct-characters">https://leetcode.cn/problems/smallest-subsequence-of-distinct-characters</a> 相同</p>

## 解题思路（中文）

### 方法一：栈

> **思考**
>
> 求最小字典序的去重子序列，且须用尽每种出现过的字符各一次。若在全部子序列中选最小者，状态过多。
>
> 记录每字符最后出现位置。从左扫描，已在栈中则跳过；否则在栈顶更大且后面还会出现时弹出，再压入当前字符。单调栈保证局部最小，最后出现位置保证弹出仍可补回。

我们用一个数组 `last` 记录每个字符最后一次出现的位置，用栈来保存结果字符串，用一个数组 `vis` 或者一个整型变量 `mask` 记录当前字符是否在栈中。

遍历字符串 $s$，对于每个字符 $c$，如果 $c$ 不在栈中，我们就需要判断栈顶元素是否大于 $c$，如果大于 $c$，且栈顶元素在后面还会出现，我们就将栈顶元素弹出，将 $c$ 压入栈中。

最后将栈中元素拼接成字符串作为结果返回。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Stack

> **Thinking**
>
> We want the lexicographically smallest subsequence that uses each present letter once. Searching all subsequences is too large.
>
> Record each letter's last index. Scan left to right: skip a letter already on the stack; otherwise pop a larger top while it still occurs later, then push. The monotone stack keeps the prefix small; last indices guarantee a popped letter can return.

We use an array `last` to record the last occurrence of each character, a stack to save the result string, and an array `vis` or an integer variable `mask` to record whether the current character is in the stack.

Traverse the string $s$, for each character $c$, if $c$ is not in the stack, we need to check whether the top element of the stack is greater than $c$. If it is greater than $c$ and the top element of the stack will appear later, we pop the top element of the stack and push $c$ into the stack.

Finally, concatenate the elements in the stack into a string and return it as the result.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["预统计每个字符最后出现位置 last"]
    A --> B["遍历字符 ch: 若 ch 已在栈中则跳过"]
    B --> C{"栈非空 且 栈顶大于 ch 且 栈顶后续还会出现?"}
    C -->|"是"| D["弹出栈顶并移除在栈标记"]
    D --> C
    C -->|"否"| E["压入 ch 并标记在栈"]
    E --> B
    B -->|"结束"| Z(["拼接栈中字符返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[316 Remove Duplicate Letters.js](./316%20Remove%20Duplicate%20Letters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-duplicate-letters/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var removeDuplicateLetters = function (s) {
  const last = {}, inStack = new Set(), stack = [];
  for (let i = 0; i < s.length; i++) last[s[i]] = i;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inStack.has(ch)) continue;
    while (stack.length && stack[stack.length - 1] > ch && last[stack[stack.length - 1]] > i) inStack.delete(stack.pop());
    stack.push(ch);
    inStack.add(ch);
  }
  return stack.join('');
};
```

### Go

> 源码：[316 Remove Duplicate Letters.go](./316%20Remove%20Duplicate%20Letters.go)

```go
// @desc see:https://leetcode.com/problems/remove-duplicate-letters/description/

func removeDuplicateLetters(s string) string {
	last := make([]int, 26)
	for i, c := range s {
		last[c-'a'] = i
	}
	stk := []rune{}
	vis := make([]bool, 128)
	for i, c := range s {
		if vis[c] {
			continue
		}
		for len(stk) > 0 && stk[len(stk)-1] > c && last[stk[len(stk)-1]-'a'] > i {
			vis[stk[len(stk)-1]] = false
			stk = stk[:len(stk)-1]
		}
		stk = append(stk, c)
		vis[c] = true
	}
	return string(stk)
}
```

### Rust

> 源码：[316 Remove Duplicate Letters.rs](./316%20Remove%20Duplicate%20Letters.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-duplicate-letters/description/

impl Solution {
    pub fn remove_duplicate_letters(s: String) -> String {
        let s = s.into_bytes();
        let mut used = 0_u32;
        let mut unused = [0; 26];
        let mut result_length = 0;

        for &c in &s {
            let count = &mut unused[usize::from(c - b'a')];

            if *count == 0 {
                result_length += 1;
            }

            *count += 1;
        }

        let mut result = Vec::with_capacity(result_length);

        for c in s {
            if used & (1 << (c - b'a')) == 0 {
                while let Some(&last) = result.last() {
                    if c < last && unused[usize::from(last - b'a')] != 0 {
                        result.pop();
                        used ^= 1 << (last - b'a');
                    } else {
                        break;
                    }
                }

                result.push(c);
                used |= 1 << (c - b'a');
            }

            unused[usize::from(c - b'a')] -= 1;
        }

        String::from_utf8(result).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #316](https://leetcode.cn/problems/remove-duplicate-letters/description/) · [LeetCode #316](https://leetcode.com/problems/remove-duplicate-letters/description/)。
