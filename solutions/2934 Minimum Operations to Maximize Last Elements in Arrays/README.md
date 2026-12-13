# [2934. 最大化数组末位元素的最少操作次数 (Minimum Operations to Maximize Last Elements in Arrays)](https://leetcode.cn/problems/minimum-operations-to-maximize-last-elements-in-arrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-maximize-last-elements-in-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-maximize-last-elements-in-arrays/description/) | 源码：[JavaScript](./2934%20Minimum%20Operations%20to%20Maximize%20Last%20Elements%20in%20Arrays.js) · [Go](./2934%20Minimum%20Operations%20to%20Maximize%20Last%20Elements%20in%20Arrays.go) · [Rust](./2934%20Minimum%20Operations%20to%20Maximize%20Last%20Elements%20in%20Arrays.rs)

## 题目描述

<p>给你两个下标从 <strong>0</strong> 开始的整数数组 <code>nums1</code> 和 <code>nums2</code> ，这两个数组的长度都是 <code>n</code> 。</p>

<p>你可以执行一系列<strong> 操作（可能不执行）</strong>。</p>

<p>在每次操作中，你可以选择一个在范围 <code>[0, n - 1]</code> 内的下标 <code>i</code> ，并交换 <code>nums1[i]</code> 和 <code>nums2[i]</code> 的值。</p>

<p>你的任务是找到满足以下条件所需的 <strong>最小</strong> 操作次数：</p>

<ul>
	<li><code>nums1[n - 1]</code> 等于 <code>nums1</code> 中所有元素的 <strong>最大值</strong> ，即 <code>nums1[n - 1] = max(nums1[0], nums1[1], ..., nums1[n - 1])</code> 。</li>
	<li><code>nums2[n - 1]</code> 等于 <code>nums2</code> 中所有元素的 <strong>最大值</strong> ，即 <code>nums2[n - 1] = max(nums2[0], nums2[1], ..., nums2[n - 1])</code> 。</li>
</ul>

