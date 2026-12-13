# [3932. 统计区间内的完全 K 次幂数量 (Count K-th Roots in a Range)](https://leetcode.cn/problems/count-k-th-roots-in-a-range/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/count-k-th-roots-in-a-range/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-k-th-roots-in-a-range/description/) | 源码：[JavaScript](./3932%20Count%20K-th%20Roots%20in%20a%20Range.js) · [Go](./3932%20Count%20K-th%20Roots%20in%20a%20Range.go) · [Rust](./3932%20Count%20K-th%20Roots%20in%20a%20Range.rs)

## 题目描述

<p>给你三个整数 <code>l</code>、<code>r</code> 和 <code>k</code>。</p>

<p>如果存在一个整数 <code>x</code>，使得 <code>y = x<sup>k</sup></code>，则称整数 <code>y</code> 为一个&nbsp;<strong>完全 k 次幂</strong>。</p>

<p>返回区间 <code>[l, r]</code>（包含两端）内是<strong>完全 k 次幂</strong>的整数 <code>y</code> 的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">l = 1, r = 9, k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>区间 <code>[1, 9]</code> 内的完全立方数有：</p>

<ul>
	<li><code>1 = 1<sup>3</sup></code></li>
	<li><code>8 = 2<sup>3</sup></code></li>
</ul>

<p>因此，答案为 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">l = 8, r = 30, k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>区间 <code>[8, 30]</code> 内的完全平方数有：</p>

<ul>
	<li><code>9 = 3<sup>2</sup></code></li>
	<li><code>16 = 4<sup>2</sup></code></li>
	<li><code>25 = 5<sup>2</sup></code></li>
</ul>

<p>因此，答案为 3。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= l &lt;= r &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 30</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $r\le 10^9$，不能枚举区间内每个整数。完全 $k$ 次幂的个数等于满足 $l\le x^k\le r$ 的非负整数 $x$ 的个数。
>
> $k=1$ 时答案为区间长度。否则 $x$ 至多约 $r^{1/k}$，对 $x=0,1,2,\ldots$ 计算 $y=x^k$，越上界即停，落在 $[l,r]$ 则计数。
>
> 枚举量随 $k$ 增大迅速变小，足以覆盖 $k\le 30$。

我们首先判断 $k$ 是否等于 1，如果是，则区间内的完全 1 次幂的数量为区间内的整数数量，即 $r - l + 1$。

否则，我们枚举整数 $x$，计算 $y = x^k$，如果 $y$ 大于 $r$，则停止枚举；如果 $y$ 在区间 $[l, r]$ 内，则将答案加 1。

时间复杂度 $O(kr^{1/k})$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> $r\le 10^9$, so we cannot walk every integer in the interval. Perfect $k$-th powers are the values $x^k$ with $l\le x^k\le r$.
>
> When $k=1$ the answer is the interval length. Otherwise $x$ is at most about $r^{1/k}$; compute $y=x^k$ for $x=0,1,2,\ldots$, stop past $r$, and count hits in $[l,r]$.
>
> The enumeration shrinks quickly as $k$ grows, which covers $k\le 30$.

First, we check if $k$ equals 1. If it does, the count of perfect 1st powers in the range is the count of integers in the range, which is $r - l + 1$.

Otherwise, we enumerate integers $x$, compute $y = x^k$. If $y$ exceeds $r$, we stop enumeration. If $y$ is within the range $[l, r]$, we increment the answer by 1.

The time complexity is $O(kr^{1/k})$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入区间 l, r 与幂次 k"]) --> A{"k 是否等于 1?"}
    A -->|"是"| B(["直接返回 r - l + 1"])
    A -->|"否"| C["从底数 x = 0 开始递增枚举"]
    C --> D["连乘计算 y = x^k 并检查是否大于 r"]
    D -->|"y 大于 r"| Z(["终止循环并返回计数 ans"])
    D -->|"y ≤ r"| E["若 y ≥ l 则 ans 加 1"]
    E --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3932 Count K-th Roots in a Range.js](./3932%20Count%20K-th%20Roots%20in%20a%20Range.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-k-th-roots-in-a-range/description/
 */

/**
 * @param {number} l
 * @param {number} r
 * @param {number} k
 * @return {number}
 */
function countKthRoots(l, r, k) {
    if (k === 1) {
        return r - l + 1;
    }
    let ans = 0;
    for(let x = 0;; x++){
        let y = 1;
        for(let i = 0; i < k; i++){
            y *= x;
            if (y > r) {
                break;
            }
        }
        if (y > r) {
            break;
        }
        if (l <= y && y <= r) {
            ans++;
        }
    }
    return ans;
}
```

### Go

> 源码：[3932 Count K-th Roots in a Range.go](./3932%20Count%20K-th%20Roots%20in%20a%20Range.go)

```go
// @desc see:https://leetcode.com/problems/count-k-th-roots-in-a-range/description/

func countKthRoots(l int, r int, k int) int {
	if k == 1 {
		return r - l + 1
	}
	ans := 0
	for x := 0; ; x++ {
		y := 1
		for i := 0; i < k; i++ {
			y *= x
			if y > r {
				break
			}
		}
		if y > r {
			break
		}
		if l <= y && y <= r {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[3932 Count K-th Roots in a Range.rs](./3932%20Count%20K-th%20Roots%20in%20a%20Range.rs)

```rust
// @desc see:https://leetcode.com/problems/count-k-th-roots-in-a-range/description/

impl Solution {
    pub fn count_kth_roots(l: i32, r: i32, k: i32) -> i32 {
        if k == 1 {
            return r - l + 1;
        }
        let l = l as i64;
        let r = r as i64;
        let mut ans = 0;
        for x in 0_i64.. {
            let mut y = 1_i64;
            for _ in 0..k {
                y = y.saturating_mul(x);
                if y > r {
                    break;
                }
            }
            if y > r {
                break;
            }
            if y >= l {
                ans += 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3932](https://leetcode.cn/problems/count-k-th-roots-in-a-range/description/) · [LeetCode #3932](https://leetcode.com/problems/count-k-th-roots-in-a-range/description/)。
