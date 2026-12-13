# [1477. 找两个和为目标值且不重叠的子数组 (Find Two Non-overlapping Sub-arrays Each With Target Sum)](https://leetcode.cn/problems/find-two-non-overlapping-sub-arrays-each-with-target-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`二分查找`、`动态规划`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/find-two-non-overlapping-sub-arrays-each-with-target-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-two-non-overlapping-sub-arrays-each-with-target-sum/description/) | 源码：[JavaScript](./1477%20Find%20Two%20Non-overlapping%20Sub-arrays%20Each%20With%20Target%20Sum.js) · [Go](./1477%20Find%20Two%20Non-overlapping%20Sub-arrays%20Each%20With%20Target%20Sum.go) · [Rust](./1477%20Find%20Two%20Non-overlapping%20Sub-arrays%20Each%20With%20Target%20Sum.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>arr</code> 和一个整数值&nbsp;<code>target</code>&nbsp;。</p>

<p>请你在 <code>arr</code>&nbsp;中找 <strong>两个互不重叠的子数组</strong>&nbsp;且它们的和都等于&nbsp;<code>target</code>&nbsp;。可能会有多种方案，请你返回满足要求的两个子数组长度和的 <strong>最小值</strong> 。</p>

<p>请返回满足要求的 <strong>最小</strong> 长度和，如果无法找到这样的两个子数组，请返回 <code>-1</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [3,2,2,4,3], target = 3
<strong>输出：</strong>2
<strong>解释：</strong>只有两个子数组和为 3 （[3] 和 [3]）。它们的长度和为 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [7,3,4,7], target = 7
<strong>输出：</strong>2
<strong>解释：</strong>尽管我们有 3 个互不重叠的子数组和为 7 （[7], [3,4] 和 [7]），但我们会选择第一个和第三个子数组，因为它们的长度和 2 是最小值。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [4,3,2,6,2,3,4], target = 6
<strong>输出：</strong>-1
<strong>解释：</strong>我们只有一个和为 6 的子数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 10^5</code></li>
	<li><code>1 &lt;= arr[i] &lt;= 1000</code></li>
	<li><code>1 &lt;= target &lt;= 10^8</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 前缀和 + 动态规划

> **思考**
>
> 最直接的做法是枚举所有和为 $\textit{target}$ 的子数组，再两两检查是否重叠并取长度和的最小值。 $n \le 10^5$，子数组数量达到平方级，无法通过。
>
> 选定右段之后，左段必须完全落在它左侧的前缀里，而且我们只关心那段前缀中最短的合法子数组。这要求我们在扫描过程中随时能回答「前缀里的最短合法段」。
>
> 数组元素均为正整数，前缀和严格递增，每个前缀和只对应一个位置。因此用哈希表记下前缀和出现的下标后，就能在常数时间定位以当前位置结尾、和为 $\textit{target}$ 的区间 $[j+1,i]$。
>
> 于是从左到右维护 $f[i]$：前 $i$ 个元素中和为 $\textit{target}$ 的最短子数组长度。每当找到 $[j+1,i]$，就用 $f[j]$ 与当前长度相加更新答案，再令 $f[i]=\min(f[i-1], i-j)$。左段始终取自当前段之前，两段自然不重叠。

我们用哈希表 $d$ 记录每个前缀和出现的位置，初始时 $d[0]=0$。

定义 $f[i]$ 表示数组前 $i$ 个元素中，和为 $\textit{target}$ 的最短子数组的长度。初始时 $f[0]=\infty$，答案 $\textit{ans}=\infty$。下标从 $1$ 开始。

遍历数组 $\textit{arr}$。对于当前位置 $i$，先令 $f[i]=f[i-1]$，并累加得到前缀和 $s$。若 $s-\textit{target}$ 在哈希表中，记 $j=d[s-\textit{target}]$，则区间 $[j+1,i]$ 的和为 $\textit{target}$，长度为 $i-j$。此时更新 $f[i]=\min(f[i], i-j)$，并用左侧最优长度更新答案 $\textit{ans}=\min(\textit{ans}, f[j]+i-j)$。然后将 $d[s]$ 记为 $i$。

最后，如果 $\textit{ans}$ 大于数组长度，则返回 $-1$，否则返回 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Prefix Sum + Dynamic Programming

> **Thinking**
>
> The straightforward approach is to enumerate every subarray that sums to $\textit{target}$ and pair them while checking overlap. With $n \le 10^5$, the number of subarrays is quadratic, so this does not fit.
>
> Once the right segment is fixed, the left one must lie entirely in the prefix before it, and only the shortest valid subarray in that prefix matters. We therefore need a running answer to "the shortest valid segment in the prefix so far".
>
> All values are positive, so prefix sums are strictly increasing and unique. A hash map from prefix sum to index then finds, in constant time, the unique segment $[j+1,i]$ that ends at the current position and sums to $\textit{target}$.
>
> We scan left to right while maintaining $f[i]$, the shortest such subarray among the first $i$ elements. When $[j+1,i]$ appears, add $f[j]$ to the current length to update the answer, then set $f[i]=\min(f[i-1], i-j)$. The left piece always comes from before the current segment, so the two never overlap.