<p>以整数形式，表示并返回满足上述 <strong>全部</strong> 条件所需的 <strong>最小</strong> 操作次数，如果无法同时满足两个条件，则返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,2,7]，nums2 = [4,5,3]
<strong>输出：</strong>1
<strong>解释：</strong>在这个示例中，可以选择下标 i = 2 执行一次操作。
交换 nums1[2] 和 nums2[2] 的值，nums1 变为 [1,2,3] ，nums2 变为 [4,5,7] 。
同时满足两个条件。
可以证明，需要执行的最小操作次数为 1 。
因此，答案是 1 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [2,3,4,5,9]，nums2 = [8,8,4,4,4]
<strong>输出：</strong>2
<strong>解释：</strong>在这个示例中，可以执行以下操作：
首先，选择下标 i = 4 执行操作。
交换 nums1[4] 和 nums2[4] 的值，nums1 变为 [2,3,4,5,4] ，nums2 变为 [8,8,4,4,9] 。
然后，选择下标 i = 3 执行操作。
交换 nums1[3] 和 nums2[3] 的值，nums1 变为 [2,3,4,4,4] ，nums2 变为 [8,8,4,5,9] 。
同时满足两个条件。 
可以证明，需要执行的最小操作次数为 2 。 
因此，答案是 2 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [1,5,4]，nums2 = [2,5,3]
<strong>输出：</strong>-1
<strong>解释：</strong>在这个示例中，无法同时满足两个条件。
因此，答案是 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums1.length == nums2.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums1[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= nums2[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：分情况讨论 + 贪心

> **思考**
>
> 最终要 $\textit{nums1}$ 的最大值在末尾、 $\textit{nums2}$ 的最大值在末尾，且只能交换同下标。末尾一对要么保持、要么交换一次，两种终态决定了前面每一对应当如何摆放。
>
> 函数 $f(x,y)$ 假定末尾已是 $(x,y)$，对前 $n-1$ 对：已满足则不动，对调后才满足则交换，否则无解。答案在「不换末尾」与「换末尾再加 $1$」中取可行的较小值。

我们可以分成两种情况讨论：

1. 不交换 $\textit{nums1}[n - 1]$ 和 $\textit{nums2}[n - 1]$ 的值
1. 交换 $\textit{nums1}[n - 1]$ 和 $\textit{nums2}[n - 1]$ 的值

对于每一种情况，我们记数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的最后一个值分别为 $x$ 和 $y$。然后遍历数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的前 $n - 1$ 个值，用一个变量 $\textit{cnt}$ 记录交换次数。如果 $\textit{nums1}[i] \leq x$ 且 $\textit{nums2}[i] \leq y$，则不需要交换，否则如果 $\textit{nums1}[i] \leq y$ 且 $\textit{nums2}[i] \leq x$，则需要交换，否则无法同时满足两个条件，返回 $-1$。最后返回 $\textit{cnt}$ 即可。

我们记两种情况的交换次数分别为 $a$ 和 $b$，如果 $a + b = -2$，则无法同时满足两个条件，返回 $-1$，否则返回 $\min(a, b + 1)$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Case Discussion + Greedy

> **Thinking**
>
> The maxima of $\textit{nums1}$ and $\textit{nums2}$ must sit at the ends, and only same-index swaps are allowed. The last pair is either left or swapped once; that choice fixes how every earlier pair must be oriented.
>
> $f(x,y)$ assumes the ends are $(x,y)$. Each previous pair stays, swaps, or is impossible. The answer is the better of “do not swap the ends” and “swap them and add one”.

We can discuss two cases:

1. Do not swap the values of $\textit{nums1}[n - 1]$ and $\textit{nums2}[n - 1]$
2. Swap the values of $\textit{nums1}[n - 1]$ and $\textit{nums2}[n - 1]$

For each case, we denote the last values of the arrays $\textit{nums1}$ and $\textit{nums2}$ as $x$ and $y$, respectively. Then we traverse the first $n - 1$ values of the arrays $\textit{nums1}$ and $\textit{nums2}$, and use a variable $\textit{cnt}$ to record the number of swaps. If $\textit{nums1}[i] \leq x$ and $\textit{nums2}[i] \leq y$, then no swap is needed. Otherwise, if $\textit{nums1}[i] \leq y$ and $\textit{nums2}[i] \leq x$, then a swap is needed. If neither condition is met, return $-1$. Finally, return $\textit{cnt}$.

We denote the number of swaps in the two cases as $a$ and $b$, respectively. If $a + b = -2$, then it is impossible to satisfy both conditions, so return $-1$. Otherwise, return $\min(a, b + 1)$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums1 与 nums2"]) --> A["定义 f(x, y) 算固定末位最少交换次数"]
    A --> B["分别计算不换末位与交换末位加 1 的代价"]
    B --> C["f 内检查前 n-1 对: 已满足跳过否则判对调"]
    C --> D{"两种方案均无解 (-1)?"}
    D -->|"是"| Z1(["返回无解 -1"])
    D -->|"否"| Z2(["返回可行的较小交换次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2934 Minimum Operations to Maximize Last Elements in Arrays.js](./2934%20Minimum%20Operations%20to%20Maximize%20Last%20Elements%20in%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-maximize-last-elements-in-arrays/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function minOperations(nums1, nums2) {
    const n = nums1.length;
    const f = (x, y)=>{
        let cnt = 0;
        for(let i = 0; i < n - 1; ++i){
            if (nums1[i] <= x && nums2[i] <= y) {
                continue;
            }
            if (!(nums1[i] <= y && nums2[i] <= x)) {
                return -1;
            }
            ++cnt;
        }
        return cnt;
    };
    const a = f(nums1.at(-1), nums2.at(-1));
    const b = f(nums2.at(-1), nums1.at(-1));
    return a + b === -2 ? -1 : Math.min(a, b + 1);
}
```

### Go

> 源码：[2934 Minimum Operations to Maximize Last Elements in Arrays.go](./2934%20Minimum%20Operations%20to%20Maximize%20Last%20Elements%20in%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-maximize-last-elements-in-arrays/description/

func minOperations(nums1 []int, nums2 []int) int {
	n := len(nums1)
	f := func(x, y int) (cnt int) {
		for i, a := range nums1[:n-1] {
			b := nums2[i]
			if a <= x && b <= y {
				continue
			}
			if !(a <= y && b <= x) {
				return -1
			}
			cnt++
		}
		return
	}
	a, b := f(nums1[n-1], nums2[n-1]), f(nums2[n-1], nums1[n-1])
	if a+b == -2 {
		return -1
	}
	return min(a, b+1)
}
```

### Rust

> 源码：[2934 Minimum Operations to Maximize Last Elements in Arrays.rs](./2934%20Minimum%20Operations%20to%20Maximize%20Last%20Elements%20in%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-maximize-last-elements-in-arrays/description/

impl Solution {
    pub fn min_operations(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let n = nums1.len();
        let count_swaps = |x: i32, y: i32| -> i32 {
            let mut cnt = 0;
            for i in 0..(n - 1) {
                let (a, b) = (nums1[i], nums2[i]);
                if a <= x && b <= y {
                    continue;
                }
                if !(a <= y && b <= x) {
                    return -1;
                }
                cnt += 1;
            }
            cnt
        };
        let a = count_swaps(nums1[n - 1], nums2[n - 1]);
        let b = count_swaps(nums2[n - 1], nums1[n - 1]);
        if a == -1 {
            -1
        } else {
            a.min(b + 1)
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2934](https://leetcode.cn/problems/minimum-operations-to-maximize-last-elements-in-arrays/description/) · [LeetCode #2934](https://leetcode.com/problems/minimum-operations-to-maximize-last-elements-in-arrays/description/)。
