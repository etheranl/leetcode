# [3116. 单面值组合的第 K 小金额 (Kth Smallest Amount With Single Denomination Combination)](https://leetcode.cn/problems/kth-smallest-amount-with-single-denomination-combination/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`数学`、`二分查找`、`组合数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/kth-smallest-amount-with-single-denomination-combination/description/) · [LeetCode 英文题面](https://leetcode.com/problems/kth-smallest-amount-with-single-denomination-combination/description/) | 源码：[JavaScript](./3116%20Kth%20Smallest%20Amount%20With%20Single%20Denomination%20Combination.js) · [Go](./3116%20Kth%20Smallest%20Amount%20With%20Single%20Denomination%20Combination.go) · [Rust](./3116%20Kth%20Smallest%20Amount%20With%20Single%20Denomination%20Combination.rs)

## 题目描述

<p>给你一个整数数组 <code>coins</code> 表示不同面额的硬币，另给你一个整数 <code>k</code> 。</p>

<p>你有无限量的每种面额的硬币。但是，你<strong> 不能 </strong>组合使用不同面额的硬币。</p>

<p>返回使用这些硬币能制造的<strong> 第 </strong><code>k<sup>th</sup></code><strong> 小</strong> 金额。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block" style="
    border-color: var(--border-tertiary);
    border-left-width: 2px;
    color: var(--text-secondary);
    font-size: .875rem;
    margin-bottom: 1rem;
    margin-top: 1rem;
    overflow: visible;
    padding-left: 1rem;">
<p><strong>输入：</strong> <span class="example-io" style="
    font-family: Menlo,sans-serif;
    font-size: 0.85rem;">coins = [3,6,9], k = 3</span></p>

<p><strong>输出：</strong> <span class="example-io" style="
    font-family: Menlo,sans-serif;
    font-size: 0.85rem;">9</span></p>

<p><strong>解释：</strong>给定的硬币可以制造以下金额：<br />
3元硬币产生3的倍数：3, 6, 9, 12, 15等。<br />
6元硬币产生6的倍数：6, 12, 18, 24等。<br />
9元硬币产生9的倍数：9, 18, 27, 36等。<br />
所有硬币合起来可以产生：3, 6, <u><strong>9</strong></u>, 12, 15等。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block" style="
    border-color: var(--border-tertiary);
    border-left-width: 2px;
    color: var(--text-secondary);
    font-size: .875rem;
    margin-bottom: 1rem;
    margin-top: 1rem;
    overflow: visible;
    padding-left: 1rem;">
<p><strong>输入：</strong><span class="example-io" style="
    font-family: Menlo,sans-serif;
    font-size: 0.85rem;">coins = [5,2], k = 7</span></p>

<p><strong>输出：</strong><span class="example-io" style="
    font-family: Menlo,sans-serif;
    font-size: 0.85rem;">12</span></p>

<p><strong>解释：</strong>给定的硬币可以制造以下金额：<br />
5元硬币产生5的倍数：5, 10, 15, 20等。<br />
2元硬币产生2的倍数：2, 4, 6, 8, 10, 12等。<br />
所有硬币合起来可以产生：2, 4, 5, 6, 8, 10, <u><strong>12</strong></u>, 14, 15等。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= coins.length &lt;= 15</code></li>
	<li><code>1 &lt;= coins[i] &lt;= 25</code></li>
	<li><code>1 &lt;= k &lt;= 2 * 10<sup>9</sup></code></li>
	<li><code>coins</code> 包含两两不同的整数。</li>
</ul>

## 解题思路（中文）

### 方法一：二分查找 + 容斥原理

> **思考**
>
> 每个金额是某一种面值的正整数倍。若按从小到大生成所有倍数，最小公倍数会让序列极长， $k$ 最大可达 $10^{15}$，无法枚举。
>
> 「不超过 $x$ 的合法金额个数」随 $x$ 单调不减，故可二分最小的 $x$ 使得个数至少为 $k$。个数本身由容斥给出：奇数个面值的最小公倍数贡献加，偶数个贡献减。
>
> 面值个数不超过 $15$，用二进制枚举子集并累加 $\lfloor x/\textit{lcm}\rfloor$ 即可实现 $\textit{check}$。二分上界取 $10^{11}$ 量级，即可得到第 $k$ 小金额。

我们可以将题目转化为：找到最小的正整数 $x$，使得小于等于 $x$ 的且满足条件的数的个数恰好为 $k$ 个。如果 $x$ 满足条件，那么对任意 $x' > x$ 的 $x'$ 也满足条件，这存在单调性，因此我们可以使用二分查找，找到最小的满足条件的 $x$。

我们定义一个函数 `check(x)`，用来判断小于等于 $x$ 的且满足条件的数的个数是否大于等于 $k$。我们需要计算有多少个数可以由 $\textit{coins}$ 中的数组合得到。

