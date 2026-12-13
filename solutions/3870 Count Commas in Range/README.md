# [3870. 统计范围内的逗号 (Count Commas in Range)](https://leetcode.cn/problems/count-commas-in-range/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/count-commas-in-range/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-commas-in-range/description/) | 源码：[JavaScript](./3870%20Count%20Commas%20in%20Range.js) · [Go](./3870%20Count%20Commas%20in%20Range.go) · [Rust](./3870%20Count%20Commas%20in%20Range.rs)

## 题目描述

<p>给你一个整数 <code>n</code>。</p>

<p>返回将所有从 <code>[1, n]</code>（包含两端）范围内的整数以&nbsp;<strong>标准&nbsp;</strong>数字格式书写时所用到的<strong>&nbsp;逗号总数</strong>。</p>

<p>在<strong>&nbsp;标准&nbsp;</strong>格式中：</p>

<ul>
	<li>从右边开始，每&nbsp;<strong>三位&nbsp;</strong>数字后插入一个逗号。</li>
	<li>位数&nbsp;<strong>少于四位&nbsp;</strong>的数字不包含逗号。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 1002</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>数字 <code>"1,000"</code>、<code>"1,001"</code> 和 <code>"1,002"</code> 每个都包含一个逗号，总计 3 个逗号。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 998</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>从 1 到 998 的所有数字位数都少于四位，因此没有使用逗号。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 统计 $[1,n]$ 按千分位书写所用逗号数。 $n \le 10^5$，最多到六位数，每数至多一个逗号。
>
> $1$ 到 $999$ 无逗号； $1000$ 到 $n$ 各恰一个。
>
> 因此答案为 $\max(0,n-999)$。
>
> 常数时间，无需枚举。

从 1 到 999 的数字都不包含逗号，因此当 $n$ 小于等于 999 时，答案为 0。

由于 $n$ 的范围是 $[1, 10^5]$，当 $n$ 大于等于 1000 时，每个数字都包含一个逗号，此时答案为 $n - 999$。

因此，答案为 $\max(0, n - 999)$。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Brain Teaser

> **Thinking**
>
> Count thousands-separator commas used when writing $[1,n]$. $n \le 10^5$, so numbers have at most six digits and at most one comma each.
>
> $1$ through $999$ have none; each integer from $1000$ to $n$ has exactly one.
>
> The answer is $\max(0,n-999)$.
>
> Constant time, no enumeration.

Numbers from 1 to 999 contain no commas, so when $n$ is less than or equal to 999, the answer is 0.

Since the range of $n$ is $[1, 10^5]$, when $n$ is greater than or equal to 1000, each number contains exactly one comma, so the answer is $n - 999$.

Therefore, the answer is $\max(0, n - 999)$.

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n (n ≤ 10^5)"]) --> A["1 到 999 均不含千分位逗号"]
    A --> B["1000 到 n 每个整数恰含 1 个逗号"]
    B --> C["取 max(0, n - 999)"]
    C --> Z(["返回逗号总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3870 Count Commas in Range.js](./3870%20Count%20Commas%20in%20Range.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-commas-in-range/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function countCommas(n) {
    return Math.max(0, n - 999);
}
```

### Go

> 源码：[3870 Count Commas in Range.go](./3870%20Count%20Commas%20in%20Range.go)

```go
// @desc see:https://leetcode.com/problems/count-commas-in-range/description/

func countCommas(n int) int {
	return max(0, n-999)
}
```

### Rust

> 源码：[3870 Count Commas in Range.rs](./3870%20Count%20Commas%20in%20Range.rs)

```rust
// @desc see:https://leetcode.com/problems/count-commas-in-range/description/

impl Solution {
    pub fn count_commas(n: i32) -> i32 {
        if n.cast_unsigned() < 1000 { 0 } else { n - 999 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3870](https://leetcode.cn/problems/count-commas-in-range/description/) · [LeetCode #3870](https://leetcode.com/problems/count-commas-in-range/description/)。
