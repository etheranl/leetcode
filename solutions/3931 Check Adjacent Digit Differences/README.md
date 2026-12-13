# [3931. 检查相邻数字差 (Check Adjacent Digit Differences)](https://leetcode.cn/problems/check-adjacent-digit-differences/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/check-adjacent-digit-differences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-adjacent-digit-differences/description/) | 源码：[JavaScript](./3931%20Check%20Adjacent%20Digit%20Differences.js) · [Go](./3931%20Check%20Adjacent%20Digit%20Differences.go) · [Rust](./3931%20Check%20Adjacent%20Digit%20Differences.rs)

## 题目描述

<p>给你一个由数字组成的字符串 <code>s</code>。</p>

<p>如果每一对<strong>&nbsp;相邻&nbsp;</strong>数字之间的&nbsp;<strong>绝对差</strong>&nbsp;都至多为 2，则返回 <code>true</code>；否则返回 <code>false</code>。</p>

<p><code>a</code> 和 <code>b</code> 之间的绝对差定义为 <code>abs(a - b)</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "132"</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>s[0]</code> 和 <code>s[1]</code> 处数字的绝对差为 <code>abs(1 - 3) = 2</code>。</li>
	<li><code>s[1]</code> 和 <code>s[2]</code> 处数字的绝对差为 <code>abs(3 - 2) = 1</code>。</li>
	<li>由于两个差值都至多为 2，因此答案为 <code>true</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "129"</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>s[0]</code> 和 <code>s[1]</code> 处数字的绝对差为 <code>abs(1 - 2) = 1</code>。</li>
	<li><code>s[1]</code> 和 <code>s[2]</code> 处数字的绝对差为 <code>abs(2 - 9) = 7</code>，大于 2。</li>
	<li>因此，答案为 <code>false</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 仅由数字组成。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 串长不超过 $100$，检查每一对相邻数字的绝对差是否至多 $2$ 即可。把字符映射为整数后对 $\textit{pairwise}$ 判断，全部满足则返回真。
>
> 无需额外数据结构，一次线性扫描。

我们可以模拟题目中描述的过程，遍历字符串中的每一对相邻数字，计算它们之间的绝对差，如果发现有一对数字的绝对差大于 2，则返回 $\textit{false}$；如果遍历完成后没有发现任何一对数字的绝对差大于 2，则返回 $\textit{true}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The string is at most length $100$; we only need every pair of adjacent digits to differ by at most $2$. Map characters to integers and test $\textit{pairwise}$ absolute differences.
>
> No extra structure is required beyond one linear scan.

We can simulate the process described in the problem: iterate through each pair of adjacent digits in the string and compute their absolute difference. If any pair has an absolute difference greater than 2, return $\textit{false}$. If no such pair is found after the traversal, return $\textit{true}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字字符串 s"]) --> A["下标 i 从 1 遍历至 s.length-1"]
    A --> B["计算相邻两位绝对差 diff"]
    B --> C{"diff 大于 2?"}
    C -->|"是"| D(["直接返回 false"])
    C -->|"否"| A
    A -->|"全部通过"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3931 Check Adjacent Digit Differences.js](./3931%20Check%20Adjacent%20Digit%20Differences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-adjacent-digit-differences/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
function isAdjacentDiffAtMostTwo(s) {
    for(let i = 1; i < s.length; i++){
        if (Math.abs(Number(s[i]) - Number(s[i - 1])) > 2) {
            return false;
        }
    }
    return true;
}
```

### Go

> 源码：[3931 Check Adjacent Digit Differences.go](./3931%20Check%20Adjacent%20Digit%20Differences.go)

```go
// @desc see:https://leetcode.com/problems/check-adjacent-digit-differences/description/

func isAdjacentDiffAtMostTwo(s string) bool {
	for i := 1; i < len(s); i++ {
		if abs(int(s[i-1])-int(s[i])) > 2 {
			return false
		}
	}
	return true
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3931 Check Adjacent Digit Differences.rs](./3931%20Check%20Adjacent%20Digit%20Differences.rs)

```rust
// @desc see:https://leetcode.com/problems/check-adjacent-digit-differences/description/

impl Solution {
    pub fn is_adjacent_diff_at_most_two(s: String) -> bool {
        s.as_bytes().windows(2).all(|window| window[0].abs_diff(window[1]) < 3)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3931](https://leetcode.cn/problems/check-adjacent-digit-differences/description/) · [LeetCode #3931](https://leetcode.com/problems/check-adjacent-digit-differences/description/)。
