# [1891. 割绳子 (Cutting Ribbons) 🔒](https://leetcode.cn/problems/cutting-ribbons/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/cutting-ribbons/description/) · [LeetCode 英文题面](https://leetcode.com/problems/cutting-ribbons/description/) | 源码：[JavaScript](./1891%20Cutting%20Ribbons.js) · [Go](./1891%20Cutting%20Ribbons.go) · [Rust](./1891%20Cutting%20Ribbons.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>ribbons</code>&nbsp;和一个整数 <code>k</code>，数组每项&nbsp;<code>ribbons[i]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;条绳子的长度。对于每条绳子，你可以将任意切割成一系列长度为&nbsp;<strong>正整数&nbsp;</strong>的部分，或者选择不进行切割。</p>

<p>例如，如果给你一条长度为 <code>4</code> 的绳子，你可以：</p>

<ul>
	<li>保持绳子的长度为 <code>4</code> 不变；</li>
	<li>切割成一条长度为 <code>3</code> 和一条长度为 <code>1</code> 的绳子；</li>
	<li>切割成两条长度为 <code>2</code>&nbsp;的绳子；</li>
	<li>切割成一条长度为 <code>2</code>&nbsp;和两条长度为 <code>1</code> 的绳子；</li>
	<li>切割成四条长度为 <code>1</code>&nbsp;的绳子。</li>
</ul>

