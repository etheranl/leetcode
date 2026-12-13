# [3790. 最小全 1 倍数 (Smallest All-Ones Multiple)](https://leetcode.cn/problems/smallest-all-ones-multiple/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-all-ones-multiple/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-all-ones-multiple/description/) | 源码：[JavaScript](./3790%20Smallest%20All-Ones%20Multiple.js) · [Go](./3790%20Smallest%20All-Ones%20Multiple.go) · [Rust](./3790%20Smallest%20All-Ones%20Multiple.rs)

## 题目描述

<p>给你一个正整数 <code>k</code>。</p>

<p>找出满足以下条件的&nbsp;<strong>最小&nbsp;</strong>整数 <code>n</code>：<code>n</code> 能被 <code>k</code> 整除，且其十进制表示中&nbsp;<strong>只包含数字 1</strong>（例如：1、11、111、……）。</p>

<p>返回一个整数，表示 <code>n</code> 的十进制表示的&nbsp;<strong>位数&nbsp;</strong>。如果不存在这样的 <code>n</code>，则返回 <code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><code>n = 111</code>，因为 111 能被 3 整除，但 1 和 11 不能。<code>n = 111</code> 的长度为 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">k = 7</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p><code>n = 111111</code>。<code>n = 111111</code> 的长度为 6。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>不存在满足条件且为 2 的倍数的有效 <code>n</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟 + 取模运算

> **思考**
>
> 全 $1$ 的数对偶数 $k$ 永不能整除。其余情况让余数按 $x\leftarrow 10x+1\pmod k$ 迭代，余数空间只有 $k$ 种，出现 $0$ 即找到位数；循环 $k$ 次仍非 $0$ 则不存在。

首先，如果 $k$ 是偶数，那么不存在满足条件的 $n$，直接返回 $-1$。

接下来，我们可以通过模拟构造全 $1$ 数字 $n$ 的过程，同时对 $k$ 取模，来判断是否存在满足条件的 $n$。

我们循环 $k$ 次，判断这 $k$ 次内是否存在一个全 $1$ 数字 $n$ 能被 $k$ 整除。在每次循环中，我们将当前的余数乘以 $10$ 并加上 $1$，然后对 $k$ 取模。如果在某次循环中余数变为 $0$，则说明找到了满足条件的 $n$，返回当前循环的次数（即全 $1$ 数字的位数）。如果循环结束后仍未找到，则返回 $-1$。

时间复杂度 $O(k)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Simulation + Modulo Operation

> **Thinking**
>
> An all-ones integer is never a multiple of an even $k$. Otherwise the remainder evolves as $x\leftarrow 10x+1\pmod k$. There are only $k$ remainders, so a zero remainder yields the number of digits, and $k$ unsuccessful steps imply no such integer.

First, if $k$ is even, there is no valid $n$ that satisfies the condition, so we directly return $-1$.

Next, we can simulate the process of constructing an all-ones number $n$ while taking the modulo with $k$ to determine whether a valid $n$ exists.

We loop $k$ times to check whether there exists an all-ones number $n$ divisible by $k$ within these $k$ iterations. In each iteration, we multiply the current remainder by $10$, add $1$, and then take the modulo with $k$. If the remainder becomes $0$ in some iteration, it means we have found a valid $n$, and we return the current iteration count (i.e., the number of digits in the all-ones number). If no valid $n$ is found after the loop ends, we return $-1$.

The time complexity is $O(k)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 k"]) --> A{"k 是否为偶数?"}
    A -->|"是"| B(["返回 -1"])
    A -->|"否"| C["初始化余数 x = 1 % k 与位数 ans = 1"]
    C --> D{"循环最多 k 次内 x == 0?"}
    D -->|"是"| Z(["返回 ans"])
    D -->|"否"| E["迭代 x = (x * 10 + 1) % k 且 ans++"]
    E --> D
    D -->|"超过 k 次仍非 0"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3790 Smallest All-Ones Multiple.js](./3790%20Smallest%20All-Ones%20Multiple.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-all-ones-multiple/description/
 */

/**
 * @param {number} k
 * @return {number}
 */
function minAllOneMultiple(k) {
    if ((k & 1) === 0) {
        return -1;
    }
    let x = 1 % k;
    let ans = 1;
    for(let i = 0; i < k; i++){
        x = (x * 10 + 1) % k;
        ans++;
        if (x === 0) {
            return ans;
        }
    }
    return -1;
}
```

### Go

> 源码：[3790 Smallest All-Ones Multiple.go](./3790%20Smallest%20All-Ones%20Multiple.go)

```go
// @desc see:https://leetcode.com/problems/smallest-all-ones-multiple/description/

func minAllOneMultiple(k int) int {
	if k&1 == 0 {
		return -1
	}

	x := 1 % k
	ans := 1

	for i := 0; i < k; i++ {
		x = (x*10 + 1) % k
		ans++
		if x == 0 {
			return ans
		}
	}

	return -1
}
```

### Rust

> 源码：[3790 Smallest All-Ones Multiple.rs](./3790%20Smallest%20All-Ones%20Multiple.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-all-ones-multiple/description/

impl Solution {
    pub fn min_all_one_multiple(k: i32) -> i32 {
        if k % 2 == 0 || k % 5 == 0 {
            return -1;
        }
        let mut x = 1 % k;
        let mut ans = 1;
        if x == 0 {
            return ans;
        }
        for _ in 0..k {
            x = (x * 10 + 1) % k;
            ans += 1;
            if x == 0 {
                return ans;
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3790](https://leetcode.cn/problems/smallest-all-ones-multiple/description/) · [LeetCode #3790](https://leetcode.com/problems/smallest-all-ones-multiple/description/)。
