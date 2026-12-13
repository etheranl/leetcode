# [3974. K 个元素的最大总和 (Maximum Total Sum of K Selected Elements)](https://leetcode.cn/problems/maximum-total-sum-of-k-selected-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-total-sum-of-k-selected-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-total-sum-of-k-selected-elements/description/) | 源码：[JavaScript](./3974%20Maximum%20Total%20Sum%20of%20K%20Selected%20Elements.js) · [Go](./3974%20Maximum%20Total%20Sum%20of%20K%20Selected%20Elements.go) · [Rust](./3974%20Maximum%20Total%20Sum%20of%20K%20Selected%20Elements.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>，以及两个整数 <code>k</code> 和 <code>mul</code>。</p>

<p>从 <code>nums</code> 中选出&nbsp;<strong>恰好</strong>&nbsp;<code>k</code> 个元素。你可以按照任意顺序逐个处理这些元素。</p>

<p>对于每个被选择的元素，都可以<strong>&nbsp;独立地</strong>&nbsp;选择以下两种操作之一：</p>

<ul>
	<li>将该元素的值&nbsp;<strong>加&nbsp;</strong>到总和中；或</li>
	<li>将该元素乘以 <code>mul</code> 的<strong>&nbsp;当前</strong>&nbsp;值，并将结果<strong>&nbsp;加</strong>&nbsp;到总和中。</li>
</ul>

<p>每处理一个被选择的元素后，无论选择哪种操作，<code>mul</code> 都会&nbsp;<strong>减少</strong> 1。<code>mul</code> 的当前值可能变为 0 或负数。</p>

<p>返回一个整数，表示可能得到的&nbsp;<strong>最大&nbsp;</strong>总和。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [6,1,2,9], k = 3, mul = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">26</span></p>

<p><strong>解释：</strong></p>

<p>一种最优方式如下：</p>

<ul>
	<li>一种最优选择是 <code>nums[3] = 9</code>、<code>nums[0] = 6</code> 和 <code>nums[2] = 2</code>。</li>
	<li>先处理 <code>nums[3] = 9</code>：选择乘法，因此贡献 <code>9 * 2 = 18</code>。此时，<code>mul</code> 变为 1。</li>
	<li>接着处理 <code>nums[0] = 6</code>：选择乘法，因此贡献 <code>6 * 1 = 6</code>。此时，<code>mul</code> 变为 0。</li>
	<li>最后处理 <code>nums[2] = 2</code>：选择直接相加，因此贡献 2。</li>
	<li>总和为 <code>18 + 6 + 2 = 26</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,7,5,2], k = 2, mul = 4</span></p>

<p><strong>输出：</strong> <span class="example-io">43</span></p>

<p><strong>解释：</strong></p>

<p>一种最优方式如下：</p>

<ul>
	<li>一种最优选择是 <code>nums[1] = 7</code> 和 <code>nums[2] = 5</code>。</li>
	<li>先处理 <code>nums[1] = 7</code>：选择乘法，因此贡献 <code>7 * 4 = 28</code>。此时，<code>mul</code> 变为 3。</li>
	<li>接着处理 <code>nums[2] = 5</code>：选择乘法，因此贡献 <code>5 * 3 = 15</code>。</li>
	<li>总和为 <code>28 + 15 = 43</code>。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,4], k = 1, mul = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>一种最优方式如下：</p>

<ul>
	<li>一种最优选择是 <code>nums[0] = 4</code>。</li>
	<li>处理 <code>nums[0] = 4</code>：选择乘法，因此贡献 <code>4 * 1 = 4</code>。</li>
	<li>总和为 4。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= nums.length</code></li>
	<li><code>1 &lt;= mul &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 每次选一个元素乘上当前 $\textit{mul}$ 再把 $\textit{mul}$ 减一，乘数序列是递减的。为使总和最大，较大的数组元素应匹配较大的乘数。
>
> 将 $\textit{nums}$ 排序后从大到小取 $k$ 个，第 $i$ 大乘 $\max(1,\textit{mul})$，然后 $\textit{mul}$ 减一。 $O(n \log n)$ 排序即可。

我们不妨对数组 $\textit{nums}$ 排序，然后从大到小依次选择 $k$ 个元素。对于当前第 $i$ 个元素，我们可以选择将其乘以 $\max(1, \textit{mul})$ 并加到总和中，然后 $\textit{mul}$ 减 $1$。最后返回总和即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> Each pick multiplies by the current $\textit{mul}$ and then decrements it, so multipliers decrease. Larger array values should meet larger multipliers.
>
> Sort $\textit{nums}$ and take the $k$ largest; the $i$-th of them multiplies $\max(1,\textit{mul})$ before $\textit{mul}$ drops by one. Sorting is $O(n \log n)$.

We can sort the array $\textit{nums}$ and then select the $k$ largest elements from the sorted array. For the $i$-th element, we can choose to multiply it by $\max(1, \textit{mul})$ and add it to the total sum, and then $\textit{mul}$ decreases by $1$. Finally, we return the total sum.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums、选择数 k 与乘数 mul"]) --> A["将数组 nums 升序排序"]
    A --> B["从最大元素向左连续选取 k 个元素"]
    B --> C["每轮取当前乘数 max(1, mul) 乘以元素并累加"]
    C --> D["令乘数 mul 减 1"]
    D --> B
    B -->|"选满 k 个"| Z(["返回最大总和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3974 Maximum Total Sum of K Selected Elements.js](./3974%20Maximum%20Total%20Sum%20of%20K%20Selected%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-total-sum-of-k-selected-elements/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} mul
 * @return {number}
 */
function maxSum(nums, k, mul) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    let ans = 0;
    for(let i = n - 1; i >= n - k; i--){
        const m = Math.max(1, mul);
        ans += nums[i] * m;
        mul--;
    }
    return ans;
}
```

### Go

> 源码：[3974 Maximum Total Sum of K Selected Elements.go](./3974%20Maximum%20Total%20Sum%20of%20K%20Selected%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/maximum-total-sum-of-k-selected-elements/description/

func maxSum(nums []int, k int, mul int) int64 {
    sort.Ints(nums)
    n := len(nums)
    var ans int64 = 0

    for i := n - 1; i >= n-k; i-- {
        m := max(1, mul)
        ans += int64(nums[i]) * int64(m)
        mul--
    }

    return ans
}
```

### Rust

> 源码：[3974 Maximum Total Sum of K Selected Elements.rs](./3974%20Maximum%20Total%20Sum%20of%20K%20Selected%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-total-sum-of-k-selected-elements/description/

impl Solution {
    pub fn max_sum(mut nums: Vec<i32>, k: i32, mut mul: i32) -> i64 {
        nums.sort_unstable();
        let n = nums.len();
        let k = k as usize;
        let mut ans = 0i64;
        for i in (n - k..n).rev() {
            let m = mul.max(1) as i64;
            ans += (nums[i] as i64) * m;
            mul -= 1;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3974](https://leetcode.cn/problems/maximum-total-sum-of-k-selected-elements/description/) · [LeetCode #3974](https://leetcode.com/problems/maximum-total-sum-of-k-selected-elements/description/)。
