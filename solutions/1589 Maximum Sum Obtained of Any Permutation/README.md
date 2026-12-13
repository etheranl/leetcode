# [1589. 所有排列中的最大和 (Maximum Sum Obtained of Any Permutation)](https://leetcode.cn/problems/maximum-sum-obtained-of-any-permutation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`前缀和`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-sum-obtained-of-any-permutation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-sum-obtained-of-any-permutation/description/) | 源码：[JavaScript](./1589%20Maximum%20Sum%20Obtained%20of%20Any%20Permutation.js) · [Go](./1589%20Maximum%20Sum%20Obtained%20of%20Any%20Permutation.go) · [Rust](./1589%20Maximum%20Sum%20Obtained%20of%20Any%20Permutation.rs)

## 题目描述

<p>有一个整数数组&nbsp;<code>nums</code>&nbsp;，和一个查询数组&nbsp;<code>requests</code>&nbsp;，其中&nbsp;<code>requests[i] = [start<sub>i</sub>, end<sub>i</sub>]</code>&nbsp;。第&nbsp;<code>i</code>&nbsp;个查询求&nbsp;<code>nums[start<sub>i</sub>] + nums[start<sub>i</sub> + 1] + ... + nums[end<sub>i</sub> - 1] + nums[end<sub>i</sub>]</code>&nbsp;的结果&nbsp;，<code>start<sub>i</sub></code> 和&nbsp;<code>end<sub>i</sub></code>&nbsp;数组索引都是 <strong>从 0 开始</strong> 的。</p>

<p>你可以任意排列 <code>nums</code>&nbsp;中的数字，请你返回所有查询结果之和的最大值。</p>

<p>由于答案可能会很大，请你将它对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3,4,5], requests = [[1,3],[0,1]]
<strong>输出：</strong>19
<strong>解释：</strong>一个可行的 nums 排列为 [2,1,3,4,5]，并有如下结果：
requests[0] -&gt; nums[1] + nums[2] + nums[3] = 1 + 3 + 4 = 8
requests[1] -&gt; nums[0] + nums[1] = 2 + 1 = 3
总和为：8 + 3 = 11。
一个总和更大的排列为 [3,5,4,2,1]，并有如下结果：
requests[0] -&gt; nums[1] + nums[2] + nums[3] = 5 + 4 + 2 = 11
requests[1] -&gt; nums[0] + nums[1] = 3 + 5  = 8
总和为： 11 + 8 = 19，这个方案是所有排列中查询之和最大的结果。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3,4,5,6], requests = [[0,1]]
<strong>输出：</strong>11
<strong>解释：</strong>一个总和最大的排列为 [6,5,4,3,2,1] ，查询和为 [11]。</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3,4,5,10], requests = [[0,2],[1,3],[1,1]]
<strong>输出：</strong>47
<strong>解释：</strong>一个和最大的排列为 [4,10,5,3,2,1] ，查询结果分别为 [19,18,10]。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i]&nbsp;&lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= requests.length &lt;=&nbsp;10<sup>5</sup></code></li>
	<li><code>requests[i].length == 2</code></li>
	<li><code>0 &lt;= start<sub>i</sub>&nbsp;&lt;= end<sub>i</sub>&nbsp;&lt;&nbsp;n</code></li>
</ul>

## 解题思路（中文）

### 方法一：差分数组 + 排序 + 贪心

> **思考**
>
> 可重排 $\textit{nums}$，使所有询问区间和的总和最大。 $n$ 与询问数达 $10^5$，不能对每个排列求一遍。一个下标被覆盖得越多，就应放越大的数。
>
> 差分数组在 $O(1)$ 内给 $[l,r]$ 加一，前缀和后得到每个下标的覆盖次数。将次数与 $\textit{nums}$ 同序排序后对应相乘再取模，即把最大的值配给最热的位置。

我们观察发现，对于一次查询操作，会返回该查询区间 $[l, r]$ 中的所有元素之和。而题目要求的是所有查询操作的结果之和的最大值，也即是说，我们要累计所有查询操作的结果，使得这些结果之和最大。因此，如果一个下标 $i$ 在查询操作中出现的次数越多，那么我们就应该赋给下标 $i$ 一个较大的值，这样才能使得所有查询操作的结果之和最大。

因此，我们可以用差分数组的思想，统计每个下标在查询操作中出现的次数，然后对这些次数从小到大进行排序，然后对数组 $\textit{nums}$ 也从小到大进行排序，这样就能保证每个下标 $i$ 在查询操作中出现的次数越多，该下标对应的值 $\textit{nums}[i]$ 就越大。接下来，我们只需要将这些下标对应的值 $\textit{nums}[i]$ 与其在查询操作中出现的次数相乘，然后累加起来，就是所有查询操作的结果之和的最大值。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Difference Array + Sorting + Greedy

