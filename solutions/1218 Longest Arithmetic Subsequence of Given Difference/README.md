# [1218. 最长定差子序列 (Longest Arithmetic Subsequence of Given Difference)](https://leetcode.cn/problems/longest-arithmetic-subsequence-of-given-difference/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-arithmetic-subsequence-of-given-difference/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-arithmetic-subsequence-of-given-difference/description/) | 源码：[JavaScript](./1218%20Longest%20Arithmetic%20Subsequence%20of%20Given%20Difference.js) · [Go](./1218%20Longest%20Arithmetic%20Subsequence%20of%20Given%20Difference.go) · [Rust](./1218%20Longest%20Arithmetic%20Subsequence%20of%20Given%20Difference.rs)

## 题目描述

<p>给你一个整数数组 <code>arr</code> 和一个整数 <code>difference</code>，请你找出并返回 <code>arr</code> 中最长等差子序列的长度，该子序列中相邻元素之间的差等于 <code>difference</code> 。</p>

<p><strong>子序列</strong> 是指在不改变其余元素顺序的情况下，通过删除一些元素或不删除任何元素而从 <code>arr</code> 派生出来的序列。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2,3,4], difference = 1
<strong>输出：</strong>4
<strong>解释：</strong>最长的等差子序列是 [1,2,3,4]。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,3,5,7], difference = 1
<strong>输出：</strong>1
<strong>解释：</strong>最长的等差子序列是任意单个元素。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,5,7,8,5,3,4,2,1], difference = -2
<strong>输出：</strong>4
<strong>解释：</strong>最长的等差子序列是 [7,5,3,1]。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= arr.length <= 10<sup>5</sup></code></li>
	<li><code>-10<sup>4</sup> <= arr[i], difference <= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 子序列需保持原相对顺序且公差固定为 $\textit{difference}$。 $n \le 10^5$，枚举子集不可行。以 $x$ 结尾的最长长度只依赖以 $x-\textit{difference}$ 结尾的长度，且该前驱若存在必已在此前出现。
>
> 从左到右扫描，令 $f[x]=f[x-\textit{difference}]+1$。哈希表按值索引前驱，一遍得到所有结尾处的最长长度，取最大即可。

我们可以使用哈希表 $f$ 来存储以 $x$ 结尾的最长等差子序列的长度。

遍历数组 $\textit{arr}$，对于每个元素 $x$，我们更新 $f[x]$ 为 $f[x - \textit{difference}] + 1$。

遍历结束后，我们返回 $f$ 中的最大值作为答案返回即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The subsequence must keep order and use a fixed $\textit{difference}$. $n \le 10^5$ rules out subset enumeration. The longest chain ending at $x$ depends only on the chain ending at $x-\textit{difference}$, which, if it exists, has already been seen.
>
> Scanning left to right, set $f[x]=f[x-\textit{difference}]+1$. A hash map indexes the predecessor by value; one pass yields every ending length, and we take the maximum.

We can use a hash table $f$ to store the length of the longest arithmetic subsequence ending with $x$.

Traverse the array $\textit{arr}$, and for each element $x$, update $f[x]$ to be $f[x - \textit{difference}] + 1$.

After the traversal, return the maximum value in $f$ as the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr 与公差 difference"]) --> A["初始化哈希表 f 记录各结尾值最长长度"]
    A --> B["从左到右取元素 x"]
    B --> C["更新 f[x] = (f[x - difference] 或 0) + 1"]
    C --> D{"仍有未处理元素?"}
    D -->|"是"| B
    D -->|"否"| Z(["返回 f 中最大值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1218 Longest Arithmetic Subsequence of Given Difference.js](./1218%20Longest%20Arithmetic%20Subsequence%20of%20Given%20Difference.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-arithmetic-subsequence-of-given-difference/description/
 */

/**
 * @param {number[]} arr
 * @param {number} difference
 * @return {number}
 */
var longestSubsequence = function (arr, difference) {
    const f = new Map();
    for (const x of arr) {
        f.set(x, (f.get(x - difference) || 0) + 1);
    }
    return Math.max(...f.values());
};
```

### Go

> 源码：[1218 Longest Arithmetic Subsequence of Given Difference.go](./1218%20Longest%20Arithmetic%20Subsequence%20of%20Given%20Difference.go)

```go
// @desc see:https://leetcode.com/problems/longest-arithmetic-subsequence-of-given-difference/description/

func longestSubsequence(arr []int, difference int) (ans int) {
	f := map[int]int{}
	for _, x := range arr {
		f[x] = f[x-difference] + 1
		ans = max(ans, f[x])
	}
	return
}
```

### Rust

> 源码：[1218 Longest Arithmetic Subsequence of Given Difference.rs](./1218%20Longest%20Arithmetic%20Subsequence%20of%20Given%20Difference.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-arithmetic-subsequence-of-given-difference/description/

use std::collections::HashMap;

impl Solution {
    pub fn longest_subsequence(arr: Vec<i32>, difference: i32) -> i32 {
        let mut f = HashMap::new();
        let mut ans = 0;
        for &x in &arr {
            let count = f.get(&(x - difference)).unwrap_or(&0) + 1;
            f.insert(x, count);
            ans = ans.max(count);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1218](https://leetcode.cn/problems/longest-arithmetic-subsequence-of-given-difference/description/) · [LeetCode #1218](https://leetcode.com/problems/longest-arithmetic-subsequence-of-given-difference/description/)。
