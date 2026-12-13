# [2638. 统计 K-Free 子集的总数 (Count the Number of K-Free Subsets) 🔒](https://leetcode.cn/problems/count-the-number-of-k-free-subsets/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`、`组合数学`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/count-the-number-of-k-free-subsets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-the-number-of-k-free-subsets/description/) | 源码：[JavaScript](./2638%20Count%20the%20Number%20of%20K-Free%20Subsets.js) · [Go](./2638%20Count%20the%20Number%20of%20K-Free%20Subsets.go) · [Rust](./2638%20Count%20the%20Number%20of%20K-Free%20Subsets.rs)

## 题目描述

<p>给定一个包含 <strong>无重复</strong> 元素的整数数组 <code>nums</code> 和一个整数 <code>k</code> 。</p>

<p>如果一个子集中 <strong>不</strong> 存在两个差的绝对值等于 <code>k</code> 的元素，则称其为 <strong>k-Free</strong> 子集。注意，空集是一个 <strong>k-Free</strong> 子集。</p>

<p>返回 <code>nums</code> 中 <strong>k-Free</strong> 子集的数量。</p>

<p>一个数组的 <strong>子集</strong> 是该数组中的元素的选择（可能为零个）。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1 ：</strong></p>

<pre>
<b>输入：</b>nums = [5,4,6], k = 1
<b>输出：</b>5
<b>解释：</b>有 5 个合法子集：{}, {5}, {4}, {6} 和 {4, 6} 。
</pre>

<p><strong class="example">示例 2 ：</strong></p>

<pre>
<b>输入：</b>nums = [2,3,5,8], k = 5
<b>输出：</b>12
<b>解释：</b>有12个合法子集：{}, {2}, {3}, {5}, {8}, {2, 3}, {2, 3, 5}, {2, 5}, {2, 5, 8}, {2, 8}, {3, 5} 和 {5, 8} 。
</pre>

<p><strong class="example">示例 3 ：</strong></p>

<pre>
<b>输入：</b>nums = [10,5,9,11], k = 20
<b>输出：</b>16
<b>解释：</b>所有的子集都是有效的。由于子集的总数为 2^4 = 16，因此答案为 16 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 50</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
	<li><code>1 &lt;= k &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：分组 + 动态规划

> **思考**
>
> 子集中不能同时包含差为 $k$ 的两数。枚举 $2^n$ 个子集在 $n \le 50$ 时不可行。差为 $k$ 的数模 $k$ 同余，不同余类互不影响。
>
> 同类内排序后，相邻是否恰相差 $k$ 决定能否同时选取，于是化为「相邻互斥」的线性 DP：冲突则 $f[i]=f[i-1]+f[i-2]$，否则每个元素可自由选不选， $f[i]=2f[i-1]$。
>
> 各类方案数相乘，空集计入初值 $f[0]=1$。

我们先将数组 $\textit{nums}$ 按照升序排序，然后将数组中的元素按照模 $k$ 分组，即 $\textit{nums}[i] \bmod k$ 相同的元素放在同一组中。那么对于任意两个不同组的元素，它们的差值的绝对值一定不等于 $k$。因此，我们可以求出每一组的子集个数，然后将每一组的子集个数相乘即可得到答案。

对于每一组 $\textit{arr}$，我们可以使用动态规划求出子集个数。设 $f[i]$ 表示前 $i$ 个元素的子集个数，初始时 $f[0] = 1$，而 $f[1]=2$。当 $i \geq 2$ 时，如果 $\textit{arr}[i-1]-\textit{arr}[i-2]=k$，如果我们选择 $\textit{arr}[i-1]$，那么 $f[i]=f[i-2]$；如果我们不选择 $\textit{arr}[i-1]$，那么 $f[i]=f[i-1]$。因此，当 $\textit{arr}[i-1]-\textit{arr}[i-2]=k$ 时，有 $f[i]=f[i-1]+f[i-2]$；否则 $f[i] = f[i - 1] \times 2$。这一组的子集个数即为 $f[m]$，其中 $m$ 为数组 $\textit{arr}$ 的长度。

最后，我们将每一组的子集个数相乘即可得到答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Grouping + Dynamic Programming

> **Thinking**
>
> A subset may not contain two values differing by $k$. Enumerating $2^n$ subsets fails for $n \le 50$. Values that differ by $k$ share a residue modulo $k$, so other residue classes are independent.
>
> Inside a sorted class, only an adjacent gap of $k$ forbids taking both, which is a linear DP: $f[i]=f[i-1]+f[i-2]$ on a conflict, otherwise $f[i]=2f[i-1]$.
>
> Multiply the class answers; $f[0]=1$ counts the empty subset.

