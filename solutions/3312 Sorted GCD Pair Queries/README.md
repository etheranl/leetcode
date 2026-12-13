# [3312. 查询排序后的最大公约数 (Sorted GCD Pair Queries)](https://leetcode.cn/problems/sorted-gcd-pair-queries/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`二分查找`、`组合数学`、`计数`、`最大公约数`、`数论`、`前缀和`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/sorted-gcd-pair-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sorted-gcd-pair-queries/description/) | 源码：[JavaScript](./3312%20Sorted%20GCD%20Pair%20Queries.js) · [Go](./3312%20Sorted%20GCD%20Pair%20Queries.go) · [Rust](./3312%20Sorted%20GCD%20Pair%20Queries.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;和一个整数数组&nbsp;<code>queries</code>&nbsp;。</p>

<p><code>gcdPairs</code>&nbsp;表示数组 <code>nums</code>&nbsp;中所有满足 <code>0 &lt;= i &lt; j &lt; n</code>&nbsp;的数对 <code>(nums[i], nums[j])</code> 的 <span data-keyword="gcd-function">最大公约数</span> <strong>升序</strong>&nbsp;排列构成的数组。</p>

<p>对于每个查询&nbsp;<code>queries[i]</code>&nbsp;，你需要找到&nbsp;<code>gcdPairs</code>&nbsp;中下标为&nbsp;<code>queries[i]</code>&nbsp;的元素。</p>

<p>请你返回一个整数数组&nbsp;<code>answer</code>&nbsp;，其中&nbsp;<code>answer[i]</code>&nbsp;是&nbsp;<code>gcdPairs[queries[i]]</code>&nbsp;的值。</p>

<p><code>gcd(a, b)</code>&nbsp;表示 <code>a</code>&nbsp;和 <code>b</code>&nbsp;的 <strong>最大公约数</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,3,4], queries = [0,2,2]</span></p>

<p><span class="example-io"><b>输出：</b>[1,2,2]</span></p>

<p><strong>解释：</strong></p>

<p><code>gcdPairs = [gcd(nums[0], nums[1]), gcd(nums[0], nums[2]), gcd(nums[1], nums[2])] = [1, 2, 1]</code>.</p>

<p>升序排序后得到&nbsp;<code>gcdPairs = [1, 1, 2]</code>&nbsp;。</p>

<p>所以答案为&nbsp;<code>[gcdPairs[queries[0]], gcdPairs[queries[1]], gcdPairs[queries[2]]] = [1, 2, 2]</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [4,4,2,1], queries = [5,3,1,0]</span></p>

<p><span class="example-io"><b>输出：</b>[4,2,1,1]</span></p>

<p><strong>解释：</strong></p>

<p><code>gcdPairs</code>&nbsp;升序排序后得到&nbsp;<code>[1, 1, 1, 2, 2, 4]</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,2], queries = [0,0]</span></p>

<p><span class="example-io"><b>输出：</b>[2,2]</span></p>

<p><b>解释：</b></p>

<p><code>gcdPairs = [2]</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= queries[i] &lt; n * (n - 1) / 2</code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 前缀和 + 二分查找

> **思考**
>
> 询问的是所有无序对 GCD 升序后的第 $q$ 项。 $n \le 10^5$，不能枚举数对。
>
> 对数论计数可先算「GCD 为 $i$ 的倍数」再容斥：倍数个数为 $v$ 时先加 $v(v-1)/2$，再从大到小减去 $\textit{cntG}[2i],\textit{cntG}[3i],\ldots$，得到恰为 $i$ 的对数。
>
> 对 $\textit{cntG}$ 做前缀和后，每个询问二分第一个超过 $q$ 的位置即为答案。

我们可以预处理得到数组 $\textit{nums}$ 中的所有数对的最大公约数的出现次数，记录在数组 $\textit{cntG}$ 中。然后，我们计算数组 $\textit{cntG}$ 的前缀和。最后，对于每个查询，我们可以通过二分查找在数组 $\textit{cntG}$ 中找到第一个大于 $\textit{queries}[i]$ 的元素的下标，即为答案。

