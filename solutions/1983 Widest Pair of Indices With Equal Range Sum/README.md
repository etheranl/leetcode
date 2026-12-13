# [1983. 范围和相等的最宽索引对 (Widest Pair of Indices With Equal Range Sum) 🔒](https://leetcode.cn/problems/widest-pair-of-indices-with-equal-range-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/widest-pair-of-indices-with-equal-range-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/widest-pair-of-indices-with-equal-range-sum/description/) | 源码：[JavaScript](./1983%20Widest%20Pair%20of%20Indices%20With%20Equal%20Range%20Sum.js) · [Go](./1983%20Widest%20Pair%20of%20Indices%20With%20Equal%20Range%20Sum.go) · [Rust](./1983%20Widest%20Pair%20of%20Indices%20With%20Equal%20Range%20Sum.rs)

## 题目描述

<p>给定两个 <strong>以0为索引</strong> 的二进制数组 <code>nums1</code> 和 <code>nums2</code> 。找出 <strong>最宽</strong> 的索引对 <code>(i, j)</code> ，使的&nbsp;<code>i &lt;= j</code>&nbsp;并且&nbsp;<code>nums1[i] + nums1[i+1] + ... + nums1[j] == nums2[i] + nums2[i+1] + ... + nums2[j]</code>。</p>

<p><strong>最宽</strong> 的指标对是指在 <code>i </code>和<code> j </code>之间的 <strong>距离最大</strong> 的指标对。一对指标之间的 <strong>距离</strong> 定义为<code> j - i + 1</code> 。</p>

<p>返回 <strong>最宽</strong> 索引对的 <strong>距离</strong> 。如果没有满足条件的索引对，则返回 <code>0</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums1 = [1,1,0,1], nums2 = [0,1,1,0]
<strong>输出:</strong> 3
<strong>解释:</strong>
如果i = 1, j = 3:
Nums1 [1] + Nums1 [2] + Nums1[3] = 1 + 0 + 1 = 2。
Nums2 [1] + Nums2 [2] + Nums2[3] = 1 + 1 + 0 = 2。
i和j之间的距离是j - i + 1 = 3 - 1 + 1 = 3。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums1 = [0,1], nums2 = [1,1]
<strong>输出:</strong> 1
<strong>解释:
</strong>If i = 1 and j = 1:
nums1[1] = 1。
nums2[1] = 1。
i和j之间的距离是j - i + 1 = 1 - 1 + 1 = 1。
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> nums1 = [0], nums2 = [1]
<strong>输出:</strong> 0
<strong>解释:
</strong>没有满足要求的索引对。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>n == nums1.length == nums2.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>nums1[i]</code>&nbsp;仅为&nbsp;<code>0</code>&nbsp;或&nbsp;<code>1</code>.</li>
	<li><code>nums2[i]</code>&nbsp;仅为&nbsp;<code>0</code>&nbsp;或&nbsp;<code>1</code>.</li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 哈希表

> **思考**
>
> 两段区间和相等等价于对应位置差分数组的子段和为 $0$。求最长和为 $0$ 的子数组可用前缀和首次出现位置。
>
> 哈希记下每个前缀和最早下标，再次出现时更新跨度。

我们观察到，对于任意的索引对 $(i, j)$，如果 $\textit{nums1}[i] + \textit{nums1}[i+1] + ... + \textit{nums1}[j] = \textit{nums2}[i] + \textit{nums2}[i+1] + ... + \textit{nums2}[j]$，那么 $\textit{nums1}[i] - \textit{nums2}[i] + \textit{nums1}[i+1] - \textit{nums2}[i+1] + ... + \textit{nums1}[j] - \textit{nums2}[j] = 0$。如果我们将数组 $\textit{nums1}$ 与数组 $\textit{nums2}$ 对应位置的元素相减，得到一个新的数组 $\textit{nums}$，那么问题转换为在数组 $\textit{nums}$ 中找到一个最长的子数组，使得子数组的和为 $0$。这可以通过前缀和 + 哈希表的方法求解。

我们定义一个变量 $s$ 表示当前 $\textit{nums}$ 的前缀和，用一个哈希表 $d$ 保存每个前缀和第一次出现的位置。初始时 $s = 0$, $d[0] = -1$。

接下来，我们遍历数组 $\textit{nums}$ 中的每个元素 $x$，计算 $s$ 的值，然后检查哈希表中是否存在 $s$，如果哈希表存在 $s$，那么说明存在一个子数组 $\textit{nums}[d[s]+1,..i]$，使得子数组的和为 $0$，我们更新答案为 $\max(\textit{ans}, i - d[s])$。否则，我们将 $s$ 的值加入哈希表中，表示 $s$ 第一次出现的位置为 $i$。

