# [2137. 通过倒水操作让所有的水桶所含水量相等 (Pour Water Between Buckets to Make Water Levels Equal) 🔒](https://leetcode.cn/problems/pour-water-between-buckets-to-make-water-levels-equal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/pour-water-between-buckets-to-make-water-levels-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/pour-water-between-buckets-to-make-water-levels-equal/description/) | 源码：[JavaScript](./2137%20Pour%20Water%20Between%20Buckets%20to%20Make%20Water%20Levels%20Equal.js) · [Go](./2137%20Pour%20Water%20Between%20Buckets%20to%20Make%20Water%20Levels%20Equal.go) · [Rust](./2137%20Pour%20Water%20Between%20Buckets%20to%20Make%20Water%20Levels%20Equal.rs)

## 题目描述

<p>你有 <code>n</code> 个水桶，每个水桶中所含的水量用一个 <b>下标从 0 开始</b>&nbsp;的数组 <code>buckets</code> 给出，第 <code>i</code> 个水桶中有 <code>buckets[i]</code> 升水。</p>

<p>你想让所有的水桶中所含的水量相同。你可以从一个水桶向其它任意一个水桶倒任意数量的水（可以不是整数）。但是，你每倒 <code>k</code> 升水，<strong>百分之</strong> <code>loss</code> 的水会洒掉。</p>

<p>请返回经过倒水操作，所有水桶中的水量相同时，每个水桶中的 <strong>最大</strong> 水量。如果你的答案和标准答案的误差不超过 <code>10<sup>-5</sup></code>，那么答案将被通过。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre><strong>输入:</strong> buckets = [1,2,7], loss = 80
<strong>输出:</strong> 2.00000
<strong>解释:</strong> 从水桶 2 向水桶 0 倒 5 升水。
5 * 80% = 4 升水会洒掉，水桶 0 只会获得 5 - 4 = 1 升水。
此时所有的水桶中都含有 2 升水，所以返回 2。</pre>

<p><strong>示例 2:</strong></p>

<pre><strong>输入:</strong> buckets = [2,4,6], loss = 50
<strong>输出:</strong> 3.50000
<strong>解释:</strong> 从水桶 1 向水桶 0 倒 0.5 升水。
0.5 * 50% = 0.25 升水会洒掉，水桶 0 只会获得 0.5 - 0.25 = 0.25 升水。
此时, buckets = [2.25, 3.5, 6].

从水桶 2 向水桶 0 倒 2.5 升水。
2.5 * 50% = 1.25 升水会洒掉，水桶 0 只会获得 2.5 - 1.25 = 1.25 升水。
此时所有的水桶中都含有 3.5 升水，所以返回 3.5。
</pre>

<p><strong>示例 3:</strong></p>

