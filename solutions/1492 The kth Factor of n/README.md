# [1492. n 的第 k 个因子 (The kth Factor of n)](https://leetcode.cn/problems/the-kth-factor-of-n/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`数论`、`质因数分解`
>
> [力扣中文题面](https://leetcode.cn/problems/the-kth-factor-of-n/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-kth-factor-of-n/description/) | 源码：[JavaScript](./1492%20The%20kth%20Factor%20of%20n.js) · [Go](./1492%20The%20kth%20Factor%20of%20n.go) · [Rust](./1492%20The%20kth%20Factor%20of%20n.rs)

## 题目描述

<p>给你两个正整数&nbsp;<code>n</code> 和&nbsp;<code>k</code>&nbsp;。</p>

<p>如果正整数 <code>i</code> 满足 <code>n % i == 0</code> ，那么我们就说正整数 <code>i</code> 是整数 <code>n</code>&nbsp;的因子。</p>

<p>考虑整数 <code>n</code>&nbsp;的所有因子，将它们 <strong>升序排列</strong>&nbsp;。请你返回第 <code>k</code>&nbsp;个因子。如果 <code>n</code>&nbsp;的因子数少于 <code>k</code>&nbsp;，请你返回 <code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 12, k = 3
<strong>输出：</strong>3
<strong>解释：</strong>因子列表包括 [1, 2, 3, 4, 6, 12]，第 3 个因子是 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 7, k = 2
<strong>输出：</strong>7
<strong>解释：</strong>因子列表包括 [1, 7] ，第 2 个因子是 7 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 4, k = 4
<strong>输出：</strong>-1
<strong>解释：</strong>因子列表包括 [1, 2, 4] ，只有 3 个因子，所以我们应该返回 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= n &lt;= 1000</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<p>你可以设计时间复杂度小于 O(n) 的算法来解决此问题吗？</p>

## 解题思路（中文）

### 方法一：暴力枚举

> **思考**
>
> $n\le 1000$，从 $1$ 扫到 $n$，每遇到因子把 $k$ 减一，减到 $0$ 即第 $k$ 小因子；扫完则不存在。

“因子”是指能整除某个数的数。因此，我们只需要从小到大枚举 $[1,2,..n]$，找到所有能整除 $n$ 的数，然后返回第 $k$ 个即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Brute Force Enumeration

> **Thinking**
>
> $n\le 1000$. Scan $1$ through $n$, decrement $k$ on each divisor, and return when $k$ hits $0$. If none remains, return $-1$.

A "factor" is a number that can divide another number. Therefore, we only need to enumerate from $1$ to $n$, find all numbers that can divide $n$, and then return the $k$-th one.

The time complexity is $O(n)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与 k"]) --> A["从 i = 1 枚举到 n"]
    A --> B{"n % i == 0?"}
    B -->|"是"| C["令 k 减 1"]
    C --> D{"k == 0?"}
    D -->|"是"| E(["返回第 k 个因子 i"])
    D -->|"否"| F["i++ 继续枚举"]
    B -->|"否"| F
    F --> Z(["枚举结束仍未满 k 个返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1492 The kth Factor of n.js](./1492%20The%20kth%20Factor%20of%20n.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/the-kth-factor-of-n/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
function kthFactor(n, k) {
    for(let i = 1; i <= n; ++i){
        if (n % i === 0 && --k === 0) {
            return i;
        }
    }
    return -1;
}
```

### Go

> 源码：[1492 The kth Factor of n.go](./1492%20The%20kth%20Factor%20of%20n.go)

```go
// @desc see:https://leetcode.com/problems/the-kth-factor-of-n/description/

func kthFactor(n int, k int) int {
	for i := 1; i <= n; i++ {
		if n%i == 0 {
			k--
			if k == 0 {
				return i
			}
		}
	}
	return -1
}
```

### Rust

> 源码：[1492 The kth Factor of n.rs](./1492%20The%20kth%20Factor%20of%20n.rs)

```rust
// @desc see:https://leetcode.com/problems/the-kth-factor-of-n/description/

impl Solution {
    pub fn kth_factor(n: i32, k: i32) -> i32 {
        let n = n.cast_unsigned();
        let mut k = k as usize - 1;
        let mut lhs = 1;
        let sqrt_n = n.isqrt();
        let mut factors = Vec::new();

        (loop {
            if lhs < sqrt_n {
                if n.is_multiple_of(lhs) {
                    if k == 0 {
                        break lhs;
                    }

                    k -= 1;
                    factors.push(n / lhs);
                }

                lhs += 1;
            } else {
                if n.is_multiple_of(lhs) {
                    if k == 0 {
                        break lhs;
                    }

                    k -= 1;

                    let rhs = n / lhs;

                    if lhs != rhs {
                        factors.push(rhs);
                    }
                }

                break factors
                    .get(factors.len().wrapping_sub(k + 1))
                    .copied()
                    .unwrap_or(u32::MAX);
            }
        }) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1492](https://leetcode.cn/problems/the-kth-factor-of-n/description/) · [LeetCode #1492](https://leetcode.com/problems/the-kth-factor-of-n/description/)。