遍历结束，即可得到最终的答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Hash Table

> **Thinking**
>
> Equal range sums on two arrays are a zero-sum subarray of their pointwise difference. The longest such subarray is found from first occurrences of each prefix.
>
> A map stores the earliest index of a prefix; a repeat updates the width.

We observe that for any index pair $(i, j)$, if $\textit{nums1}[i] + \textit{nums1}[i+1] + ... + \textit{nums1}[j] = \textit{nums2}[i] + \textit{nums2}[i+1] + ... + \textit{nums2}[j]$, then $\textit{nums1}[i] - \textit{nums2}[i] + \textit{nums1}[i+1] - \textit{nums2}[i+1] + ... + \textit{nums1}[j] - \textit{nums2}[j] = 0$. If we subtract the corresponding elements of array $\textit{nums1}$ and array $\textit{nums2}$ to get a new array $\textit{nums}$, the problem is transformed into finding the longest subarray in $\textit{nums}$ such that the sum of the subarray is $0$. This can be solved using the prefix sum + hash table method.

We define a variable $s$ to represent the current prefix sum of $\textit{nums}$, and use a hash table $d$ to store the first occurrence position of each prefix sum. Initially, $s = 0$ and $d[0] = -1$.

Next, we traverse each element $x$ in the array $\textit{nums}$, calculate the value of $s$, and then check whether $s$ exists in the hash table. If $s$ exists in the hash table, it means that there is a subarray $\textit{nums}[d[s]+1,..i]$ such that the sum of the subarray is $0$, and we update the answer to $\max(\textit{ans}, i - d[s])$. Otherwise, we add the value of $s$ to the hash table, indicating that the first occurrence position of $s$ is $i$.

After the traversal, we can get the final answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums1 与 nums2"]) --> A["初始化差分前缀和哈希表 d = {0: -1}，s = 0"]
    A --> B["遍历下标 i = 0 到 n - 1"]
    B --> C["累加差值 s += nums1[i] - nums2[i]"]
    C --> D{"哈希表 d 中是否已存在前缀和 s?"}
    D -->|"是"| E["更新最大跨度 ans = max(ans, i - d[s])"]
    D -->|"否"| F["记录首次出现位置 d[s] = i"]
    E --> B
    F --> B
    B -->|"遍历结束"| Z(["返回最宽跨度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1983 Widest Pair of Indices With Equal Range Sum.js](./1983%20Widest%20Pair%20of%20Indices%20With%20Equal%20Range%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/widest-pair-of-indices-with-equal-range-sum/description/
 */

function widestPairOfIndices(nums1, nums2) {
    const d = new Map();
    d.set(0, -1);
    const n = nums1.length;
    let s = 0;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        s += nums1[i] - nums2[i];
        if (d.has(s)) {
            ans = Math.max(ans, i - d.get(s));
        } else {
            d.set(s, i);
        }
    }
    return ans;
}
```

### Go

> 源码：[1983 Widest Pair of Indices With Equal Range Sum.go](./1983%20Widest%20Pair%20of%20Indices%20With%20Equal%20Range%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/widest-pair-of-indices-with-equal-range-sum/description/

func widestPairOfIndices(nums1 []int, nums2 []int) (ans int) {
	d := map[int]int{0: -1}
	s := 0
	for i := range nums1 {
		s += nums1[i] - nums2[i]
		if j, ok := d[s]; ok {
			ans = max(ans, i-j)
		} else {
			d[s] = i
		}
	}
	return
}
```

### Rust

> 源码：[1983 Widest Pair of Indices With Equal Range Sum.rs](./1983%20Widest%20Pair%20of%20Indices%20With%20Equal%20Range%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/widest-pair-of-indices-with-equal-range-sum/description/

use std::collections::HashMap;

impl Solution {
    pub fn widest_pair_of_indices(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let mut first_seen: HashMap<i64, isize> = HashMap::new();
        first_seen.insert(0, -1);
        let mut s = 0i64;
        let mut ans = 0i32;
        for (i, (&a, &b)) in nums1.iter().zip(nums2.iter()).enumerate() {
            s += (a - b) as i64;
            if let Some(&j) = first_seen.get(&s) {
                ans = ans.max((i as isize - j) as i32);
            } else {
                first_seen.insert(s, i as isize);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1983](https://leetcode.cn/problems/widest-pair-of-indices-with-equal-range-sum/description/) · [LeetCode #1983](https://leetcode.com/problems/widest-pair-of-indices-with-equal-range-sum/description/)。
