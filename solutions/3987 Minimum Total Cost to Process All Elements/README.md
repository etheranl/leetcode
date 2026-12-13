# [3987. 处理所有元素的成本 (Minimum Total Cost to Process All Elements)](https://leetcode.cn/problems/minimum-total-cost-to-process-all-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-total-cost-to-process-all-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-total-cost-to-process-all-elements/description/) | 源码：[JavaScript](./3987%20Minimum%20Total%20Cost%20to%20Process%20All%20Elements.js) · [Go](./3987%20Minimum%20Total%20Cost%20to%20Process%20All%20Elements.go) · [Rust](./3987%20Minimum%20Total%20Cost%20to%20Process%20All%20Elements.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>初始时，你拥有 <code>k</code> 单位的资源。</p>

<p>你必须从左到右依次处理 <code>nums</code> 中的元素。处理第 <code>i</code> 个元素需要消耗 <code>nums[i]</code> 单位的资源。</p>

<p>如果当前可用资源少于 <code>nums[i]</code>，你可以执行一次操作，使可用资源增加 <code>k</code>。<code>k</code> 的值固定不变。第一次执行该操作的成本为 1，第二次的成本为 2，依此类推。</p>

<p>处理完第 <code>i</code> 个元素后，可用资源会减少 <code>nums[i]</code>。</p>

<p>返回处理完所有元素所需的&nbsp;<strong>最小总成本</strong>。由于答案可能很大，请返回其对 <code>10<sup>9</sup> + 7</code> 取模后的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4], k = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>处理完 <code>nums[0]</code> 后，剩余资源为 <code>4 - 1 = 3</code>。</li>
	<li>处理完 <code>nums[1]</code> 后，剩余资源为 <code>3 - 2 = 1</code>。</li>
	<li>由于 <code>nums[2] = 3</code>，而当前只有 1 单位资源，因此执行第一次操作，成本为 1。处理完 <code>nums[2]</code> 后，剩余资源为 <code>1 + 4 - 3 = 2</code>。</li>
	<li>由于 <code>nums[3] = 4</code>，而当前只有 2 单位资源，因此执行第二次操作，成本为 2。此时资源增加到 <code>2 + 4 = 6</code>，足以处理 <code>nums[3]</code>。</li>
	<li>因此，总成本为 <code>1 + 2 = 3</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,7,14], k = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">15</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>处理完 <code>nums[0]</code> 后，剩余资源为 <code>4 - 1 = 3</code>。</li>
	<li>处理完 <code>nums[1]</code> 后，剩余资源为 <code>3 - 1 = 2</code>。</li>
	<li>由于 <code>nums[2] = 7</code>，而当前只有 2 单位资源，因此执行两次操作，成本为 <code>1 + 2 = 3</code>。处理完 <code>nums[2]</code> 后，剩余资源为 <code>2 + 4 + 4 - 7 = 3</code>。</li>
	<li>由于 <code>nums[3] = 14</code>，而当前只有 3 单位资源，因此执行三次操作，成本为 <code>3 + 4 + 5 = 12</code>。此时资源增加到 <code>3 + 4 + 4 + 4 = 15</code>，足以处理 <code>nums[3]</code>。</li>
	<li>因此，总成本为 <code>3 + 12 = 15</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4], k = 10</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>初始的 10 单位资源足以处理所有元素，无需执行任何操作。因此，所需总成本为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 第 $i$ 次操作代价为 $i$，总成本是三角形数，故最小化操作次数即可。资源每次操作增加 $k$，处理 $x$ 时若当前资源不足，需补 $\lceil(x-\textit{cur})/k\rceil$ 次。
>
> 从左到右维护 $\textit{cur}$ 与次数 $\textit{cnt}$，不足则先补再扣除 $x$。最后对 $\textit{cnt}$ 求 $\textit{cnt}(\textit{cnt}+1)/2$ 并取模。
>
> $n\le 10^5$，一次线性模拟。

第 $i$ 次操作的成本为 $i$，因此若一共执行了 $\textit{cnt}$ 次操作，总成本即为 $1 + 2 + \cdots + \textit{cnt} = \dfrac{\textit{cnt}(\textit{cnt}+1)}{2}$。最小化总成本等价于最小化操作次数。

从左到右模拟处理过程，维护当前可用资源 $\textit{cur}$（初始为 $k$）以及已执行的操作次数 $\textit{cnt}$。处理元素 $x$ 时：