We use a hash table $d$ to record the index of each prefix sum, initially $d[0]=0$.

Define $f[i]$ as the minimum length of a subarray with sum equal to $\textit{target}$ among the first $i$ elements. Initially, $f[0]=\infty$ and $\textit{ans}=\infty$. Indices are $1$-based.

Iterate through $\textit{arr}$. For the current position $i$, first set $f[i]=f[i-1]$ and accumulate the prefix sum $s$. If $s-\textit{target}$ exists in the hash table, let $j=d[s-\textit{target}]$. Then the interval $[j+1,i]$ sums to $\textit{target}$ and has length $i-j$. Update $f[i]=\min(f[i], i-j)$, and update the answer with the best length on the left: $\textit{ans}=\min(\textit{ans}, f[j]+i-j)$. Then store $d[s]=i$.

Finally, if $\textit{ans}$ is greater than the array length, return $-1$; otherwise, return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arr 与 target"]) --> A["初始化前缀和表 d[0] = 0，f[0] = 无穷大"]
    A --> B["扫描 i：累加前缀和 s，继承 f[i] = f[i - 1]"]
    B --> C{"d 中存在 s - target?"}
    C -->|"是"| D["设段长 len = i - p，更新 ans 与 f[i]"]
    C -->|"否"| E["记录 d[s] = i"]
    D --> E
    E --> F{"遍历结束?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回最小长度和 ans（无解返 -1）"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1477 Find Two Non-overlapping Sub-arrays Each With Target Sum.js](./1477%20Find%20Two%20Non-overlapping%20Sub-arrays%20Each%20With%20Target%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-two-non-overlapping-sub-arrays-each-with-target-sum/description/
 */

/**
 * @param {number[]} arr
 * @param {number} target
 * @return {number}
 */
function minSumOfLengths(arr, target) {
    const d = new Map();
    d.set(0, 0);
    let s = 0;
    const n = arr.length;
    const f = Array(n + 1);
    const inf = 1 << 30;
    f[0] = inf;
    let ans = inf;
    for(let i = 1; i <= n; ++i){
        const v = arr[i - 1];
        s += v;
        f[i] = f[i - 1];
        if (d.has(s - target)) {
            const j = d.get(s - target);
            f[i] = Math.min(f[i], i - j);
            ans = Math.min(ans, f[j] + i - j);
        }
        d.set(s, i);
    }
    return ans > n ? -1 : ans;
}
```

### Go

> 源码：[1477 Find Two Non-overlapping Sub-arrays Each With Target Sum.go](./1477%20Find%20Two%20Non-overlapping%20Sub-arrays%20Each%20With%20Target%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/find-two-non-overlapping-sub-arrays-each-with-target-sum/description/

func minSumOfLengths(arr []int, target int) int {
	d := map[int]int{0: 0}
	const inf = 1 << 30
	s, n := 0, len(arr)
	f := make([]int, n+1)
	f[0] = inf
	ans := inf
	for i, v := range arr {
		i++
		f[i] = f[i-1]
		s += v
		if j, ok := d[s-target]; ok {
			f[i] = min(f[i], i-j)
			ans = min(ans, f[j]+i-j)
		}
		d[s] = i
	}
	if ans > n {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[1477 Find Two Non-overlapping Sub-arrays Each With Target Sum.rs](./1477%20Find%20Two%20Non-overlapping%20Sub-arrays%20Each%20With%20Target%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/find-two-non-overlapping-sub-arrays-each-with-target-sum/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_sum_of_lengths(arr: Vec<i32>, target: i32) -> i32 {
        let mut d = HashMap::new();
        d.insert(0, 0);
        let n = arr.len();
        let inf = 1 << 30;
        let mut f = vec![0; n + 1];
        f[0] = inf;
        let mut s = 0;
        let mut ans = inf;
        for i in 1..=n {
            s += arr[i - 1];
            f[i] = f[i - 1];
            if let Some(&j) = d.get(&(s - target)) {
                f[i] = f[i].min((i - j) as i32);
                ans = ans.min(f[j] + (i - j) as i32);
            }
            d.insert(s, i);
        }
        if ans > n as i32 {
            -1
        } else {
            ans
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1477](https://leetcode.cn/problems/find-two-non-overlapping-sub-arrays-each-with-target-sum/description/) · [LeetCode #1477](https://leetcode.com/problems/find-two-non-overlapping-sub-arrays-each-with-target-sum/description/)。
