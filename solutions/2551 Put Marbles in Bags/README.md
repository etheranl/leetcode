# [2551. 将珠子放入背包中 (Put Marbles in Bags)](https://leetcode.cn/problems/put-marbles-in-bags/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/put-marbles-in-bags/description/) · [LeetCode 英文题面](https://leetcode.com/problems/put-marbles-in-bags/description/) | 源码：[JavaScript](./2551%20Put%20Marbles%20in%20Bags.js) · [Go](./2551%20Put%20Marbles%20in%20Bags.go) · [Rust](./2551%20Put%20Marbles%20in%20Bags.rs)

## 题目描述

<p>你有&nbsp;<code>k</code>&nbsp;个背包。给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>weights</code>&nbsp;，其中&nbsp;<code>weights[i]</code>&nbsp;是第&nbsp;<code>i</code>&nbsp;个珠子的重量。同时给你整数 <code>k</code>&nbsp;。</p>

<p>请你按照如下规则将所有的珠子放进&nbsp;<code>k</code>&nbsp;个背包。</p>

<ul>
	<li>没有背包是空的。</li>
	<li>如果第&nbsp;<code>i</code>&nbsp;个珠子和第&nbsp;<code>j</code>&nbsp;个珠子在同一个背包里，那么下标在&nbsp;<code>i</code>&nbsp;到&nbsp;<code>j</code>&nbsp;之间的所有珠子都必须在这同一个背包中。</li>
	<li>如果一个背包有下标从&nbsp;<code>i</code>&nbsp;到&nbsp;<code>j</code>&nbsp;的所有珠子，那么这个背包的价格是&nbsp;<code>weights[i] + weights[j]</code>&nbsp;。</li>
</ul>

<p>一个珠子分配方案的 <strong>分数</strong>&nbsp;是所有 <code>k</code>&nbsp;个背包的价格之和。</p>

<p>请你返回所有分配方案中，<strong>最大分数</strong>&nbsp;与 <strong>最小分数</strong>&nbsp;的 <strong>差值</strong>&nbsp;为多少。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>weights = [1,3,5,1], k = 2
<b>输出：</b>4
<b>解释：</b>
分配方案 [1],[3,5,1] 得到最小得分 (1+1) + (3+1) = 6 。
分配方案 [1,3],[5,1] 得到最大得分 (1+3) + (5+1) = 10 。
所以差值为 10 - 6 = 4 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>weights = [1, 3], k = 2
<b>输出：</b>0
<b>解释：</b>唯一的分配方案为 [1],[3] 。
最大最小得分相等，所以返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= weights.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= weights[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：问题转化 + 排序

> **思考**
>
> 把大理石按顺序分成 $k$ 段，一段代价是两端重量之和，求最大总分与最小总分之差。首尾两颗始终计入，中间每切一刀在相邻对 $w_i+w_{i+1}$ 上加一次。
>
> 因此切点互不影响。把所有相邻和排序，最大的 $k-1$ 个之和减去最小的 $k-1$ 个之和即为两端固定贡献抵消后的差值。

我们可以将问题转化为：将数组 `weights` 分成 $k$ 个连续的子数组，也就是说，我们要找到 $k-1$ 个分割点，每个分割点的价格是分割点左右两个元素的和，求最大的 $k-1$ 个分割点的价格之和与最小的 $k-1$ 个分割点的价格之和的差值，即为答案。

因此，我们可以处理数组 `weights`，将其转化为一个长度为 $n-1$ 的数组 `arr`，其中 `arr[i] = weights[i] + weights[i+1]`，然后对数组 `arr` 进行排序，最后求出最大的 $k-1$ 个分割点的价格之和与最小的 $k-1$ 个分割点的价格之和的差值即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{weights}$ 的长度。

## Solution Explanation (English)

### Solution 1: Problem Transformation + Sorting

> **Thinking**
>
> Split the marble sequence into $k$ contiguous bags; a bag costs the sum of its endpoints. We want max score minus min score. The first and last weights are always counted; each cut adds a pair $w_i+w_{i+1}$.
>
> Cuts do not interact. Sort all adjacent sums; the difference between the $k-1$ largest and the $k-1$ smallest is the answer after the shared endpoints cancel.

We can transform the problem into: dividing the array `weights` into $k$ consecutive subarrays, that is, we need to find $k-1$ splitting points, each splitting point's cost is the sum of the elements on the left and right of the splitting point. The difference between the sum of the costs of the largest $k-1$ splitting points and the smallest $k-1$ splitting points is the answer.

Therefore, we can process the array `weights` and transform it into an array `arr` of length $n-1$, where `arr[i] = weights[i] + weights[i+1]`. Then we sort the array `arr`, and finally calculate the difference between the sum of the costs of the largest $k-1$ splitting points and the smallest $k-1$ splitting points.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{weights}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入重量数组 weights 与背包数 k"]) --> A["构造相邻重量和 arr[i] = w[i] + w[i+1]"]
    A --> B["对相邻和数组 arr 升序排序"]
    B --> C["取最大 k-1 项之和减去最小 k-1 项之和"]
    C --> D["首尾两端固定权重在差值中自动相消"]
    D --> Z(["返回最大得分与最小得分之差"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2551 Put Marbles in Bags.js](./2551%20Put%20Marbles%20in%20Bags.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/put-marbles-in-bags/description/
 */

/**
 * @param {number[]} weights
 * @param {number} k
 * @return {number}
 */
function putMarbles(weights, k) {
    const n = weights.length;
    const arr = [];
    for(let i = 0; i < n - 1; ++i){
        arr.push(weights[i] + weights[i + 1]);
    }
    arr.sort((a, b)=>a - b);
    let ans = 0;
    for(let i = 0; i < k - 1; ++i){
        ans += arr[n - i - 2] - arr[i];
    }
    return ans;
}
```

### Go

> 源码：[2551 Put Marbles in Bags.go](./2551%20Put%20Marbles%20in%20Bags.go)

```go
// @desc see:https://leetcode.com/problems/put-marbles-in-bags/description/

func putMarbles(weights []int, k int) (ans int64) {
	n := len(weights)
	arr := make([]int, n-1)
	for i, w := range weights[:n-1] {
		arr[i] = w + weights[i+1]
	}
	sort.Ints(arr)
	for i := 0; i < k-1; i++ {
		ans += int64(arr[n-2-i] - arr[i])
	}
	return
}
```

### Rust

> 源码：[2551 Put Marbles in Bags.rs](./2551%20Put%20Marbles%20in%20Bags.rs)

```rust
// @desc see:https://leetcode.com/problems/put-marbles-in-bags/description/

impl Solution {
    pub fn put_marbles(weights: Vec<i32>, k: i32) -> i64 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2551](https://leetcode.cn/problems/put-marbles-in-bags/description/) · [LeetCode #2551](https://leetcode.com/problems/put-marbles-in-bags/description/)。
