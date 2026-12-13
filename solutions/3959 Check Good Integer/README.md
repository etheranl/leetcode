# [3959. 判定好整数 (Check Good Integer)](https://leetcode.cn/problems/check-good-integer/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/check-good-integer/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-good-integer/description/) | 源码：[JavaScript](./3959%20Check%20Good%20Integer.js) · [Go](./3959%20Check%20Good%20Integer.go) · [Rust](./3959%20Check%20Good%20Integer.rs)

## 题目描述

<p>给你一个正整数 <code>n</code>。</p>

<p>令 <code>digitSum</code> 表示 <code>n</code> 的各位数字之和，令 <code>squareSum</code> 表示 <code>n</code> 的各位数字平方之和。</p>

<p>如果一个整数满足 <code>squareSum - digitSum &gt;= 50</code>，则称它是&nbsp;<strong>好整数&nbsp;</strong>。</p>

<p>如果 <code>n</code> 是好整数，返回 <code>true</code>；否则，返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 1000</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>1000 的数字为 1、0、0 和 0。</li>
	<li><code>digitSum</code> 为 <code>1 + 0 + 0 + 0 = 1</code>。</li>
	<li><code>squareSum</code> 为 <code>1<sup>2</sup> + 0<sup>2</sup> + 0<sup>2</sup> + 0<sup>2</sup> = 1</code>。</li>
	<li><code>squareSum - digitSum</code> 为 <code>1 - 1 = 0</code>。由于 0 小于 50，因此输出 <code>false</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 19</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>19 的数字为 1 和 9。</li>
	<li><code>digitSum</code> 为 <code>1 + 9 = 10</code>。</li>
	<li><code>squareSum</code> 为 <code>1<sup>2</sup> + 9<sup>2</sup> = 1 + 81 = 82</code>。</li>
	<li><code>squareSum - digitSum</code> 为 <code>82 - 10 = 72</code>。由于 72 大于等于 50，因此输出 <code>true</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 「好整数」由各位数字 $d$ 贡献 $d(d-1)$，总和至少 $50$。逐位取模累加 $x(x-1)$，与 $50$ 比较即可。
>
> $n\le 10^9$，位数很少，一次循环。

我们用一个变量 $s$ 来记录 $n$ 的各位数字的平方和减去各位数字之和的结果，如果 $s$ 大于等于 50，则返回 $\textit{true}$，否则返回 $\textit{false}$。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。其中 $\log n$ 是数字 $n$ 的位数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> A good integer is one whose digits $d$ contribute $d(d-1)$ and the sum is at least $50$. Peel digits and add $x(x-1)$, then compare with $50$.
>
> $n\le 10^9$ has few digits, so one loop suffices.

We use a variable $s$ to record the result of the square sum minus the digit sum of $n$. If $s$ is greater than or equal to 50, we return $\textit{true}$; otherwise, we return $\textit{false}$.

The time complexity is $O(\log n)$, and the space complexity is $O(1)$, where $\log n$ is the number of digits in $n$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["初始化累加和 s = 0"]
    A --> B{"n 是否大于 0?"}
    B -->|"是"| C["取个位 x = n % 10 累加 x*(x-1) 至 s 并整除 10"]
    C --> B
    B -->|"否"| D{"判断 s ≥ 50?"}
    D -->|"是"| E(["返回 true"])
    D -->|"否"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3959 Check Good Integer.js](./3959%20Check%20Good%20Integer.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-good-integer/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
function checkGoodInteger(n) {
    let s = 0;
    for(; n; n = Math.floor(n / 10)){
        const x = n % 10;
        s += x * (x - 1);
    }
    return s >= 50;
}
```

### Go

> 源码：[3959 Check Good Integer.go](./3959%20Check%20Good%20Integer.go)

```go
// @desc see:https://leetcode.com/problems/check-good-integer/description/

func checkGoodInteger(n int) bool {
    s := 0
    for ; n > 0; n /= 10 {
        x := n % 10
        s += x * (x - 1)
    }
    return s >= 50
}
```

### Rust

> 源码：[3959 Check Good Integer.rs](./3959%20Check%20Good%20Integer.rs)

```rust
// @desc see:https://leetcode.com/problems/check-good-integer/description/

impl Solution {
    pub fn check_good_integer(n: i32) -> bool {
        let mut diff = 0;
        let mut n = n.cast_unsigned();

        while n != 0 {
            let digit = n % 10;

            n /= 10;
            diff += digit * digit.wrapping_sub(1);
        }

        diff >= 50
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3959](https://leetcode.cn/problems/check-good-integer/description/) · [LeetCode #3959](https://leetcode.com/problems/check-good-integer/description/)。