假设 $\textit{coins}$ 为 $[a, b]$，根据容斥原理，小于等于 $x$ 的满足条件的数的个数为：

$$
\left\lfloor \frac{x}{a} \right\rfloor + \left\lfloor \frac{x}{b} \right\rfloor - \left\lfloor \frac{x}{\textit{lcm}(a, b)} \right\rfloor
$$

如果 $\textit{coins}$ 为 $[a, b, c]$，小于等于 $x$ 的满足条件的数的个数为：

$$
\left\lfloor \frac{x}{a} \right\rfloor + \left\lfloor \frac{x}{b} \right\rfloor + \left\lfloor \frac{x}{c} \right\rfloor - \left\lfloor \frac{x}{\textit{lcm}(a, b)} \right\rfloor - \left\lfloor \frac{x}{\textit{lcm}(a, c)} \right\rfloor - \left\lfloor \frac{x}{\textit{lcm}(b, c)} \right\rfloor + \left\lfloor \frac{x}{\textit{lcm}(a, b, c)} \right\rfloor
$$

可以看到，我们需要累加所有任意奇数个数的情况，减去所有任意偶数个数的情况。

由于 $n \leq 15$，我们可以使用二进制枚举的方式，枚举所有的子集，计算满足条件的数的个数，我们记为 $\textit{cnt}$。如果 $\textit{cnt} \geq k$，那么我们需要找到最小的 $x$，使得 $\textit{check}(x)$ 为真。

在二分查找开始时，我们定义二分查找的左边界 $l=1$，右边界 $r={10}^{11}$，然后我们不断地将中间值 $\textit{mid}$ 代入 $\textit{check}$ 函数中，如果 `check(mid)` 为真，那么我们将右边界 $r$ 更新为 $\textit{mid}$，否则我们将左边界 $l$ 更新为 $\textit{mid}+1$。最终返回 $l$。

时间复杂度 $O(n 2^n \log (k \times M))$。其中 $n$ 是数组 $\textit{coins}$ 的长度，而 $M$ 是数组 $\textit{coins}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Binary Search + Inclusion-Exclusion Principle

> **Thinking**
>
> Each amount is a positive multiple of a single coin. Generating multiples in order is impossible: $k$ can be $10^{15}$ and least-common multiples make the sequence huge.
>
> The number of valid amounts at most $x$ is monotone in $x$, so binary search the smallest $x$ whose count is at least $k$. The count is inclusion-exclusion over least common multiples of coin subsets.
>
> There are at most $15$ coins, so every subset can be enumerated and $\lfloor x/\textit{lcm}\rfloor$ accumulated with the proper sign. Searching up to about $10^{11}$ yields the $k$-th amount.

We can transform the problem into: find the smallest positive integer $x$ such that the number of numbers less than or equal to $x$ and satisfying the condition is exactly $k$. If $x$ satisfies the condition, then for any $x' > x$, $x'$ also satisfies the condition. This shows monotonicity, so we can use binary search to find the smallest $x$ that satisfies the condition.

We define a function `check(x)` to determine whether the number of numbers less than or equal to $x$ and satisfying the condition is greater than or equal to $k$. We need to calculate how many numbers can be obtained from the array $\textit{coins}$.

Suppose $\textit{coins} = [a, b]$, according to the inclusion-exclusion principle, the number of numbers less than or equal to $x$ and satisfying the condition is:

$$
\left\lfloor \frac{x}{a} \right\rfloor + \left\lfloor \frac{x}{b} \right\rfloor - \left\lfloor \frac{x}{\textit{lcm}(a, b)} \right\rfloor
$$

If $\textit{coins} = [a, b, c]$, the number of numbers less than or equal to $x$ and satisfying the condition is:

$$
\left\lfloor \frac{x}{a} \right\rfloor + \left\lfloor \frac{x}{b} \right\rfloor + \left\lfloor \frac{x}{c} \right\rfloor - \left\lfloor \frac{x}{\textit{lcm}(a, b)} \right\rfloor - \left\lfloor \frac{x}{\textit{lcm}(a, c)} \right\rfloor - \left\lfloor \frac{x}{\textit{lcm}(b, c)} \right\rfloor + \left\lfloor \frac{x}{\textit{lcm}(a, b, c)} \right\rfloor
$$

As you can see, we need to add all cases with an odd number of elements and subtract all cases with an even number of elements.

Since $n \leq 15$, we can use binary enumeration to enumerate all subsets and calculate the number of numbers that satisfy the condition, denoted as $\textit{cnt}$. If $\textit{cnt} \geq k$, then we need to find the smallest $x$ such that `check(x)` is true.

At the start of the binary search, we define the left boundary $l=1$ and the right boundary $r={10}^{11}$. Then we continuously substitute the middle value $\textit{mid}$ into the `check` function. If `check(mid)` is true, then we update the right boundary $r$ to $\textit{mid}$, otherwise we update the left boundary $l$ to $\textit{mid}+1$. Finally, we return $l$.

