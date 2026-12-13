# [3584. 子序列首尾元素的最大乘积 (Maximum Product of First and Last Elements of a Subsequence)](https://leetcode.cn/problems/maximum-product-of-first-and-last-elements-of-a-subsequence/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-product-of-first-and-last-elements-of-a-subsequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-product-of-first-and-last-elements-of-a-subsequence/description/) | 源码：[JavaScript](./3584%20Maximum%20Product%20of%20First%20and%20Last%20Elements%20of%20a%20Subsequence.js) · [Go](./3584%20Maximum%20Product%20of%20First%20and%20Last%20Elements%20of%20a%20Subsequence.go) · [Rust](./3584%20Maximum%20Product%20of%20First%20and%20Last%20Elements%20of%20a%20Subsequence.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>m</code>。</p>

<p>返回任意大小为 <code>m</code> 的 <strong>子序列</strong> 中首尾元素乘积的<strong>最大值</strong>。</p>

<p><strong>子序列&nbsp;</strong>是可以通过删除原数组中的一些元素（或不删除任何元素），且不改变剩余元素顺序而得到的数组。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-1,-9,2,3,-2,-3,1], m = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">81</span></p>

<p><strong>解释：</strong></p>

<p>子序列 <code>[-9]</code> 的首尾元素乘积最大：<code>-9 * -9 = 81</code>。因此，答案是 81。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,3,-5,5,6,-4], m = 3</span></p>

<p><strong>输出：</strong> <span class="example-io">20</span></p>

<p><strong>解释：</strong></p>

<p>子序列 <code>[-5, 6, -4]</code> 的首尾元素乘积最大。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,-1,2,-6,5,2,-5,7], m = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">35</span></p>

<p><strong>解释：</strong></p>

<p>子序列 <code>[5, 7]</code> 的首尾元素乘积最大。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= m &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 维护前缀最值

> **思考**
>
> 长为 $m$ 的子序列，乘积是首尾两元素之积。枚举右端 $i$，左端只能在 $i-m+1$ 及更左，乘积的极值由该前缀的最小、最大决定。
>
> 扫描时把 $\textit{nums}[i-m+1]$ 纳入前缀最值，再用当前 $x$ 乘 $mi$、 $mx$ 更新答案。负数使最小与最大都可能最优。

我们可以枚举子序列的最后一个元素，假设它是 $\textit{nums}[i]$，那么子序列的第一个元素可以是 $\textit{nums}[j]$，其中 $j \leq i - m + 1$。因此，我们用两个变量 $mi$ 和 $mx$ 分别维护前缀最小值和最大值，遍历到 $\textit{nums}[i]$ 时，更新 $mi$ 和 $mx$，然后计算 $\textit{nums}[i]$ 和 $mi$ 以及 $mx$ 的乘积，取最大值即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration + Maintaining Prefix Extremes

> **Thinking**
>
> A subsequence of length $m$ has product equal to its first times its last. Fix the right end $i$; the left end lies at or before $i-m+1$, so the extreme products use the prefix minimum and maximum.
>
> While scanning, fold $\textit{nums}[i-m+1]$ into those extrema and multiply the current $x$ by both. A negative value can make either extremum optimal.

We can enumerate the last element of the subsequence, assuming it is $\textit{nums}[i]$. Then the first element of the subsequence can be $\textit{nums}[j]$, where $j \leq i - m + 1$. Therefore, we use two variables $mi$ and $mx$ to maintain the prefix minimum and maximum values respectively. When traversing to $\textit{nums}[i]$, we update $mi$ and $mx$, then calculate the products of $\textit{nums}[i]$ with $mi$ and $mx$, taking the maximum value.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与长度 m"]) --> A["初始化前缀最值 mi, mx 与答案 ans"]
    A --> B["从 i = m - 1 向右枚举子序列尾元素 x"]
    B --> C["将 nums[i - m + 1] 纳入前缀 mi 与 mx"]
    C --> D["计算 x * mi 与 x * mx 更新最大值 ans"]
    D --> E{"i 到达数组末尾?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3584 Maximum Product of First and Last Elements of a Subsequence.js](./3584%20Maximum%20Product%20of%20First%20and%20Last%20Elements%20of%20a%20Subsequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-product-of-first-and-last-elements-of-a-subsequence/description/
 */

/**
 * @param {number[]} nums
 * @param {number} m
 * @return {number}
 */
function maximumProduct(nums, m) {
    let ans = Number.MIN_SAFE_INTEGER;
    let mx = Number.MIN_SAFE_INTEGER;
    let mi = Number.MAX_SAFE_INTEGER;
    for(let i = m - 1; i < nums.length; i++){
        const x = nums[i];
        const y = nums[i - m + 1];
        mi = Math.min(mi, y);
        mx = Math.max(mx, y);
        ans = Math.max(ans, x * mi, x * mx);
    }
    return ans;
}
```

### Go

> 源码：[3584 Maximum Product of First and Last Elements of a Subsequence.go](./3584%20Maximum%20Product%20of%20First%20and%20Last%20Elements%20of%20a%20Subsequence.go)

```go
// @desc see:https://leetcode.com/problems/maximum-product-of-first-and-last-elements-of-a-subsequence/description/

func maximumProduct(nums []int, m int) int64 {
	ans := int64(math.MinInt64)
	mx := math.MinInt32
	mi := math.MaxInt32

	for i := m - 1; i < len(nums); i++ {
		x := nums[i]
		y := nums[i-m+1]
		mi = min(mi, y)
		mx = max(mx, y)
		ans = max(ans, max(int64(x)*int64(mi), int64(x)*int64(mx)))
	}

	return ans
}
```

### Rust

> 源码：[3584 Maximum Product of First and Last Elements of a Subsequence.rs](./3584%20Maximum%20Product%20of%20First%20and%20Last%20Elements%20of%20a%20Subsequence.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-product-of-first-and-last-elements-of-a-subsequence/description/

impl Solution {
    pub fn maximum_product(nums: Vec<i32>, m: i32) -> i64 {
        let mut iter = nums
            .iter()
            .copied()
            .map(i64::from)
            .zip(nums[m.cast_unsigned() as usize - 1..].iter().copied().map(i64::from));

        let (left, right) = iter.next().unwrap();
        let mut min = left;
        let mut max = min;
        let mut result = if right < 0 { min } else { max } * right;

        iter.for_each(|(left, right)| {
            if left < min {
                min = left;
            } else if left > max {
                max = left;
            }

            result = result.max(right * if right < 0 { min } else { max });
        });

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3584](https://leetcode.cn/problems/maximum-product-of-first-and-last-elements-of-a-subsequence/description/) · [LeetCode #3584](https://leetcode.com/problems/maximum-product-of-first-and-last-elements-of-a-subsequence/description/)。
