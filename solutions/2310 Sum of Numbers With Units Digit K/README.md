# [2310. 个位数字为 K 的整数之和 (Sum of Numbers With Units Digit K)](https://leetcode.cn/problems/sum-of-numbers-with-units-digit-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数学`、`动态规划`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-numbers-with-units-digit-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-numbers-with-units-digit-k/description/) | 源码：[JavaScript](./2310%20Sum%20of%20Numbers%20With%20Units%20Digit%20K.js) · [Go](./2310%20Sum%20of%20Numbers%20With%20Units%20Digit%20K.go) · [Rust](./2310%20Sum%20of%20Numbers%20With%20Units%20Digit%20K.rs)

## 题目描述

<p>给你两个整数 <code>num</code> 和 <code>k</code> ，考虑具有以下属性的正整数多重集：</p>

<ul>
	<li>每个整数个位数字都是 <code>k</code> 。</li>
	<li>所有整数之和是 <code>num</code> 。</li>
</ul>

<p>返回该多重集的最小大小，如果不存在这样的多重集，返回<em> </em><code>-1</code> 。</p>

<p>注意：</p>

<ul>
	<li>多重集与集合类似，但多重集可以包含多个同一整数，空多重集的和为 <code>0</code> 。</li>
	<li><strong>个位数字</strong> 是数字最右边的数位。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>num = 58, k = 9
<strong>输出：</strong>2
<strong>解释：</strong>
多重集 [9,49] 满足题目条件，和为 58 且每个整数的个位数字是 9 。
另一个满足条件的多重集是 [19,39] 。
可以证明 2 是满足题目条件的多重集的最小长度。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>num = 37, k = 2
<strong>输出：</strong>-1
<strong>解释：</strong>个位数字为 2 的整数无法相加得到 37 。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>num = 0, k = 7
<strong>输出：</strong>0
<strong>解释：</strong>空多重集的和为 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= num &lt;= 3000</code></li>
	<li><code>0 &lt;= k &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：数学 + 枚举

> **思考**
>
> 每个加数形如 $10x+k$，故 $n$ 个数之和的个位由 $n\times k$ 决定。 $\textit{num} \le 3000$，枚举个数 $n$ 并检验 $\textit{num}-n\times k$ 是否为 $10$ 的非负倍数即可。
>
> 从小到大尝试 $n$，第一个满足条件者即为最少个数；若直至 $\textit{num}$ 仍不成立则无解。

符合拆分条件的每个数都可以表示成 $10x_i+k$，若总共有 $n$ 个数，那么 $\textit{num}-n \times k$ 必然是 $10$ 的倍数。

我们从小到达枚举 $n$，找到第一个满足 $\textit{num}-n \times k$ 是 $10$ 的倍数的 $n$。由于 $n$ 不会超过 $\textit{num}$，因此 $n$ 最大枚举至 $\textit{num}$。

也可以只考虑个位，个位满足，高位随意。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为 $\textit{num}$ 的大小。

## Solution Explanation (English)

### Solution 1: Math + Enumeration

> **Thinking**
>
> Each addend is $10x+k$, so the units digit of a sum of $n$ such numbers is determined by $n\times k$. $\textit{num} \le 3000$, so we enumerate $n$ and test whether $\textit{num}-n\times k$ is a non-negative multiple of $10$.
>
> Try $n$ from small to large; the first success is minimal. If none works up to $\textit{num}$, there is no solution.

Each number that meets the splitting condition can be represented as $10x_i + k$. If there are $n$ such numbers, then $\textit{num} - n \times k$ must be a multiple of $10$.

We enumerate $n$ from small to large, and find the first $n$ that satisfies $\textit{num} - n \times k$ being a multiple of $10$. Since $n$ cannot exceed $\textit{num}$, the maximum value of $n$ is $\textit{num}$.

We can also only consider the units digit. If the units digit satisfies the condition, the higher digits can be arbitrary.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the size of $\textit{num}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标和 num 与个位 k"]) --> A{"num 等于 0?"}
    A -->|"是"| Z1(["返回 0"])
    A -->|"否"| B["枚举整数个数 i = 1..10"]
    B --> C{"i × k ≤ num 且 (i × k) % 10 == num % 10?"}
    C -->|"是"| Z2(["立即返回最小个数 i"])
    C -->|"否"| B
    B -->|"均不成立"| Z3(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2310 Sum of Numbers With Units Digit K.js](./2310%20Sum%20of%20Numbers%20With%20Units%20Digit%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-numbers-with-units-digit-k/description/
 */

/**
 * @param {number} num
 * @param {number} k
 * @return {number}
 */
function minimumNumbers(num, k) {
    if (!num) return 0;
    let digit = num % 10;
    for(let i = 1; i < 11; i++){
        let target = i * k;
        if (target <= num && target % 10 == digit) return i;
    }
    return -1;
}
```

### Go

> 源码：[2310 Sum of Numbers With Units Digit K.go](./2310%20Sum%20of%20Numbers%20With%20Units%20Digit%20K.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-numbers-with-units-digit-k/description/

func minimumNumbers(num int, k int) int {
	if num == 0 {
		return 0
	}
	for i := 1; i <= num; i++ {
		t := num - k*i
		if t >= 0 && t%10 == 0 {
			return i
		}
	}
	return -1
}
```

### Rust

> 源码：[2310 Sum of Numbers With Units Digit K.rs](./2310%20Sum%20of%20Numbers%20With%20Units%20Digit%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-numbers-with-units-digit-k/description/

impl Solution {
    pub fn minimum_numbers(num: i32, k: i32) -> i32 {
        let num = num as u16;
        let k = k as u16;

        if num == 0 {
            return 0;
        }

        let num_unit_digit = num % 10;
        let mut x = k;
        let mut count = 1;

        while x <= num {
            let unit_digit = x % 10;

            if unit_digit == num_unit_digit {
                return count;
            }

            if unit_digit == 0 {
                return -1;
            }

            x += k;
            count += 1;
        }

        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2310](https://leetcode.cn/problems/sum-of-numbers-with-units-digit-k/description/) · [LeetCode #2310](https://leetcode.com/problems/sum-of-numbers-with-units-digit-k/description/)。
