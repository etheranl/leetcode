# [1081. 不同字符的最小子序列 (Smallest Subsequence of Distinct Characters)](https://leetcode.cn/problems/smallest-subsequence-of-distinct-characters/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`字符串`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-subsequence-of-distinct-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-subsequence-of-distinct-characters/description/) | 源码：[JavaScript](./1081%20Smallest%20Subsequence%20of%20Distinct%20Characters.js) · [Go](./1081%20Smallest%20Subsequence%20of%20Distinct%20Characters.go) · [Rust](./1081%20Smallest%20Subsequence%20of%20Distinct%20Characters.rs)

## 题目描述

<p>返回 <code>s</code> 字典序最小的<span data-keyword="subsequence-array">子序列</span>，该子序列包含 <code>s</code> 的所有不同字符，且只包含一次。</p>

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
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s</code> 由小写英文字母组成</li>
</ul>

<p>&nbsp;</p>

<p><strong>注意：</strong>该题与 316 <a href="https://leetcode.cn/problems/remove-duplicate-letters/">https://leetcode.cn/problems/remove-duplicate-letters/</a> 相同</p>

## 解题思路（中文）

### 方法一：栈

> **思考**
>
> 要在保持相对顺序的前提下让每种字符各出现一次且字典序最小。 $n\le 1000$，可用单调栈：后面还会再出现的较大栈顶可以弹出。
>
> 记下每个字符最后出现下标。从左扫描，已在栈中则跳过；否则弹出栈顶中「比当前大且后面还有」的字符，再压入当前字符。
>
> 用集合记录栈内字符，避免重复入栈。栈中顺序即为答案。

我们用一个数组 $\textit{last}$ 记录字符串 $s$ 每个字符最后一次出现的位置，用栈来保存结果字符串，用一个数组 $\textit{vis}$ 或者一个整型变量 $\textit{mask}$ 记录当前字符是否在栈中。

遍历字符串 $s$，对于每个字符 $c$，如果 $c$ 不在栈中，我们就需要判断栈顶元素是否大于 $c$，如果大于 $c$，且栈顶元素在后面还会出现，我们就将栈顶元素弹出，将 $c$ 压入栈中。

最后将栈中元素拼接成字符串作为结果返回。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need each distinct letter once, in the smallest subsequence that preserves order. $n\le 1000$ fits a monotonic stack: a larger top that still appears later can be popped.
>
> Record the last index of every letter. Skip a letter already on the stack; otherwise pop tops that are greater and still occur later, then push.
>
> A set tracks membership. The stack order is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["记录每个字符最后出现下标 last[c]"]
    A --> B["从左到右遍历字符 c（下标 i）"]
    B --> C{"c 已在栈内掩码 mask 中?"}
    C -->|"是"| B
    C -->|"否"| D{"栈顶大于 c 且 last[栈顶] 大于 i?"}
    D -->|"是"| E["弹出栈顶并清除对应 mask 位"]
    E --> D
    D -->|"否"| F["c 入栈并置位 mask，继续遍历"]
    F --> B
    B -->|"遍历结束"| Z(["拼接栈内字符返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1081 Smallest Subsequence of Distinct Characters.js](./1081%20Smallest%20Subsequence%20of%20Distinct%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-subsequence-of-distinct-characters/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function smallestSubsequence(s) {
    const f = (c)=>c.charCodeAt(0) - 'a'.charCodeAt(0);
    const last = new Array(26).fill(0);
    for (const [i, c] of [
        ...s
    ].entries()){
        last[f(c)] = i;
    }
    const stk = [];
    let mask = 0;
    for (const [i, c] of [
        ...s
    ].entries()){
        const x = f(c);
        if (mask >> x & 1) {
            continue;
        }
        while(stk.length && stk[stk.length - 1] > c && last[f(stk[stk.length - 1])] > i){
            mask ^= 1 << f(stk.pop());
        }
        stk.push(c);
        mask |= 1 << x;
    }
    return stk.join('');
}
```

### Go

> 源码：[1081 Smallest Subsequence of Distinct Characters.go](./1081%20Smallest%20Subsequence%20of%20Distinct%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/smallest-subsequence-of-distinct-characters/description/

func smallestSubsequence(s string) string {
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

> 源码：[1081 Smallest Subsequence of Distinct Characters.rs](./1081%20Smallest%20Subsequence%20of%20Distinct%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-subsequence-of-distinct-characters/description/

impl Solution {
    pub fn smallest_subsequence(s: String) -> String {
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
- 题目来源：[力扣中文 #1081](https://leetcode.cn/problems/smallest-subsequence-of-distinct-characters/description/) · [LeetCode #1081](https://leetcode.com/problems/smallest-subsequence-of-distinct-characters/description/)。
