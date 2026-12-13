# [4043. 恰好有 K 对相等相邻字符的循环移位数量 (Count Rotations With Exactly K Equal Adjacent Pairs)](https://leetcode.cn/problems/count-rotations-with-exactly-k-equal-adjacent-pairs/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`枚举`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/count-rotations-with-exactly-k-equal-adjacent-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-rotations-with-exactly-k-equal-adjacent-pairs/description/) | 源码：[JavaScript](./4043%20Count%20Rotations%20With%20Exactly%20K%20Equal%20Adjacent%20Pairs.js) · [Go](./4043%20Count%20Rotations%20With%20Exactly%20K%20Equal%20Adjacent%20Pairs.go) · [Rust](./4043%20Count%20Rotations%20With%20Exactly%20K%20Equal%20Adjacent%20Pairs.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的字符串 <code>s</code> 和一个整数 <code>k</code>。</p>

<p><code>s</code> 的一次&nbsp;<strong>循环移位&nbsp;</strong>可以通过以下方式得到：选择 <code>s</code> 的一个长度在 0 到 <code>n - 1</code>（包含两端）之间的&nbsp;<strong>前缀</strong>&nbsp;，并将其移动到字符串末尾，同时保持所有字符的相对顺序不变。</p>

<p>对于 <code>s</code> 的<strong>&nbsp;每一种&nbsp;</strong>循环移位，定义其&nbsp;<strong>得分</strong>&nbsp;为满足以下条件的下标 <code>i</code> 的数量：<code>0 &lt;= i &lt; n - 1</code>，且位置 <code>i</code> 和 <code>i + 1</code> 处的字符相同。</p>

<p>返回得分等于 <code>k</code> 的循环移位数量。</p>

<p>字符串的<strong>&nbsp;前缀</strong>&nbsp;是指从字符串开头开始，并延伸到字符串中某个位置的子串。</p>

<p><strong>子串</strong>&nbsp;是字符串中一段连续的字符序列，可以为空。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aab", k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><code>s</code> 的所有循环移位为：</p>

<ul>
	<li><code>"aab"</code>：位置 0 和 1 处的字符相同，因此 <code>score = 1</code>。</li>
	<li><code>"aba"</code>：不存在两个相邻且相同的字符，因此 <code>score = 0</code>。</li>
	<li><code>"baa"</code>：位置 1 和 2 处的字符相同，因此 <code>score = 1</code>。</li>
</ul>

<p>共有 2 种 <code>s</code> 的循环移位，其 <code>score</code> 等于 <code>k</code>，因此答案为 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abca", k = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><code>s</code> 的所有循环移位为：</p>

<ul>
	<li><code>"abca"</code>：不存在两个相邻且相同的字符，因此 <code>score = 0</code>。</li>
	<li><code>"bcaa"</code>：位置 2 和 3 处的字符相同，因此 <code>score = 1</code>。</li>
	<li><code>"caab"</code>：位置 1 和 2 处的字符相同，因此 <code>score = 1</code>。</li>
	<li><code>"aabc"</code>：位置 0 和 1 处的字符相同，因此 <code>score = 1</code>。</li>
</ul>

<p>只有 1 种 <code>s</code> 的循环移位，其 <code>score</code> 等于 <code>k</code>，因此答案为 1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == s.length &lt;= 100</code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
	<li><code>0 &lt;= k &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 循环左移只改动串首与串尾两处相邻对，中间的相等关系保持不变。若对每个旋转重建字符串再计数，总时间是平方级的。
>
> 先计算原串得分，再每次 $O(1)$ 减去失去的首部相邻对、加上新增的尾部相邻对，统计得分等于 $k$ 的旋转次数。
>
> 下标对 $n$ 取模即可在原串上完成 $n$ 次旋转。

记字符串长度为 $n$。我们先计算原串 $s$ 的得分 $\textit{score}$，即满足 $s[i] = s[i + 1]$（ $0 \leq i < n - 1$）的下标数量。若 $\textit{score} = k$，则将答案加 $1$。

接下来从原串出发，依次循环左移一位，共进行 $n - 1$ 次。第 $t$ 次左移（ $t = 0, 1, \ldots, n - 2$）时，移到末尾的字符为 $s[t]$，得分仅有两处变化：

- 失去原先首部的相邻对，即 $s[t]$ 与 $s[t + 1]$；
- 新增尾部的相邻对，即 $s[t - 1]$ 与 $s[t]$。

