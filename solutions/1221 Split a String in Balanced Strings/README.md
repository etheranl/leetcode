# [1221. 分割平衡字符串 (Split a String in Balanced Strings)](https://leetcode.cn/problems/split-a-string-in-balanced-strings/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/split-a-string-in-balanced-strings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/split-a-string-in-balanced-strings/description/) | 源码：[JavaScript](./1221%20Split%20a%20String%20in%20Balanced%20Strings.js) · [Go](./1221%20Split%20a%20String%20in%20Balanced%20Strings.go) · [Rust](./1221%20Split%20a%20String%20in%20Balanced%20Strings.rs)

## 题目描述

<p><strong>平衡字符串</strong> 中，<code>'L'</code> 和 <code>'R'</code> 字符的数量是相同的。</p>

<p>给你一个平衡字符串&nbsp;<code>s</code>，请你将它分割成尽可能多的子字符串，并满足：</p>

<ul>
	<li>每个子字符串都是平衡字符串。</li>
</ul>

<p>返回可以通过分割得到的平衡字符串的 <strong>最大数量</strong> <strong>。</strong></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "RLRRLLRLRL"
<strong>输出：</strong>4
<strong>解释：</strong>s 可以分割为 "RL"、"RRLL"、"RL"、"RL" ，每个子字符串中都包含相同数量的 'L' 和 'R' 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "RLRRRLLRLL"
<strong>输出：</strong>2
<strong>解释：</strong>s 可以分割为 "RL"、"RRRLLRLL"，每个子字符串中都包含相同数量的 'L' 和 'R' 。
注意，s 无法分割为 "RL"、"RR"、"RL"、"LR"、"LL" 因为第 2 个和第 5 个子字符串不是平衡字符串。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "LLLLRRRR"
<strong>输出：</strong>1
<strong>解释：</strong>s 只能保持原样 "LLLLRRRR" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s[i] = 'L' 或 'R'</code></li>
	<li><code>s</code> 是一个 <strong>平衡</strong> 字符串</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 题目保证整串平衡，并求最多切成多少个平衡子串。尽可能早地切开不会妨碍后面再切：每多切一刀答案加一，且剩余后缀仍是平衡串。
>
> 用计数器记录 $L$ 与 $R$ 的差额，归零即得到一段平衡前缀，计入答案并继续。贪心切分与计数器同步，一遍线性完成。

我们用变量 $l$ 维护当前字符串的平衡度，即 $l$ 的值为当前字符串中 $L$ 的数量减去 $R$ 的数量。当 $l$ 的值为 0 时，我们就找到了一个平衡字符串。

遍历字符串 $s$，当遍历到第 $i$ 个字符时，如果 $s[i] = L$，则 $l$ 的值加 1，否则 $l$ 的值减 1。当 $l$ 的值为 0 时，我们将答案加 1。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> The whole string is balanced; we want as many balanced pieces as possible. Cutting as soon as a prefix balances never blocks later cuts: each cut adds one to the answer and leaves a balanced suffix.
>
> A counter tracks the $L$/$R$ difference and hits zero on each balanced prefix. We increment the answer and continue. The greedy cuts stay in lockstep with the counter in one linear pass.

We use a variable $l$ to maintain the current balance of the string, i.e., the value of $l$ is the number of 'L's minus the number of 'R's in the current string. When the value of $l$ is 0, we have found a balanced string.

We traverse the string $s$. When we traverse to the $i$-th character, if $s[i] = L$, then the value of $l$ is increased by 1, otherwise, the value of $l$ is decreased by 1. When the value of $l$ is 0, we increase the answer by 1.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入平衡字符串 s"]) --> A["初始化平衡度 l = 0 与分段数 ans = 0"]
    A --> B["读取当前字符：遇 L 则 l++，遇 R 则 l--"]
    B --> C{"平衡度 l 归零?"}
    C -->|"是"| D["贪心切分一段使 ans++"]
    C -->|"否"| E{"仍有剩余字符?"}
    D --> E
    E -->|"是"| B
    E -->|"否"| Z(["返回最大平衡子串数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1221 Split a String in Balanced Strings.js](./1221%20Split%20a%20String%20in%20Balanced%20Strings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/split-a-string-in-balanced-strings/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var balancedStringSplit = function (s) {
    let ans = 0;
    let l = 0;
    for (let c of s) {
        if (c == 'L') {
            ++l;
        } else {
            --l;
        }
        if (l == 0) {
            ++ans;
        }
    }
    return ans;
};
```

### Go

> 源码：[1221 Split a String in Balanced Strings.go](./1221%20Split%20a%20String%20in%20Balanced%20Strings.go)

```go
// @desc see:https://leetcode.com/problems/split-a-string-in-balanced-strings/description/

func balancedStringSplit(s string) int {
	ans, l := 0, 0
	for _, c := range s {
		if c == 'L' {
			l++
		} else {
			l--
		}
		if l == 0 {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[1221 Split a String in Balanced Strings.rs](./1221%20Split%20a%20String%20in%20Balanced%20Strings.rs)

```rust
// @desc see:https://leetcode.com/problems/split-a-string-in-balanced-strings/description/

impl Solution {
    pub fn balanced_string_split(s: String) -> i32 {
        let mut result = 0;
        let mut sum = 0;

        for c in s.bytes() {
            if c == b'L' {
                sum -= 1;
            } else {
                sum += 1;
            }

            if sum == 0 {
                result += 1;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1221](https://leetcode.cn/problems/split-a-string-in-balanced-strings/description/) · [LeetCode #1221](https://leetcode.com/problems/split-a-string-in-balanced-strings/description/)。
