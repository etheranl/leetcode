# [926. 将字符串翻转到单调递增 (Flip String to Monotone Increasing)](https://leetcode.cn/problems/flip-string-to-monotone-increasing/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/flip-string-to-monotone-increasing/description/) · [LeetCode 英文题面](https://leetcode.com/problems/flip-string-to-monotone-increasing/description/) | 源码：[JavaScript](./926%20Flip%20String%20to%20Monotone%20Increasing.js) · [Go](./926%20Flip%20String%20to%20Monotone%20Increasing.go) · [Rust](./926%20Flip%20String%20to%20Monotone%20Increasing.rs)

## 题目描述

<p>如果一个二进制字符串，是以一些 <code>0</code>（可能没有 <code>0</code>）后面跟着一些 <code>1</code>（也可能没有 <code>1</code>）的形式组成的，那么该字符串是 <strong>单调递增 </strong>的。</p>

<p>给你一个二进制字符串 <code>s</code>，你可以将任何 <code>0</code> 翻转为 <code>1</code> 或者将 <code>1</code> 翻转为 <code>0</code> 。</p>

<p>返回使 <code>s</code> 单调递增的最小翻转次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "00110"
<strong>输出：</strong>1
<strong>解释：</strong>翻转最后一位得到 00111.
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "010110"
<strong>输出：</strong>2
<strong>解释：</strong>翻转得到 011111，或者是 000111。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "00011000"
<strong>输出：</strong>2
<strong>解释：</strong>翻转得到 00000000。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 为 <code>'0'</code> 或 <code>'1'</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 枚举

> **思考**
>
> 单调递增即某分割点左侧全为 $0$、右侧全为 $1$。 $n\le 10^5$，对每个分割点重扫代价过高。记全串 $0$ 的个数为 $\textit{tot}$，枚举分割点时用前缀 $0$ 的个数 $\textit{cur}$ 即可算出左侧翻 $1$、右侧翻 $0$ 的次数 $i-\textit{cur}+\textit{tot}-\textit{cur}$，取最小者。

我们可以先统计字符串 $s$ 中 $0$ 的个数，记为 $\textit{tot}$。定义一个答案变量 $\textit{ans}$，初始时 $\textit{ans} = \textit{tot}$，表示将所有 $0$ 变成 $1$ 的翻转次数。

然后，我们可以枚举每个位置 $i$，将位置 $i$ 及其左边的所有 $1$ 变成 $0$，将位置 $i$ 右边的所有 $0$ 变成 $1$，计算这种情况下的翻转次数，即 $i + 1 - \textit{cur} + \textit{tot} - \textit{cur}$，其中 $\textit{cur}$ 表示位置 $i$ 及其左边的 $0$ 的个数，更新答案 $\textit{ans} = \min(\textit{ans}, i + 1 - \textit{cur} + \textit{tot} - \textit{cur})$。

最后返回答案 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Enumeration

> **Thinking**
>
> A monotone string is zeros then ones, so some cut has all $0$s on the left and all $1$s on the right. $n\le 10^5$, so rescaning at every cut is too slow. Let $\textit{tot}$ be the number of zeros. At cut $i$, the prefix zero count $\textit{cur}$ yields the flips $i-\textit{cur}+\textit{tot}-\textit{cur}$; take the minimum.

First, we count the number of '0's in string $s$, denoted as $\textit{tot}$. We define a variable $\textit{ans}$ for the answer, initially set $\textit{ans} = \textit{tot}$, which represents the number of flips to change all '0's to '1's.

Then, we can enumerate each position $i$, change all '1's to the left of position $i$ (including $i$) to '0', and change all '0's to the right of position $i$ to '1'. We calculate the number of flips in this case, which is $i + 1 - \textit{cur} + \textit{tot} - \textit{cur}$, where $\textit{cur}$ represents the number of '0's to the left of position $i$ (including $i$). We update the answer $\textit{ans} = \min(\textit{ans}, i + 1 - \textit{cur} + \textit{tot} - \textit{cur})$.

Finally, return the answer $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 01 串 s"]) --> A["统计全串 0 的总数 tot, 设 ans = tot"]
    A --> B["遍历分割点 i, 维护前缀 0 的个数 cur"]
    B --> C["左侧翻 1 次数 i-cur, 右侧翻 0 次数 tot-cur"]
    C --> D["更新 ans = min(ans, i - cur + tot - cur)"]
    D --> Z(["遍历结束返回最小翻转次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[926 Flip String to Monotone Increasing.js](./926%20Flip%20String%20to%20Monotone%20Increasing.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/flip-string-to-monotone-increasing/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var minFlipsMonoIncr = function (s) {
    let tot = 0;
    for (const c of s) {
        tot += c === '0' ? 1 : 0;
    }
    let [ans, cur] = [tot, 0];
    for (let i = 1; i <= s.length; ++i) {
        cur += s[i - 1] === '0' ? 1 : 0;
        ans = Math.min(ans, i - cur + tot - cur);
    }
    return ans;
};
```

### Go

> 源码：[926 Flip String to Monotone Increasing.go](./926%20Flip%20String%20to%20Monotone%20Increasing.go)

```go
// @desc see:https://leetcode.com/problems/flip-string-to-monotone-increasing/description/

func minFlipsMonoIncr(s string) int {
	tot := strings.Count(s, "0")
	ans, cur := tot, 0
	for i, c := range s {
		if c == '0' {
			cur++
		}
		ans = min(ans, i+1-cur+tot-cur)
	}
	return ans
}
```

### Rust

> 源码：[926 Flip String to Monotone Increasing.rs](./926%20Flip%20String%20to%20Monotone%20Increasing.rs)

```rust
// @desc see:https://leetcode.com/problems/flip-string-to-monotone-increasing/description/

impl Solution {
    pub fn min_flips_mono_incr(s: String) -> i32 {
        let mut min_flips_ends_with_1 = 0;
        let mut min_flips_ends_with_0 = 0;

        for c in s.bytes() {
            if c == b'0' {
                min_flips_ends_with_1 = min_flips_ends_with_0.min(min_flips_ends_with_1) + 1;
            } else {
                min_flips_ends_with_1 = min_flips_ends_with_0.min(min_flips_ends_with_1);
                min_flips_ends_with_0 += 1;
            }
        }

        min_flips_ends_with_0.min(min_flips_ends_with_1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #926](https://leetcode.cn/problems/flip-string-to-monotone-increasing/description/) · [LeetCode #926](https://leetcode.com/problems/flip-string-to-monotone-increasing/description/)。