其中下标对 $n$ 取模。因此可以 $O(1)$ 更新 $\textit{score}$，并统计得分等于 $k$ 的循环移位数量。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A cyclic left shift changes only the adjacent pairs at the two ends; equalities in the middle stay. Rebuilding the string for every rotation would be quadratic.
>
> Compute the score of the original string, then in $O(1)$ subtract the lost head pair and add the new tail pair, counting how often the score equals $k$.
>
> Indices modulo $n$ let all $n$ rotations run on the original string.

Let $n$ be the length of the string. First compute the score of the original string $s$, i.e. the number of indices $i$ such that $s[i] = s[i + 1]$ ($0 \leq i < n - 1$). If $\textit{score} = k$, increment the answer by $1$.

Then start from the original string and cyclically shift it left by one character, $n - 1$ times in total. On the $t$-th shift ($t = 0, 1, \ldots, n - 2$), the character moved to the end is $s[t]$, and the score changes in only two places:

- the adjacent pair at the front disappears, namely $s[t]$ and $s[t + 1]$;
- a new adjacent pair appears at the end, namely $s[t - 1]$ and $s[t]$.

All indices are taken modulo $n$. Thus $\textit{score}$ can be updated in $O(1)$ time, and we count the cyclic rotations whose score equals $k$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与目标值 k"]) --> A["遍历原串统计相等相邻对数 score, 若等 k 则 ans=1"]
    A --> B["循环模拟 n-1 次左移"]
    B --> C["加上新尾部相邻相等判定, 减去失去的首部判定"]
    C --> D{"更新后的 score 是否等于 k?"}
    D -->|"是"| E["答案计数 ans 加 1"]
    D -->|"否"| B
    E --> Z(["返回满足条件的旋转次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4043 Count Rotations With Exactly K Equal Adjacent Pairs.js](./4043%20Count%20Rotations%20With%20Exactly%20K%20Equal%20Adjacent%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-rotations-with-exactly-k-equal-adjacent-pairs/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
function countRotations(s, k) {
    const n = s.length;
    let score = 0;
    for(let i = 0; i < n - 1; i++){
        score += s[i] === s[i + 1] ? 1 : 0;
    }
    let ans = score === k ? 1 : 0;
    for(let i = n; i < n * 2 - 1; i++){
        score += s[i % n] === s[(i - 1) % n] ? 1 : 0;
        score -= s[i % n] === s[(i + 1) % n] ? 1 : 0;
        ans += score === k ? 1 : 0;
    }
    return ans;
}
```

### Go

> 源码：[4043 Count Rotations With Exactly K Equal Adjacent Pairs.go](./4043%20Count%20Rotations%20With%20Exactly%20K%20Equal%20Adjacent%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/count-rotations-with-exactly-k-equal-adjacent-pairs/description/

func countRotations(s string, k int) int {
	n := len(s)
	score := 0

	for i := 0; i < n-1; i++ {
		if s[i] == s[i+1] {
			score++
		}
	}

	ans := 0
	if score == k {
		ans++
	}

	for i := n; i < n*2-1; i++ {
		if s[i%n] == s[(i-1)%n] {
			score++
		}
		if s[i%n] == s[(i+1)%n] {
			score--
		}
		if score == k {
			ans++
		}
	}

	return ans
}
```

### Rust

> 源码：[4043 Count Rotations With Exactly K Equal Adjacent Pairs.rs](./4043%20Count%20Rotations%20With%20Exactly%20K%20Equal%20Adjacent%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/count-rotations-with-exactly-k-equal-adjacent-pairs/description/

impl Solution {
    pub fn count_rotations(s: String, k: i32) -> i32 {
        let mut iter = s.bytes();
        let first = iter.next().unwrap();
        let mut prev = first;
        let mut same = 0;

        for c in iter {
            same += i32::from(c == prev);
            prev = c;
        }

        same += i32::from(first == prev);

        let boundaries = s.len() as i32 - same;

        if k == same - 1 {
            same
        } else if k == same {
            boundaries
        } else {
            0
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4043](https://leetcode.cn/problems/count-rotations-with-exactly-k-equal-adjacent-pairs/description/) · [LeetCode #4043](https://leetcode.com/problems/count-rotations-with-exactly-k-equal-adjacent-pairs/description/)。