First, sort the array $\textit{nums}$ in ascending order, and then group the elements in the array according to the remainder modulo $k$, that is, the elements $\textit{nums}[i] \bmod k$ with the same remainder are in the same group. Then for any two elements in different groups, their absolute difference is not equal to $k$. Therefore, we can obtain the number of subsets in each group, and then multiply the number of subsets in each group to obtain the answer.

For each group $\textit{arr}$, we can use dynamic programming to obtain the number of subsets. Let $f[i]$ denote the number of subsets of the first $i$ elements, and initially $f[0] = 1$, and $f[1]=2$. When $i \geq 2$, if $\textit{arr}[i-1]-\textit{arr}[i-2]=k$, if we choose $\textit{arr}[i-1]$, then $f[i]=f[i-2]$; If we do not choose $\textit{arr}[i-1]$, then $f[i]=f[i-1]$. Therefore, when $\textit{arr}[i-1]-\textit{arr}[i-2]=k$, we have $f[i]=f[i-1]+f[i-2]$; otherwise $f[i] = f[i - 1] \times 2$. The number of subsets of this group is $f[m]$, where $m$ is the length of the array $\textit{arr}$.

Finally, we multiply the number of subsets of each group to obtain the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与差值 k"]) --> A["升序排序 nums 并按 x % k 分组"]
    A --> B["遍历各同余组, 初始化 DP f[0]=1, f[1]=2"]
    B --> C["从 i = 2 遍历组内元素检查相邻差"]
    C --> D{"arr[i-1] - arr[i-2] 等于 k?"}
    D -->|"是"| E["互斥转移 f[i] = f[i-1] + f[i-2]"]
    D -->|"否"| F["自由转移 f[i] = 2 × f[i-1]"]
    E --> G["累乘每组方案数 ans *= f[m]"]
    F --> G
    G --> Z(["返回 K-Free 子集总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2638 Count the Number of K-Free Subsets.js](./2638%20Count%20the%20Number%20of%20K-Free%20Subsets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-the-number-of-k-free-subsets/description/
 */

function countTheNumOfKFreeSubsets(nums, k) {
    nums.sort((a, b)=>a - b);
    const g = new Map();
    for (const x of nums){
        const y = x % k;
        if (!g.has(y)) {
            g.set(y, []);
        }
        g.get(y).push(x);
    }
    let ans = 1;
    for (const [_, arr] of g){
        const m = arr.length;
        const f = new Array(m + 1).fill(1);
        f[1] = 2;
        for(let i = 2; i <= m; ++i){
            if (arr[i - 1] - arr[i - 2] === k) {
                f[i] = f[i - 1] + f[i - 2];
            } else {
                f[i] = f[i - 1] * 2;
            }
        }
        ans *= f[m];
    }
    return ans;
}
```

### Go

> 源码：[2638 Count the Number of K-Free Subsets.go](./2638%20Count%20the%20Number%20of%20K-Free%20Subsets.go)

```go
// @desc see:https://leetcode.com/problems/count-the-number-of-k-free-subsets/description/

func countTheNumOfKFreeSubsets(nums []int, k int) int64 {
	sort.Ints(nums)
	g := map[int][]int{}
	for _, x := range nums {
		g[x%k] = append(g[x%k], x)
	}
	ans := int64(1)
	for _, arr := range g {
		m := len(arr)
		f := make([]int64, m+1)
		f[0] = 1
		f[1] = 2
		for i := 2; i <= m; i++ {
			if arr[i-1]-arr[i-2] == k {
				f[i] = f[i-1] + f[i-2]
			} else {
				f[i] = f[i-1] * 2
			}
		}
		ans *= f[m]
	}
	return ans
}
```

### Rust

> 源码：[2638 Count the Number of K-Free Subsets.rs](./2638%20Count%20the%20Number%20of%20K-Free%20Subsets.rs)

```rust
// @desc see:https://leetcode.com/problems/count-the-number-of-k-free-subsets/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_the_num_of_k_free_subsets(mut nums: Vec<i32>, k: i32) -> i64 {
        nums.sort_unstable();
        let mut groups: HashMap<i32, Vec<i32>> = HashMap::new();
        for x in nums {
            groups.entry(x % k).or_default().push(x);
        }
        let mut ans = 1i64;
        for arr in groups.values() {
            let m = arr.len();
            let mut f = vec![0i64; m + 1];
            f[0] = 1;
            f[1] = 2;
            for i in 2..=m {
                if arr[i - 1] - arr[i - 2] == k {
                    f[i] = f[i - 1] + f[i - 2];
                } else {
                    f[i] = f[i - 1] * 2;
                }
            }
            ans *= f[m];
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2638](https://leetcode.cn/problems/count-the-number-of-k-free-subsets/description/) · [LeetCode #2638](https://leetcode.com/problems/count-the-number-of-k-free-subsets/description/)。