The time complexity is $O(n 2^n \log (k \times M))$, where $n$ is the length of the array $\textit{coins}$, and $M$ is the maximum value in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入面值 coins 与序号 k"]) --> A["二分答案范围 [1, 10^11]"]
    A --> B["check(mx): 二进制枚举非空面值子集"]
    B --> C["计算子集最小公倍数 lcm"]
    C --> D["按子集大小奇加偶减容斥累加 floor(mx/lcm)"]
    D --> E{"容斥总数 ≥ k?"}
    E -->|"是"| F["缩小右边界 r = mid"]
    E -->|"否"| G["增大左边界 l = mid + 1"]
    F --> Z(["收敛返回第 k 小金额"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3116 Kth Smallest Amount With Single Denomination Combination.js](./3116%20Kth%20Smallest%20Amount%20With%20Single%20Denomination%20Combination.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/kth-smallest-amount-with-single-denomination-combination/description/
 */

/**
 * @param {number[]} coins
 * @param {number} k
 * @return {number}
 */
function findKthSmallest(coins, k) {
    let [l, r] = [
        1n,
        BigInt(1e11)
    ];
    const n = coins.length;
    const check = (mx)=>{
        let cnt = 0n;
        for(let i = 1; i < 1 << n; ++i){
            let v = 1n;
            for(let j = 0; j < n; ++j){
                if (i >> j & 1) {
                    v = lcm(v, BigInt(coins[j]));
                    if (v > mx) {
                        break;
                    }
                }
            }
            const m = bitCount(i);
            if (m & 1) {
                cnt += mx / v;
            } else {
                cnt -= mx / v;
            }
        }
        return cnt >= BigInt(k);
    };
    while(l < r){
        const mid = l + r >> 1n;
        if (check(mid)) {
            r = mid;
        } else {
            l = mid + 1n;
        }
    }
    return Number(l);
}
function gcd(a, b) {
    return b === 0n ? a : gcd(b, a % b);
}
function lcm(a, b) {
    return a * b / gcd(a, b);
}
function bitCount(i) {
    i = i - (i >>> 1 & 0x55555555);
    i = (i & 0x33333333) + (i >>> 2 & 0x33333333);
    i = i + (i >>> 4) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}
```

### Go

> 源码：[3116 Kth Smallest Amount With Single Denomination Combination.go](./3116%20Kth%20Smallest%20Amount%20With%20Single%20Denomination%20Combination.go)

```go
// @desc see:https://leetcode.com/problems/kth-smallest-amount-with-single-denomination-combination/description/

func findKthSmallest(coins []int, k int) int64 {
	var r int = 1e11
	n := len(coins)
	ans := sort.Search(r, func(mx int) bool {
		cnt := 0
		for i := 1; i < 1<<n; i++ {
			v := 1
			for j, x := range coins {
				if i>>j&1 == 1 {
					v = lcm(v, x)
					if v > mx {
						break
					}
				}
			}
			m := bits.OnesCount(uint(i))
			if m%2 == 1 {
				cnt += mx / v
			} else {
				cnt -= mx / v
			}
		}
		return cnt >= k
	})
	return int64(ans)
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}

func lcm(a, b int) int {
	return a * b / gcd(a, b)
}
```

### Rust

> 源码：[3116 Kth Smallest Amount With Single Denomination Combination.rs](./3116%20Kth%20Smallest%20Amount%20With%20Single%20Denomination%20Combination.rs)

```rust
// @desc see:https://leetcode.com/problems/kth-smallest-amount-with-single-denomination-combination/description/

impl Solution {
    pub fn find_kth_smallest(coins: Vec<i32>, k: i32) -> i64 {
        fn gcd(mut a: i64, mut b: i64) -> i64 {
            while b != 0 {
                let t = a % b;
                a = b;
                b = t;
            }
            a
        }

        fn lcm(a: i64, b: i64) -> i64 {
            a / gcd(a, b) * b
        }

        let n = coins.len();
        let k = k as i64;
        let mut l = 1i64;
        let mut r = 100_000_000_000i64;

        while l < r {
            let mid = l + (r - l) / 2;
            let mut cnt = 0i64;
            for mask in 1usize..(1 << n) {
                let mut v = 1i64;
                for (j, &x) in coins.iter().enumerate() {
                    if (mask >> j) & 1 == 1 {
                        v = lcm(v, x as i64);
                        if v > mid {
                            break;
                        }
                    }
                }
                if mask.count_ones() % 2 == 1 {
                    cnt += mid / v;
                } else {
                    cnt -= mid / v;
                }
            }
            if cnt >= k {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        l
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3116](https://leetcode.cn/problems/kth-smallest-amount-with-single-denomination-combination/description/) · [LeetCode #3116](https://leetcode.com/problems/kth-smallest-amount-with-single-denomination-combination/description/)。
