# [3397. 执行操作后不同元素的最大数量 (Maximum Number of Distinct Elements After Operations)](https://leetcode.cn/problems/maximum-number-of-distinct-elements-after-operations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-distinct-elements-after-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-distinct-elements-after-operations/description/) | 源码：[JavaScript](./3397%20Maximum%20Number%20of%20Distinct%20Elements%20After%20Operations.js) · [Go](./3397%20Maximum%20Number%20of%20Distinct%20Elements%20After%20Operations.go) · [Rust](./3397%20Maximum%20Number%20of%20Distinct%20Elements%20After%20Operations.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>你可以对数组中的每个元素&nbsp;<strong>最多</strong> 执行 <strong>一次&nbsp;</strong>以下操作：</p>

<ul>
	<li>将一个在范围&nbsp;<code>[-k, k]</code> 内的整数加到该元素上。</li>
</ul>

<p>返回执行这些操作后，<code>nums</code> 中可能拥有的不同元素的&nbsp;<strong>最大&nbsp;</strong>数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,2,3,3,4], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<p>对前四个元素执行操作，<code>nums</code> 变为 <code>[-1, 0, 1, 2, 3, 4]</code>，可以获得 6 个不同的元素。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,4,4,4], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>对 <code>nums[0]</code> 加 -1，以及对 <code>nums[1]</code> 加 1，<code>nums</code> 变为 <code>[3, 5, 4, 4]</code>，可以获得 3 个不同的元素。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 每个 $x$ 可变成 $[x-k,x+k]$ 内任一整数，求最多能得到多少个不同值。 $n \le 10^5$，排序后从左往右贪心占最小还能用的整数。
>
> 已用最大值记为 $\textit{pre}$。当前 $x$ 取 $\min(x+k,\max(x-k,\textit{pre}+1))$，若仍大于 $\textit{pre}$ 则占用并计数。
>
> 先占较小值给后面更大的区间留下空位，因此必须先排序。

我们不妨对数组 $\textit{nums}$ 排序，然后从左到右考虑每个元素 $x$。

对于第一个元素，我们可以贪心地将其变为 $x - k$，这样可以使得 $x$ 尽可能小，给后续的元素留下更多的空间。我们用变量 $\textit{pre}$ 当前使用到的元素的最大值，初始化为负无穷大。

对于后续的元素 $x$，我们可以贪心地将其变为 $\min(x + k, \max(x - k, \textit{pre} + 1))$。这里的 $\max(x - k, \textit{pre} + 1)$ 表示我们尽可能地将 $x$ 变得更小，但不能小于 $\textit{pre} + 1$，如果存在该值，且小于 $x + k$，我们就可以将 $x$ 变为该值，不重复元素数加一，然后我们更新 $\textit{pre}$ 为该值。

遍历结束，我们就得到了不重复元素的最大数量。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> Each $x$ may become any integer in $[x-k,x+k]$; we want as many distinct results as possible. With $n \le 10^5$ we sort and greedily take the smallest still-available integer.
>
> $\textit{pre}$ is the last used value. $x$ becomes $\min(x+k,\max(x-k,\textit{pre}+1))$ and counts if that is still above $\textit{pre}$.
>
> Using smaller integers first leaves room for later, larger intervals, which is why we sort.

We can sort the array $\textit{nums}$ and then consider each element $x$ from left to right.

For the first element, we can greedily change it to $x - k$, making $x$ as small as possible to leave more space for subsequent elements. We use the variable $\textit{pre}$ to track the maximum value of the elements used so far, initialized to negative infinity.

For subsequent elements $x$, we can greedily change it to $\min(x + k, \max(x - k, \textit{pre} + 1))$. Here, $\max(x - k, \textit{pre} + 1)$ means we try to make $x$ as small as possible but not smaller than $\textit{pre} + 1$. If this value exists and is less than $x + k$, we can change $x$ to this value, increment the count of distinct elements, and update $\textit{pre}$ to this value.

After traversing the array, we obtain the maximum number of distinct elements.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与调整上限 k"]) --> A["将数组 nums 升序排序，设 pre = -∞"]
    A --> B["顺序遍历元素 x"]
    B --> C["计算最小可用值 cur = min(x+k, max(x-k, pre+1))"]
    C --> D{"cur 大于 pre?"}
    D -->|"是"| E["不同数计数 ans 加 1 并更新 pre = cur"]
    D -->|"否"| B
    E --> B
    B --> Z(["返回最大不同元素个数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3397 Maximum Number of Distinct Elements After Operations.js](./3397%20Maximum%20Number%20of%20Distinct%20Elements%20After%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-distinct-elements-after-operations/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maxDistinctElements(nums, k) {
    nums.sort((a, b)=>a - b);
    let [ans, pre] = [
        0,
        -Infinity
    ];
    for (const x of nums){
        const cur = Math.min(x + k, Math.max(x - k, pre + 1));
        if (cur > pre) {
            ++ans;
            pre = cur;
        }
    }
    return ans;
}
```

### Go

> 源码：[3397 Maximum Number of Distinct Elements After Operations.go](./3397%20Maximum%20Number%20of%20Distinct%20Elements%20After%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-distinct-elements-after-operations/description/

func maxDistinctElements(nums []int, k int) (ans int) {
	sort.Ints(nums)
	pre := math.MinInt32
	for _, x := range nums {
		cur := min(x+k, max(x-k, pre+1))
		if cur > pre {
			ans++
			pre = cur
		}
	}
	return
}
```

### Rust

> 源码：[3397 Maximum Number of Distinct Elements After Operations.rs](./3397%20Maximum%20Number%20of%20Distinct%20Elements%20After%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-distinct-elements-after-operations/description/

impl Solution {
    pub fn max_distinct_elements(mut nums: Vec<i32>, k: i32) -> i32 {
        nums.sort();
        let mut ans = 0;
        let mut pre = i32::MIN;

        for &x in &nums {
            let cur = (x + k).min((x - k).max(pre + 1));
            if cur > pre {
                ans += 1;
                pre = cur;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3397](https://leetcode.cn/problems/maximum-number-of-distinct-elements-after-operations/description/) · [LeetCode #3397](https://leetcode.com/problems/maximum-number-of-distinct-elements-after-operations/description/)。