- 若 $\textit{cur} \ge x$，直接扣除 $x$；
- 否则需要再执行 $m = \left\lceil\dfrac{x - \textit{cur}}{k}\right\rceil$ 次操作，使资源增加 $m \times k$，再扣除 $x$。

遍历结束后，对 $\textit{cnt}$ 求三角形数并取模即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The $i$-th operation costs $i$, so the total is triangular and it suffices to minimize the operation count. Each operation adds $k$ resource; when $x$ exceeds $\textit{cur}$ we need $\lceil(x-\textit{cur})/k\rceil$ more operations.
>
> Walk left to right maintaining $\textit{cur}$ and $\textit{cnt}$, topping up before subtracting $x$. Finally form $\textit{cnt}(\textit{cnt}+1)/2$ modulo $10^9+7$.
>
> $n\le 10^5$, so one linear simulation suffices.

The $i$-th operation costs $i$, so if we perform $\textit{cnt}$ operations in total, the total cost is $1 + 2 + \cdots + \textit{cnt} = \dfrac{\textit{cnt}(\textit{cnt}+1)}{2}$. Minimizing the total cost is equivalent to minimizing the number of operations.

Simulate the process from left to right. Maintain the current available resources $\textit{cur}$ (initially $k$) and the number of operations performed $\textit{cnt}$. When processing an element $x$:

- If $\textit{cur} \ge x$, simply subtract $x$;
- Otherwise, perform $m = \left\lceil\dfrac{x - \textit{cur}}{k}\right\rceil$ more operations to increase resources by $m \times k$, then subtract $x$.

After the traversal, compute the triangular number of $\textit{cnt}$ and take the result modulo $10^9 + 7$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与单次增量 k"]) --> A["初始化当前资源 cur=k 与总操作数 cnt=0"]
    A --> B["遍历每个元素需求 x"]
    B --> C{"当前资源 cur 是否小于 x?"}
    C -->|"是"| D["补齐所需次数 m = ⌈(x - cur) / k⌉ 并累加 cnt"]
    C -->|"否"| E["直接消耗资源 cur -= x"]
    D --> E
    E --> B
    B -->|"遍历完成"| Z(["返回三角数 cnt*(cnt+1)/2 取模"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3987 Minimum Total Cost to Process All Elements.js](./3987%20Minimum%20Total%20Cost%20to%20Process%20All%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-total-cost-to-process-all-elements/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function minimumCost(nums, k) {
    const MOD = 1000000007n;
    let cnt = 0n;
    let cur = BigInt(k);
    const K = BigInt(k);
    for (const x of nums){
        const diff = BigInt(x) - cur;
        if (diff > 0n) {
            const m = (diff + K - 1n) / K;
            cur += m * K;
            cnt += m;
        }
        cur -= BigInt(x);
    }
    cnt %= MOD;
    return Number((cnt + 1n) * cnt / 2n % MOD);
}
```

### Go

> 源码：[3987 Minimum Total Cost to Process All Elements.go](./3987%20Minimum%20Total%20Cost%20to%20Process%20All%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/minimum-total-cost-to-process-all-elements/description/

func minimumCost(nums []int, k int) int {
	const mod int64 = 1_000_000_007
	var cnt int64
	cur := int64(k)

	for _, x := range nums {
		diff := int64(x) - cur
		if diff > 0 {
			m := (diff + int64(k) - 1) / int64(k)
			cur += m * int64(k)
			cnt += m
		}
		cur -= int64(x)
	}

	cnt %= mod
	return int((cnt + 1) * cnt / 2 % mod)
}
```

### Rust

> 源码：[3987 Minimum Total Cost to Process All Elements.rs](./3987%20Minimum%20Total%20Cost%20to%20Process%20All%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-total-cost-to-process-all-elements/description/

impl Solution {
    pub fn minimum_cost(nums: Vec<i32>, k: i32) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let k = k as i64;
        let mut cnt = 0i64;
        let mut cur = k;

        for &x in &nums {
            let x = x as i64;
            let diff = x - cur;
            if diff > 0 {
                let m = (diff + k - 1) / k;
                cur += m * k;
                cnt += m;
            }
            cur -= x;
        }

        cnt %= MOD;
        ((cnt + 1) * cnt / 2 % MOD) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3987](https://leetcode.cn/problems/minimum-total-cost-to-process-all-elements/description/) · [LeetCode #3987](https://leetcode.com/problems/minimum-total-cost-to-process-all-elements/description/)。
