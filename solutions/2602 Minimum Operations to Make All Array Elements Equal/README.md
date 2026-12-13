# [2602. 使数组元素全部相等的最少操作次数 (Minimum Operations to Make All Array Elements Equal)](https://leetcode.cn/problems/minimum-operations-to-make-all-array-elements-equal/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`前缀和`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-all-array-elements-equal/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-all-array-elements-equal/description/) | 源码：[JavaScript](./2602%20Minimum%20Operations%20to%20Make%20All%20Array%20Elements%20Equal.js) · [Go](./2602%20Minimum%20Operations%20to%20Make%20All%20Array%20Elements%20Equal.go) · [Rust](./2602%20Minimum%20Operations%20to%20Make%20All%20Array%20Elements%20Equal.rs)

## 题目描述

<p>给你一个正整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>同时给你一个长度为 <code>m</code>&nbsp;的整数数组&nbsp;<code>queries</code>&nbsp;。第 <code>i</code>&nbsp;个查询中，你需要将 <code>nums</code>&nbsp;中所有元素变成&nbsp;<code>queries[i]</code>&nbsp;。你可以执行以下操作&nbsp;<strong>任意</strong>&nbsp;次：</p>

<ul>
	<li>将数组里一个元素&nbsp;<strong>增大</strong>&nbsp;或者&nbsp;<strong>减小</strong>&nbsp;<code>1</code>&nbsp;。</li>
</ul>

<p>请你返回一个长度为 <code>m</code>&nbsp;的数组<em>&nbsp;</em><code>answer</code>&nbsp;，其中<em>&nbsp;</em><code>answer[i]</code>是将&nbsp;<code>nums</code>&nbsp;中所有元素变成&nbsp;<code>queries[i]</code>&nbsp;的&nbsp;<strong>最少</strong>&nbsp;操作次数。</p>