我们用 $mx$ 表示数组 $\textit{nums}$ 中的最大值，用 $\textit{cnt}$ 记录数组 $\textit{nums}$ 中每个数的出现次数。我们用 $\textit{cntG}[i]$ 表示数组 $\textit{nums}$ 中最大公约数等于 $i$ 的数对个数。为了计算 $\textit{cntG}[i]$，我们可以按照以下步骤进行：

1. 计算数组 $\textit{nums}$ 中 $i$ 的倍数的出现次数 $v$，那么从这些元素中任选两个元素组成的数对一定满足最大公约数是 $i$ 的倍数，即 $\textit{cntG}[i]$ 需要增加 $v \times (v - 1) / 2$；
1. 我们需要排除最大公约数是 $i$ 的倍数且大于 $i$ 的数对，因此，对于 $i$ 的倍数 $j$，我们需要减去 $\textit{cntG}[j]$。

以上需要我们从大到小遍历 $i$，这样才能保证我们在计算 $\textit{cntG}[i]$ 时已经计算了所有的 $\textit{cntG}[j]$。

最后，我们计算数组 $\textit{cntG}$ 的前缀和，然后对于每个查询，我们可以通过二分查找在数组 $\textit{cntG}$ 中找到第一个大于 $\textit{queries}[i]$ 的元素的下标，即为答案。

时间复杂度 $O(n + (M + q) \log M)$，空间复杂度 $O(M)$。其中 $n$ 和 $M$ 分别是数组 $\textit{nums}$ 的长度和最大值，而 $q$ 是查询的数量。

## Solution Explanation (English)

### Solution 1: Preprocessing + Prefix Sum + Binary Search

> **Thinking**
>
> Each query asks for the $q$-th GCD in the sorted list of all unordered pairs. With $n \le 10^5$ we cannot enumerate pairs.
>
> Count pairs whose GCD is a multiple of $i$ as $v(v-1)/2$, then subtract $\textit{cntG}[2i],\textit{cntG}[3i],\ldots$ from large $i$ down to small $i$, which isolates pairs whose GCD is exactly $i$.
>
> Prefix sums of $\textit{cntG}$ let each query binary-search the first index that exceeds $q$.

We can preprocess to obtain the occurrence count of the greatest common divisor (GCD) of all pairs in the array $\textit{nums}$, recorded in the array $\textit{cntG}$. Then, we calculate the prefix sum of the array $\textit{cntG}$. Finally, for each query, we can use binary search to find the index of the first element in the array $\textit{cntG}$ that is greater than $\textit{queries}[i]$, which is the answer.

Let $mx$ denote the maximum value in the array $\textit{nums}$, and let $\textit{cnt}$ record the occurrence count of each number in the array $\textit{nums}$. Let $\textit{cntG}[i]$ denote the number of pairs in the array $\textit{nums}$ whose GCD is equal to $i$. To calculate $\textit{cntG}[i]$, we can follow these steps:

1. Calculate the occurrence count $v$ of multiples of $i$ in the array $\textit{nums}$. Then, the number of pairs formed by any two elements from these multiples must have a GCD that is a multiple of $i$, i.e., $\textit{cntG}[i]$ needs to be increased by $v \times (v - 1) / 2$;
2. We need to exclude pairs whose GCD is a multiple of $i$ and greater than $i$. Therefore, for multiples $j$ of $i$, we need to subtract $\textit{cntG}[j]$.

The above steps require us to traverse $i$ from large to small so that when calculating $\textit{cntG}[i]$, we have already calculated all $\textit{cntG}[j]$.

Finally, we calculate the prefix sum of the array $\textit{cntG}$, and for each query, we can use binary search to find the index of the first element in the array $\textit{cntG}$ that is greater than $\textit{queries}[i]$, which is the answer.

