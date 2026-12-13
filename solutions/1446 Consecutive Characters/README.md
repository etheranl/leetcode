# [1446. 连续字符 (Consecutive Characters)](https://leetcode.cn/problems/consecutive-characters/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/consecutive-characters/description/) · [LeetCode 英文题面](https://leetcode.com/problems/consecutive-characters/description/) | 源码：[JavaScript](./1446%20Consecutive%20Characters.js) · [Go](./1446%20Consecutive%20Characters.go) · [Rust](./1446%20Consecutive%20Characters.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;，字符串的<strong>「能量」</strong>定义为：只包含一种字符的最长非空子字符串的长度。</p>

<p>请你返回字符串 <code>s</code> 的 <strong>能量</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "leetcode"
<strong>输出：</strong>2
<strong>解释：</strong>子字符串 "ee" 长度为 2 ，只包含字符 'e' 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abbcccddddeeeeedcba"
<strong>输出：</strong>5
<strong>解释：</strong>子字符串 "eeeee" 长度为 5 ，只包含字符 'e' 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 500</code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：遍历计数

> **思考**
>
> $n\le 500$，一遍扫描统计当前相同字符的连续长度 $t$，遇不同字符则重置，维护最大值。

我们定义一个变量 $t$，表示当前连续字符的长度，初始时 $t=1$。

接下来，我们从字符串 $s$ 的第二个字符开始遍历，如果当前字符与上一个字符相同，那么 $t = t + 1$，然后更新答案 $\textit{ans} = \max(\textit{ans}, t)$；否则 $t = 1$。

最后返回答案 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Traversal and Counting

> **Thinking**
>
> $n\le 500$. Scan once, grow $t$ while adjacent characters match, reset on a change, and keep the maximum.

We define a variable $t$ to represent the length of the current consecutive characters, initially $t=1$.

Next, we traverse the string $s$ starting from the second character. If the current character is the same as the previous character, then $t = t + 1$, and update the answer $\textit{ans} = \max(\textit{ans}, t)$; otherwise, set $t = 1$.

Finally, return the answer $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化最大连续长度 ans = 1，当前长度 t = 1"]
    A --> B["从下标 i = 1 遍历至串尾"]
    B --> C{"s[i] 等于 s[i - 1]?"}
    C -->|"是"| D["t 加 1，并更新 ans = max(ans, t)"]
    C -->|"否"| E["当前连续段中断，重置 t = 1"]
    D --> F{"是否遍历完字符串?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回能量值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1446 Consecutive Characters.js](./1446%20Consecutive%20Characters.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/consecutive-characters/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function maxPower(s) {
    let ans = 1;
    let t = 1;
    for(let i = 1; i < s.length; ++i){
        if (s[i] === s[i - 1]) {
            ans = Math.max(ans, ++t);
        } else {
            t = 1;
        }
    }
    return ans;
}
```

### Go

> 源码：[1446 Consecutive Characters.go](./1446%20Consecutive%20Characters.go)

```go
// @desc see:https://leetcode.com/problems/consecutive-characters/description/

func maxPower(s string) int {
	ans, t := 1, 1
	for i := 1; i < len(s); i++ {
		if s[i] == s[i-1] {
			t++
			ans = max(ans, t)
		} else {
			t = 1
		}
	}
	return ans
}
```

### Rust

> 源码：[1446 Consecutive Characters.rs](./1446%20Consecutive%20Characters.rs)

```rust
// @desc see:https://leetcode.com/problems/consecutive-characters/description/

impl Solution {
    pub fn max_power(s: String) -> i32 {
        let mut result = 0;
        let mut length = 0;
        let mut prev = 0;

        for c in s.into_bytes() {
            if c == prev {
                length += 1;
            } else {
                length = 1;
                prev = c;
            }

            result = result.max(length);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1446](https://leetcode.cn/problems/consecutive-characters/description/) · [LeetCode #1446](https://leetcode.com/problems/consecutive-characters/description/)。