<pre><strong>输入:</strong> buckets = [3,3,3,3], loss = 40
<strong>输出:</strong> 3.00000
<strong>解释:</strong> 所有的水桶已经含有相同的水量。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= buckets.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= buckets[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= loss &lt;= 99</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找（浮点数二分）

> **思考**
>
> 倒水有损耗，最终公共水位越高越难达到，具有单调性。水位是实数，无法枚举。直接模拟多次倾倒也难以控制精度。
>
> 对候选水位 $v$，多出的水汇总为 $a$，不足的一侧需计入损耗后的需求 $b$；若 $a\ge b$ 则可达到 $v$。在 $[0,\max\textit{buckets}]$ 上对浮点二分。
>
> $\texttt{check}$ 扫描全部桶，二分直到区间宽度小于 $10^{-5}$。

我们注意到，如果一个水量 $x$ 满足条件，那么所有小于 $x$ 的水量也满足条件。因此我们可以使用二分查找的方法找到最大的满足条件的水量。

我们定义二分查找的左边界 $l=0$，右边界 $r=\max(\textit{buckets})$。每次二分查找时，我们取 $l$ 和 $r$ 的中点 $\textit{mid}$，判断 $\textit{mid}$ 是否满足条件。如果满足条件，那么我们将 $l$ 更新为 $\textit{mid}$，否则我们将 $r$ 更新为 $m$。在二分查找结束后，最大的满足条件的水量即为 $l$。

问题的关键转换为如果判断一个水量 $v$ 是否满足条件。我们可以遍历所有水桶，对于每个水桶，如果其水量大于 $v$，那么需要倒出 $x-v$ 的水量；如果其水量小于 $v$，那么需要向其中倒入 $(v-x)\times\frac{100}{100-\textit{loss}}$ 的水量。如果倒出的水量大于等于倒入的水量，那么说明 $v$ 满足条件。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 和 $M$ 分别是数组 $\textit{buckets}$ 的长度和最大值。二分查找的时间复杂度为 $O(\log M)$，每次二分查找需要遍历数组 $\textit{buckets}$，时间复杂度为 $O(n)$。

## Solution Explanation (English)

### Solution 1: Binary Search for Floating-Point Numbers

> **Thinking**
>
> Pouring loses water, so a higher common level is harder; the feasible region is a prefix of the real line. The level is continuous, so it cannot be enumerated, and an explicit pour sequence is awkward to keep precise.
>
> For a candidate $v$, surplus water sums to $a$ and the deficit side, after loss, sums to $b$. The level is feasible iff $a\ge b$. Binary search $v$ in $[0,\max\textit{buckets}]$.
>
> $\texttt{check}$ scans every bucket; stop when the search width is below $10^{-5}$.

We notice that if a water volume $x$ meets the condition, then all water volumes less than $x$ also meet the condition. Therefore, we can use binary search to find the maximum water volume that satisfies the condition.

We define the left boundary of the binary search as $l=0$ and the right boundary as $r=\max(\textit{buckets})$. During each binary search iteration, we take the midpoint $\textit{mid}$ of $l$ and $r$, and check if $\textit{mid}$ meets the condition. If it does, we update $l$ to $\textit{mid}$; otherwise, we update $r$ to $\textit{mid}$. After the binary search concludes, the maximum water volume that satisfies the condition is $l$.

The key to the problem is to determine if a water volume $v$ meets the condition. We can iterate through all buckets, and for each bucket, if its water volume is greater than $v$, then we need to pour out $x-v$ water volume; if its water volume is less than $v$, then we need to pour in $(v-x)\times\frac{100}{100-\textit{loss}}$ water volume. If the total volume poured out is greater than or equal to the volume poured in, then $v$ meets the condition.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ and $M$ are the length and the maximum value of the array $\textit{buckets}$, respectively. The time complexity of binary search is $O(\log M)$, and each binary search iteration requires traversing the array $\textit{buckets}$, with a time complexity of $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入水桶 buckets 与损耗 loss, 置 l = 0, r = max(buckets)"]) --> A{"区间长度 r - l 大于 1e-5?"}
    A -->|"否"| Z(["返回最大相等水位 l"])
    A -->|"是"| B["取中点 mid = (l + r) / 2, 累计盈余 a 与折算需求 b"]
    B --> C{"盈余水量 a ≥ 需求水量 b?"}
    C -->|"是"| D["可行, 调高下界 l = mid"]
    C -->|"否"| E["不可行, 压低下界 r = mid"]
    D --> A
    E --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2137 Pour Water Between Buckets to Make Water Levels Equal.js](./2137%20Pour%20Water%20Between%20Buckets%20to%20Make%20Water%20Levels%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/pour-water-between-buckets-to-make-water-levels-equal/description/
 */

function equalizeWater(buckets, loss) {
    let l = 0;
    let r = Math.max(...buckets);
    const check = (v)=>{
        let [a, b] = [
            0,
            0
        ];
        for (const x of buckets){
            if (x >= v) {
                a += x - v;
            } else {
                b += (v - x) * 100 / (100 - loss);
            }
        }
        return a >= b;
    };
    while(r - l > 1e-5){
        const mid = (l + r) / 2;
        if (check(mid)) {
            l = mid;
        } else {
            r = mid;
        }
    }
    return l;
}
```

### Go

> 源码：[2137 Pour Water Between Buckets to Make Water Levels Equal.go](./2137%20Pour%20Water%20Between%20Buckets%20to%20Make%20Water%20Levels%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/pour-water-between-buckets-to-make-water-levels-equal/description/

func equalizeWater(buckets []int, loss int) float64 {
	check := func(v float64) bool {
		var a, b float64
		for _, x := range buckets {
			if float64(x) >= v {
				a += float64(x) - v
			} else {
				b += (v - float64(x)) * 100 / float64(100-loss)
			}
		}
		return a >= b
	}

	l, r := float64(0), float64(slices.Max(buckets))
	for r-l > 1e-5 {
		mid := (l + r) / 2
		if check(mid) {
			l = mid
		} else {
			r = mid
		}
	}
	return l
}
```

### Rust

> 源码：[2137 Pour Water Between Buckets to Make Water Levels Equal.rs](./2137%20Pour%20Water%20Between%20Buckets%20to%20Make%20Water%20Levels%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/pour-water-between-buckets-to-make-water-levels-equal/description/

impl Solution {
    pub fn equalize_water(buckets: Vec<i32>, loss: i32) -> f64 {
        let check = |v: f64| -> bool {
            let mut a = 0.0f64;
            let mut b = 0.0f64;
            let factor = 100.0 / (100 - loss) as f64;
            for &x in &buckets {
                let x = x as f64;
                if x >= v {
                    a += x - v;
                } else {
                    b += (v - x) * factor;
                }
            }
            a >= b
        };

        let mut l = 0.0f64;
        let mut r = *buckets.iter().max().unwrap_or(&0) as f64;
        while r - l > 1e-5 {
            let mid = (l + r) / 2.0;
            if check(mid) {
                l = mid;
            } else {
                r = mid;
            }
        }
        l
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2137](https://leetcode.cn/problems/pour-water-between-buckets-to-make-water-levels-equal/description/) · [LeetCode #2137](https://leetcode.com/problems/pour-water-between-buckets-to-make-water-levels-equal/description/)。