> **Thinking**
>
> Permute $\textit{nums}$ to maximize the sum of all requested range sums. Both $n$ and the number of requests reach $10^5$. An index that is covered more often should receive a larger value.
>
> A difference array adds one to each $[l,r]$ in $O(1)$; a prefix sum then yields every index's coverage. Sorting coverages with $\textit{nums}$ and multiplying aligned pairs assigns the largest values to the hottest positions.

We observe that for a query operation, it returns the sum of all elements in the query interval $[l, r]$. The problem requires the maximum sum of the results of all query operations, which means we need to accumulate the results of all query operations to maximize the sum. Therefore, if an index $i$ appears more frequently in the query operations, we should assign a larger value to index $i$ to maximize the sum of the results of all query operations.

Therefore, we can use the idea of a difference array to count the number of times each index appears in the query operations, then sort these counts in ascending order, and also sort the array $\textit{nums}$ in ascending order. This ensures that the more frequently an index $i$ appears in the query operations, the larger the value $\textit{nums}[i]$ corresponding to that index will be. Next, we only need to multiply the values $\textit{nums}[i]$ corresponding to these indices by the number of times they appear in the query operations, and then sum them up to get the maximum sum of the results of all query operations.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入 nums 与查询区间 requests"]) --> A["差分数组 d 对每个 [l, r] 执行 d[l]++ 与 d[r+1]--"]
    A --> B["求 d 的前缀和得到各位置查询频次"]
    B --> C["将频次数组 d 与 nums 均升序排序"]
    C --> D["最大频次配最大元素，对应乘积求和取模 10^9+7"]
    D --> Z(["返回最大总和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1589 Maximum Sum Obtained of Any Permutation.js](./1589%20Maximum%20Sum%20Obtained%20of%20Any%20Permutation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-sum-obtained-of-any-permutation/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} requests
 * @return {number}
 */
function maxSumRangeQuery(nums, requests) {
    const n = nums.length;
    const d = new Array(n).fill(0);
    for (const [l, r] of requests){
        d[l]++;
        if (r + 1 < n) {
            d[r + 1]--;
        }
    }
    for(let i = 1; i < n; ++i){
        d[i] += d[i - 1];
    }
    nums.sort((a, b)=>a - b);
    d.sort((a, b)=>a - b);
    let ans = 0;
    const mod = 10 ** 9 + 7;
    for(let i = 0; i < n; ++i){
        ans = (ans + nums[i] * d[i]) % mod;
    }
    return ans;
}
```

### Go

> 源码：[1589 Maximum Sum Obtained of Any Permutation.go](./1589%20Maximum%20Sum%20Obtained%20of%20Any%20Permutation.go)

```go
// @desc see:https://leetcode.com/problems/maximum-sum-obtained-of-any-permutation/description/

func maxSumRangeQuery(nums []int, requests [][]int) (ans int) {
	n := len(nums)
	d := make([]int, n)
	for _, req := range requests {
		l, r := req[0], req[1]
		d[l]++
		if r+1 < n {
			d[r+1]--
		}
	}
	for i := 1; i < n; i++ {
		d[i] += d[i-1]
	}
	sort.Ints(nums)
	sort.Ints(d)
	const mod = 1e9 + 7
	for i, a := range nums {
		b := d[i]
		ans = (ans + a*b) % mod
	}
	return
}
```

### Rust

> 源码：[1589 Maximum Sum Obtained of Any Permutation.rs](./1589%20Maximum%20Sum%20Obtained%20of%20Any%20Permutation.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-sum-obtained-of-any-permutation/description/

impl Solution {
    pub fn max_sum_range_query(nums: Vec<i32>, requests: Vec<Vec<i32>>) -> i32 {
        let mut nums = nums;
        let nums = nums.as_mut_slice();
        let n = nums.len();
        let mut usages = vec![0_i32; n].into_boxed_slice();

        for request in requests {
            let [start, end] = request.try_into().ok().unwrap();

            usages[start.cast_unsigned() as usize] += 1;

            if let Some(diff) = usages.get_mut(end.cast_unsigned() as usize + 1) {
                *diff -= 1;
            }
        }

        let mut usage = 0;

        for diff_or_usage in &mut *usages {
            usage += *diff_or_usage;
            *diff_or_usage = usage;
        }

        nums.sort_unstable();
        usages.sort_unstable();

        let result = nums
            .iter()
            .zip(&*usages)
            .map(|(&num, &usage)| i64::from(num) * i64::from(usage))
            .sum::<i64>();

        (result.cast_unsigned() % 1_000_000_007) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1589](https://leetcode.cn/problems/maximum-sum-obtained-of-any-permutation/description/) · [LeetCode #1589](https://leetcode.com/problems/maximum-sum-obtained-of-any-permutation/description/)。
