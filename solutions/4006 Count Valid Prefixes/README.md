# [4006. 统计有效前缀数目 (Count Valid Prefixes)](https://leetcode.cn/problems/count-valid-prefixes/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/count-valid-prefixes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-valid-prefixes/description/) | 源码：[JavaScript](./4006%20Count%20Valid%20Prefixes.js) · [Go](./4006%20Count%20Valid%20Prefixes.go) · [Rust](./4006%20Count%20Valid%20Prefixes.rs)

## 题目描述

<p>给你一个 <strong>二进制</strong> 字符串 <code>s</code>。</p>

<p>如果 <code>s</code> 的某个 <strong>前缀</strong> 的字符可以重新排列成一个 <strong>交替</strong> 字符串，那么该前缀被认为是 <strong>有效</strong> 的。</p>

<p>返回 <code>s</code> 中有效前缀的数量。</p>

<p><strong>二进制</strong> 字符串是仅由 <code>'0'</code> 和 <code>'1'</code> 组成的字符串。</p>

<p>字符串的 <strong>前缀</strong> 是指从字符串的开头开始并延伸到其内任意点的 <strong>子字符串</strong>。</p>

<p><strong>子字符串</strong> 是字符串中连续且 <b>非空</b> 的字符序列。</p>

<p>如果一个字符串中没有两个相邻字符相等，那么它被认为是 <strong>交替</strong> 的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "00101"</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>有效的前缀是：</p>

<ul>
	<li><code>"0"</code>：它已经是一个交替字符串。</li>
	<li><code>"001"</code>：可以被重新排列成 <code>"010"</code>，这是一个交替字符串。</li>
	<li><code>"00101"</code>：可以被重新排列成 <code>"01010"</code>，这是一个交替字符串。</li>
</ul>

<p>因此，答案是 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "101"</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><code>s = "101"</code> 的所有前缀都已经是交替字符串。因此，答案是 3。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 仅由 <code>'0'</code> 和 <code>'1'</code> 组成。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 前缀合法当且仅当其中 `'0'` 与 `'1'` 的个数之差的绝对值不超过 $1$。若对每个前缀单独再数一遍两种字符，总时间是平方级的。
>
> 差可以用一个变量 $t$ 从左到右维护：遇 `'1'` 加一，遇 `'0'` 减一。扫到每个位置时检验 $|t|\le 1$ 即可。
>
> 整段统计只需线性扫描，不必保存每个前缀的计数数组。

一个字符串能够重新排列成交替字符串，当且仅当其中 `'0'` 和 `'1'` 的数量之差不超过 $1$。

因此，我们遍历字符串 $s$，用一个变量 $t$ 维护当前前缀中 `'1'` 的个数减去 `'0'` 的个数（遇到 `'1'` 时加一，遇到 `'0'` 时减一）。如果 $|t| \leq 1$，说明当前前缀是有效的，答案加一。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> A prefix is valid if and only if the absolute difference between the counts of `'0'` and `'1'` is at most $1$. Recounting both characters on every prefix would be quadratic.
>
> A single variable $t$ tracks the difference from left to right: increment on `'1'`, decrement on `'0'`. At each index we test $|t|\le 1$.
>
> The whole count is therefore a linear scan; we need not store a count array for every prefix.

A string can be rearranged into an alternating string if and only if the counts of `'0'` and `'1'` in it differ by at most $1$.

Therefore, we traverse the string $s$ and maintain a variable $t$ equal to the number of `'1'`s minus the number of `'0'`s in the current prefix (increment by one on `'1'`, decrement by one on `'0'`). If $|t| \leq 1$, the current prefix is valid, and we add one to the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制字符串 s"]) --> A["初始化前缀差 t=0 与计数 ans=0"]
    A --> B{"遍历下一字符 c?"}
    B -->|"结束"| Z(["返回有效前缀总数 ans"])
    B -->|"存在"| C["遇 '1' 则 t 加 1, 遇 '0' 则 t 减 1"]
    C --> D{"绝对值 |t| ≤ 1?"}
    D -->|"是"| E["ans 加 1"]
    D -->|"否"| B
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4006 Count Valid Prefixes.js](./4006%20Count%20Valid%20Prefixes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-valid-prefixes/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function countValidPrefixes(s) {
    let ans = 0;
    let t = 0;
    for (const c of s){
        t += c === '1' ? 1 : -1;
        if (Math.abs(t) <= 1) {
            ans++;
        }
    }
    return ans;
}
```

### Go

> 源码：[4006 Count Valid Prefixes.go](./4006%20Count%20Valid%20Prefixes.go)

```go
// @desc see:https://leetcode.com/problems/count-valid-prefixes/description/

func countValidPrefixes(s string) int {
	ans, t := 0, 0
	for _, c := range s {
		if c == '1' {
			t++
		} else {
			t--
		}
		if t >= -1 && t <= 1 {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[4006 Count Valid Prefixes.rs](./4006%20Count%20Valid%20Prefixes.rs)

```rust
// @desc see:https://leetcode.com/problems/count-valid-prefixes/description/

impl Solution {
    pub fn count_valid_prefixes(s: String) -> i32 {
        let mut zero_count = 0_u32;
        let mut one_count = 0_u32;
        let mut result = 0;

        for c in s.bytes() {
            if c == b'0' {
                zero_count += 1;
            } else {
                one_count += 1;
            }

            result += i32::from(zero_count.abs_diff(one_count) < 2);
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4006](https://leetcode.cn/problems/count-valid-prefixes/description/) · [LeetCode #4006](https://leetcode.com/problems/count-valid-prefixes/description/)。