The time complexity is $O(n + (M + q) \log M)$, and the space complexity is $O(M)$, where $n$ and $M$ represent the length and the maximum value of the array $\textit{nums}$, respectively, and $q$ represents the number of queries.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 queries"]) --> A["统计各元素出现频次 cnt，求最大值 mx"]
    A --> B["从 mx 到 1 逆序枚举公约数 i，统计倍数总个数 v"]
    B --> C["容斥计算 cntG[i] = v*(v-1)/2 - ΣcntG[k*i]"]
    C --> D["对 cntG 计算前缀和数组 pre"]
    D --> E["对每个询问 q 在 pre 中二分首个严格大于 q 的下标"]
    E --> Z(["返回所有询问对应的 GCD 结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3312 Sorted GCD Pair Queries.js](./3312%20Sorted%20GCD%20Pair%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sorted-gcd-pair-queries/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @return {number[]}
 */
var gcdValues = function (nums, queries) {
    const mx = Math.max(...nums);
    const cnt = Array(mx + 1).fill(0);
    const cntG = Array(mx + 1).fill(0);
    for (const x of nums) {
        cnt[x]++;
    }
    for (let i = mx; i > 0; --i) {
        let v = 0;
        for (let j = i; j <= mx; j += i) {
            v += cnt[j];
            cntG[i] -= cntG[j];
        }
        cntG[i] += (v * (v - 1)) / 2;
    }
    for (let i = 2; i <= mx; ++i) {
        cntG[i] += cntG[i - 1];
    }
    const ans = [];
    for (const q of queries) {
        const target = q + 1;
        let l = 0;
        let r = cntG.length;
        while (l < r) {
            const mid = (l + r) >> 1;
            if (cntG[mid] >= target) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        ans.push(l);
    }
    return ans;
};
```

### Go

> 源码：[3312 Sorted GCD Pair Queries.go](./3312%20Sorted%20GCD%20Pair%20Queries.go)

```go
// @desc see:https://leetcode.com/problems/sorted-gcd-pair-queries/description/

func gcdValues(nums []int, queries []int64) (ans []int) {
	mx := slices.Max(nums)
	cnt := make([]int, mx+1)
	cntG := make([]int, mx+1)
	for _, x := range nums {
		cnt[x]++
	}
	for i := mx; i > 0; i-- {
		var v int
		for j := i; j <= mx; j += i {
			v += cnt[j]
			cntG[i] -= cntG[j]
		}
		cntG[i] += v * (v - 1) / 2
	}
	for i := 2; i <= mx; i++ {
		cntG[i] += cntG[i-1]
	}
	for _, q := range queries {
		ans = append(ans, sort.SearchInts(cntG, int(q)+1))
	}
	return
}
```

### Rust

> 源码：[3312 Sorted GCD Pair Queries.rs](./3312%20Sorted%20GCD%20Pair%20Queries.rs)

```rust
// @desc see:https://leetcode.com/problems/sorted-gcd-pair-queries/description/

impl Solution {
    pub fn gcd_values(nums: Vec<i32>, queries: Vec<i64>) -> Vec<i32> {
        let mx = *nums.iter().max().unwrap() as usize;
        let mut cnt = vec![0i64; mx + 1];
        let mut cnt_g = vec![0i64; mx + 1];
        for x in nums {
            cnt[x as usize] += 1;
        }
        for i in (1..=mx).rev() {
            let mut v = 0i64;
            let mut j = i;
            while j <= mx {
                v += cnt[j];
                cnt_g[i] -= cnt_g[j];
                j += i;
            }
            cnt_g[i] += v * (v - 1) / 2;
        }
        for i in 2..=mx {
            cnt_g[i] += cnt_g[i - 1];
        }
        queries
            .into_iter()
            .map(|q| cnt_g.partition_point(|&v| v <= q) as i32)
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3312](https://leetcode.cn/problems/sorted-gcd-pair-queries/description/) · [LeetCode #3312](https://leetcode.com/problems/sorted-gcd-pair-queries/description/)。