<p><strong>注意</strong>，每次查询后，数组变回最开始的值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [3,1,6,8], queries = [1,5]
<b>输出：</b>[14,10]
<b>解释：</b>第一个查询，我们可以执行以下操作：
- 将 nums[0] 减小 2 次，nums = [1,1,6,8] 。
- 将 nums[2] 减小 5 次，nums = [1,1,1,8] 。
- 将 nums[3] 减小 7 次，nums = [1,1,1,1] 。
第一个查询的总操作次数为 2 + 5 + 7 = 14 。
第二个查询，我们可以执行以下操作：
- 将 nums[0] 增大 2 次，nums = [5,1,6,8] 。
- 将 nums[1] 增大 4 次，nums = [5,5,6,8] 。
- 将 nums[2] 减小 1 次，nums = [5,5,5,8] 。
- 将 nums[3] 减小 3 次，nums = [5,5,5,5] 。
第二个查询的总操作次数为 2 + 4 + 1 + 3 = 10 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [2,9,6,3], queries = [10]
<b>输出：</b>[20]
<b>解释：</b>我们可以将数组中所有元素都增大到 10 ，总操作次数为 8 + 1 + 4 + 7 = 20 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>m == queries.length</code></li>
	<li><code>1 &lt;= n, m &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], queries[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 前缀和 + 二分查找

> **思考**
>
> 每次查询要把全体元素改成同一个目标 $x$，一次操作增减 $1$。若对每个查询线性扫一遍 $\textit{nums}$， $n,q \le 10^5$，总时间 $O(nq)$ 不可接受。
>
> 元素之间互不影响，操作次数等于 $\sum |\textit{nums}_i-x|$。排序后， $x$ 将数组分成小于 $x$ 与大于 $x$ 两段，两段的绝对偏差均可由前缀和在 $O(1)$ 内算出。
>
> 因此先排序并做前缀和，再对每个 $x$ 二分出分界下标，分别累计抬升与压低的代价。

我们先将数组 $\textit{nums}$ 进行排序，并计算出长度为 $n+1$ 的前缀和数组 $s$，其中 $s[i]$ 表示数组 $\textit{nums}$ 中前 $i$ 个元素的和。

接下来，遍历每个查询 $\textit{queries}[i]$，我们需要将所有大于 $\textit{queries}[i]$ 的元素减小到 $\textit{queries}[i]$，将所有小于 $\textit{queries}[i]$ 的元素增大到 $\textit{queries}[i]$。

我们可以通过二分查找找到数组 $\textit{nums}$ 中第一个大于 $\textit{queries}[i]$ 的元素的下标 $i$，则有 $n-i$ 个元素需要减小到 $\textit{queries}[i]$，这些元素的和为 $s[n]-s[i]$，这些元素的和需要减去 $n-i$ 个 $\textit{queries}[i]$，因此，这些元素减小到 $\textit{queries}[i]$ 的总操作次数为 $s[n]-s[i]-(n-i)\times \textit{queries}[i]$。

同理，我们可以找到数组 $\textit{nums}$ 中第一个大于等于 $\textit{queries}[i]$ 的元素的下标 $i$，则有 $i$ 个元素需要增大到 $\textit{queries}[i]$，这些元素的和为 $s[i]$，因此，这些元素增大到 $\textit{queries}[i]$ 的总操作次数为 $\textit{queries}[i]\times i-s[i]$。

最后，将这两个总操作次数相加，即为将数组 $\textit{nums}$ 中所有元素变成 $\textit{queries}[i]$ 的最少操作次数，即 $\textit{ans}[i]=s[n]-s[i]-(n-i)\times \textit{queries}[i]+\textit{queries}[i]\times i-s[i]$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: sort + prefix sum + binary search

> **Thinking**
>
> Each query turns every element into the same target $x$, one increment or decrement per operation. Scanning $\textit{nums}$ per query is $O(nq)$ and fails for $n,q \le 10^5$.
>
> Elements do not interact: the cost is $\sum |\textit{nums}_i-x|$. After sorting, $x$ splits the array into values below and above $x$, and both absolute deviations follow from a prefix sum in $O(1)$.
>
> We therefore sort, build the prefix sums, and for each $x$ binary-search the split index to accumulate the raise and lower costs.

First, we sort the array $\textit{nums}$ and calculate the prefix sum array $s$ with a length of $n+1$, where $s[i]$ represents the sum of the first $i$ elements in the array $\textit{nums}$.

Then, we traverse each query $\textit{queries}[i]$, we need to reduce all elements greater than $\textit{queries}[i]$ to $\textit{queries}[i]$, and increase all elements less than $\textit{queries}[i]$ to $\textit{queries}[i]$.

We can use binary search to find the index $i$ of the first element in the array $\textit{nums}$ that is greater than $\textit{queries}[i]$. There are $n-i$ elements that need to be reduced to $\textit{queries}[i]$, and the sum of these elements is $s[n]-s[i]$. These elements need to be reduced by $n-i$ $\textit{queries}[i]$, so the total number of operations to reduce these elements to $\textit{queries}[i]$ is $s[n]-s[i]-(n-i)\times \textit{queries}[i]$.

Similarly, we can find the index $i$ of the first element in the array $\textit{nums}$ that is greater than or equal to $\textit{queries}[i]$. There are $i$ elements that need to be increased to $\textit{queries}[i]$, and the sum of these elements is $s[i]$. Therefore, the total number of operations to increase these elements to $\textit{queries}[i]$ is $\textit{queries}[i]\times i-s[i]$.

Finally, add these two total operation counts together to get the minimum number of operations to change all elements in the array $\textit{nums}$ to $\textit{queries}[i]$, that is, $\textit{ans}[i]=s[n]-s[i]-(n-i)\times \textit{queries}[i]+\textit{queries}[i]\times i-s[i]$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 queries"]) --> A["对 nums 升序排序并构造前缀和 s"]
    A --> B["遍历每个查询目标 x"]
    B --> C["二分查找首个 ≥ x 的分界下标 idx"]
    C --> D["左侧增量为 x × idx - s[idx]"]
    D --> E["右侧减量为 (s[n]-s[idx]) - x × (n-idx)"]
    E --> F["两段偏差相加写入答案数组"]
    F -->|"还有查询"| B
    F -->|"全部处理"| Z(["返回答案数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2602 Minimum Operations to Make All Array Elements Equal.js](./2602%20Minimum%20Operations%20to%20Make%20All%20Array%20Elements%20Equal.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-all-array-elements-equal/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @return {number[]}
 */
function minOperations(nums, queries) {
    nums.sort((a, b)=>a - b);
    const n = nums.length;
    const s = new Array(n + 1).fill(0);
    for(let i = 0; i < n; ++i){
        s[i + 1] = s[i] + nums[i];
    }
    const search = (x)=>{
        let l = 0;
        let r = n;
        while(l < r){
            const mid = l + r >> 1;
            if (nums[mid] >= x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    const ans = [];
    for (const x of queries){
        const i = search(x + 1);
        let t = s[n] - s[i] - (n - i) * x;
        const j = search(x);
        t += x * j - s[j];
        ans.push(t);
    }
    return ans;
}
```

### Go

> 源码：[2602 Minimum Operations to Make All Array Elements Equal.go](./2602%20Minimum%20Operations%20to%20Make%20All%20Array%20Elements%20Equal.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-all-array-elements-equal/description/

func minOperations(nums []int, queries []int) (ans []int64) {
	sort.Ints(nums)
	n := len(nums)
	s := make([]int, n+1)
	for i, x := range nums {
		s[i+1] = s[i] + x
	}
	for _, x := range queries {
		i := sort.SearchInts(nums, x+1)
		t := s[n] - s[i] - (n-i)*x
		i = sort.SearchInts(nums, x)
		t += x*i - s[i]
		ans = append(ans, int64(t))
	}
	return
}
```

### Rust

> 源码：[2602 Minimum Operations to Make All Array Elements Equal.rs](./2602%20Minimum%20Operations%20to%20Make%20All%20Array%20Elements%20Equal.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-all-array-elements-equal/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>, queries: Vec<i32>) -> Vec<i64> {
        let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let n = nums.len() as u64;

        nums.sort_unstable();

        let mut sum = 0;

        let sums = nums
            .iter()
            .map(|&num| {
                sum += u64::from(num);

                sum
            })
            .collect::<Box<_>>();

        queries
            .into_iter()
            .map(|query| {
                let query = u64::from(query.cast_unsigned());
                let index = nums.partition_point(|&num| num < query as u32);
                let left_sum = sums.get(index.wrapping_sub(1)).copied().unwrap_or(0);
                let index = index as u64;
                let left_operations = query * index - left_sum;
                let right_sum = sum - left_sum;
                let right_operations = right_sum - query * (n - index);

                (left_operations + right_operations) as _
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2602](https://leetcode.cn/problems/minimum-operations-to-make-all-array-elements-equal/description/) · [LeetCode #2602](https://leetcode.com/problems/minimum-operations-to-make-all-array-elements-equal/description/)。