<p>你的任务是找出最大 <code>x</code> 值，要求满足可以裁切出至少&nbsp;<code>k</code> 条长度均为 <code>x</code> 的绳子。你可以丢弃裁切后剩余的任意长度的绳子。如果不可能切割出&nbsp;<code>k</code> 条相同长度的绳子，返回 0。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> ribbons = [9,7,5], k = 3
<strong>输出:</strong> 5
<strong>解释:</strong>
- 把第一条绳子切成两部分，一条长度为 5，一条长度为 4；
- 把第二条绳子切成两部分，一条长度为 5，一条长度为 2；
- 第三条绳子不进行切割；
现在，你得到了 3 条长度为 5 的绳子。</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> ribbons = [7,5,9], k = 4
<strong>输出:</strong> 4
<strong>解释:</strong>
- 把第一条绳子切成两部分，一条长度为 4，一条长度为 3；
- 把第二条绳子切成两部分，一条长度为 4，一条长度为 1；
- 把第二条绳子切成三部分，一条长度为 4，一条长度为 4，还有一条长度为 1；
现在，你得到了 4 条长度为 4 的绳子。
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> ribbons = [5,7,9], k = 22
<strong>输出:</strong> 0
<strong>解释:</strong> 由于绳子长度需要为正整数，你无法得到 22 条长度相同的绳子。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= ribbons.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= ribbons[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找

> **思考**
>
> 绳子只能切短，求能得到至少 $k$ 段的最大等长。长度越大段数越少，具有单调性。
>
> 对长度在 $[0,\max \textit{ribbons}]$ 上二分：统计 $\sum \lfloor x/\textit{mid}\rfloor$ 是否不少于 $k$。可行则尝试更长，否则缩短。

我们发现，如果我们能够得到长度为 $x$ 的 $k$ 根绳子，那么我们一定能够得到长度为 $x - 1$ 的 $k$ 根绳子，这存在着单调性。因此，我们可以使用二分查找的方法，找到最大的长度 $x$，使得我们能够得到长度为 $x$ 的 $k$ 根绳子。

我们定义二分查找的左边界 $\textit{left}=0$, $\textit{right}=\max(\textit{ribbons})$，中间值 $\textit{mid}=(\textit{left}+\textit{right}+1)/2$，然后计算当前长度为 $\textit{mid}$ 的绳子能够得到的数量 $\textit{cnt}$，如果 $\textit{cnt} \geq k$，说明我们能够得到长度为 $\textit{mid}$ 的 $k$ 根绳子，那么我们将 $\textit{left}$ 更新为 $\textit{mid}$，否则我们将 $\textit{right}$ 更新为 $\textit{mid}-1$。

最后，我们返回 $\textit{left}$ 即可。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 和 $M$ 分别为绳子的数量和绳子的最大长度。

## Solution Explanation (English)

### Solution 1: Binary Search

> **Thinking**
>
> Ribbons may only be cut shorter; we want the maximum equal length that yields at least $k$ pieces. Longer pieces give fewer of them.
>
> Binary-search the length in $[0,\max \textit{ribbons}]$ and test whether $\sum \lfloor x/\textit{mid}\rfloor \ge k$. Feasible lengths can grow; otherwise shrink.

We observe that if we can obtain $k$ ropes of length $x$, then we can also obtain $k$ ropes of length $x-1$. This implies that there is a monotonicity property, and we can use binary search to find the maximum length $x$ such that we can obtain $k$ ropes of length $x$.

We define the left boundary of the binary search as $\textit{left}=0$, the right boundary as $\textit{right}=\max(\textit{ribbons})$, and the middle value as $\textit{mid}=(\textit{left}+\textit{right}+1)/2$. We then calculate the number of ropes we can obtain with length $\textit{mid}$, denoted as $\textit{cnt}$. If $\textit{cnt} \geq k$, it means we can obtain $k$ ropes of length $\textit{mid}$, so we update $\textit{left}$ to $\textit{mid}$. Otherwise, we update $\textit{right}$ to $\textit{mid}-1$.

Finally, we return $\textit{left}$ as the maximum length of the ropes we can obtain.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ and $M$ are the number of ropes and the maximum length of the ropes, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 ribbons 与 k"]) --> A["初始化二分边界 l=0, r=max(ribbons)"]
    A --> B{"l 小于 r?"}
    B -->|"否"| Z(["返回最大长度 l"])
    B -->|"是"| C["取中点 mid=(l+r+1)/2，统计总段数 cnt=sum(⌊x/mid⌋)"]
    C --> D{"cnt ≥ k?"}
    D -->|"是"| E["可行尝试更长: l=mid"]
    D -->|"否"| F["段数不足缩短: r=mid-1"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1891 Cutting Ribbons.js](./1891%20Cutting%20Ribbons.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/cutting-ribbons/description/
 */

/**
 * @param {number[]} ribbons
 * @param {number} k
 * @return {number}
 */
var maxLength = function (ribbons, k) {
    let left = 0;
    let right = Math.max(...ribbons);
    while (left < right) {
        const mid = (left + right + 1) >> 1;
        let cnt = 0;
        for (const x of ribbons) {
            cnt += Math.floor(x / mid);
        }
        if (cnt >= k) {
            left = mid;
        } else {
            right = mid - 1;
        }
    }
    return left;
};
```

### Go

> 源码：[1891 Cutting Ribbons.go](./1891%20Cutting%20Ribbons.go)

```go
// @desc see:https://leetcode.com/problems/cutting-ribbons/description/

func maxLength(ribbons []int, k int) int {
	left, right := 0, slices.Max(ribbons)
	for left < right {
		mid := (left + right + 1) >> 1
		cnt := 0
		for _, x := range ribbons {
			cnt += x / mid
		}
		if cnt >= k {
			left = mid
		} else {
			right = mid - 1
		}
	}
	return left
}
```

### Rust

> 源码：[1891 Cutting Ribbons.rs](./1891%20Cutting%20Ribbons.rs)

```rust
// @desc see:https://leetcode.com/problems/cutting-ribbons/description/

impl Solution {
    pub fn max_length(ribbons: Vec<i32>, k: i32) -> i32 {
        let mut left = 0i32;
        let mut right = *ribbons.iter().max().unwrap();
        while left < right {
            let mid = (left + right + 1) / 2;
            let mut cnt = 0i32;
            for &entry in ribbons.iter() {
                cnt += entry / mid;
                if cnt >= k {
                    break;
                }
            }
            if cnt >= k {
                left = mid;
            } else {
                right = mid - 1;
            }
        }
        return left;
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1891](https://leetcode.cn/problems/cutting-ribbons/description/) · [LeetCode #1891](https://leetcode.com/problems/cutting-ribbons/description/)。
