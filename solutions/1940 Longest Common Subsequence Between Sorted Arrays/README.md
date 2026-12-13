# [1940. 排序数组之间的最长公共子序列 (Longest Common Subsequence Between Sorted Arrays) 🔒](https://leetcode.cn/problems/longest-common-subsequence-between-sorted-arrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-common-subsequence-between-sorted-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-common-subsequence-between-sorted-arrays/description/) | 源码：[JavaScript](./1940%20Longest%20Common%20Subsequence%20Between%20Sorted%20Arrays.js) · [Go](./1940%20Longest%20Common%20Subsequence%20Between%20Sorted%20Arrays.go) · [Rust](./1940%20Longest%20Common%20Subsequence%20Between%20Sorted%20Arrays.rs)

## 题目描述

<p>给定一个由整数数组组成的数组&nbsp;<code>arrays</code>，其中&nbsp;<code>arrays[i]</code>&nbsp;是 <strong>严格递增</strong> 排序的，返回一个 <strong>所有</strong> 数组均包含的 <strong>最长公共子序列</strong> 的整数数组。</p>

<p><strong>子序列</strong> 是从另一个序列派生出来的序列，删除一些元素或不删除任何元素，而不改变其余元素的顺序。</p>

<p><strong>示例1:</strong></p>

<pre>
<strong>输入:</strong> arrays = [[<u>1</u>,3,<u>4</u>],
&nbsp;              [<u>1</u>,<u>4</u>,7,9]]
<strong>输出:</strong> [1,4]
<strong>解释:</strong>&nbsp;这两个数组中的最长子序列是[1,4]。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> arrays = [[<u>2</u>,<u>3</u>,<u>6</u>,8],
&nbsp;              [1,<u>2</u>,<u>3</u>,5,<u>6</u>,7,10],
&nbsp;              [<u>2</u>,<u>3</u>,4,<u>6</u>,9]]
<strong>输出:</strong> [2,3,6]
<strong>解释:</strong>&nbsp;这三个数组中的最长子序列是 [2,3,6]。
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> arrays = [[1,2,3,4,5],
&nbsp;              [6,7,8]]
<strong>输出:</strong> []
<strong>解释:</strong>&nbsp;这两个数组之间没有公共子序列。
</pre>

<p>&nbsp;</p>

<p><strong>限制条件:</strong></p>

<ul>
	<li><code>2 &lt;= arrays.length &lt;= 100</code></li>
	<li><code>1 &lt;= arrays[i].length &lt;= 100</code></li>
	<li><code>1 &lt;= arrays[i][j] &lt;= 100</code></li>
	<li><code>arrays[i]</code> 是严格递增排序.</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 多路归并求公共子序列在数组个数较多时实现繁琐。值域仅为 $[1,100]$，且每行严格递增，一个值至多在每行出现一次。
>
> 统计每个值在多少行中出现，出现次数等于行数者即为全体公共元素，按值从小到大输出即最长公共子序列。

我们注意到，元素的范围是 $[1, 100]$，我们可以用一个长度为 $101$ 的数组 $\textit{cnt}$ 来记录每个元素出现的次数。

由于数组 $\textit{arrays}$ 中的每个数组都是严格递增排序的，因此，公共子序列的元素必然是单调递增，并且这些元素的出现次数都等于 $\textit{arrays}$ 的长度。

因此，我们可以遍历 $\textit{arrays}$ 中的每个数组，统计每个元素的出现次数，最后，从小到大遍历 $\textit{cnt}$ 的每个元素，如果出现次数等于 $\textit{arrays}$ 的长度，那么这个元素就是公共子序列的元素之一，我们将其加入答案数组中。

遍历结束后，返回答案数组即可。

时间复杂度 $O(M + N)$，空间复杂度 $O(M)$。其中 $M$ 为元素的范围，本题中 $M = 101$，而 $N$ 为数组所有元素的个数。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Multi-pointer merging is clumsy with many arrays. Values lie in $[1,100]$ and each row is strictly increasing, so a value appears at most once per row.
>
> Count how many rows contain each value; those whose count equals the number of arrays form the LCS, already in increasing order.

We note that the range of elements is $[1, 100]$, so we can use an array $\textit{cnt}$ of length $101$ to record the number of occurrences of each element.

Since each array in $\textit{arrays}$ is strictly increasing, the elements of the common subsequence must be monotonically increasing, and the number of occurrences of these elements must be equal to the length of $\textit{arrays}$.

Therefore, we can traverse each array in $\textit{arrays}$ and count the number of occurrences of each element. Finally, traverse each element of $\textit{cnt}$ from smallest to largest. If the number of occurrences is equal to the length of $\textit{arrays}$, then this element is one of the elements of the common subsequence, and we add it to the answer array.

After the traversal, return the answer array.

The time complexity is $O(M + N)$, and the space complexity is $O(M)$, where $M$ is the range of elements, and in this problem, $M = 101$, and $N$ is the total number of elements in the arrays.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入多个递增数组 arrays"]) --> A["初始化长度 101 的频次数组 cnt"]
    A --> B["遍历每个数组中的每个元素 x，累加 cnt[x]++"]
    B --> C["从 1 到 100 扫描计数数组 cnt"]
    C --> D{"cnt[v] 等于数组个数 arrays.length?"}
    D -->|"是"| E["将 v 加入结果数组 ans"]
    D -->|"否"| F["跳过 v"]
    E --> G{"扫描完 1..100?"}
    F --> G
    G -->|"否"| C
    G -->|"是"| Z(["返回公共子序列 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1940 Longest Common Subsequence Between Sorted Arrays.js](./1940%20Longest%20Common%20Subsequence%20Between%20Sorted%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-common-subsequence-between-sorted-arrays/description/
 */

/**
 * @param {number[][]} arrays
 * @return {number[]}
 */
var longestCommonSubsequence = function (arrays) {
    const cnt = Array(101).fill(0);
    for (const row of arrays) {
        for (const x of row) {
            ++cnt[x];
        }
    }
    const ans = [];
    for (let i = 0; i < 101; ++i) {
        if (cnt[i] === arrays.length) {
            ans.push(i);
        }
    }
    return ans;
};
```

### Go

> 源码：[1940 Longest Common Subsequence Between Sorted Arrays.go](./1940%20Longest%20Common%20Subsequence%20Between%20Sorted%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/longest-common-subsequence-between-sorted-arrays/description/

func longestCommonSubsequence(arrays [][]int) (ans []int) {
	cnt := [101]int{}
	for _, row := range arrays {
		for _, x := range row {
			cnt[x]++
		}
	}
	for x, v := range cnt {
		if v == len(arrays) {
			ans = append(ans, x)
		}
	}
	return
}
```

### Rust

> 源码：[1940 Longest Common Subsequence Between Sorted Arrays.rs](./1940%20Longest%20Common%20Subsequence%20Between%20Sorted%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-common-subsequence-between-sorted-arrays/description/

impl Solution {
    pub fn longest_common_subsequence(arrays: Vec<Vec<i32>>) -> Vec<i32> {
        let mut cnt = [0usize; 101];
        let total = arrays.len();
        for row in arrays {
            for x in row {
                cnt[x as usize] += 1;
            }
        }
        (1..=100)
            .filter(|&x| cnt[x] == total)
            .map(|x| x as i32)
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1940](https://leetcode.cn/problems/longest-common-subsequence-between-sorted-arrays/description/) · [LeetCode #1940](https://leetcode.com/problems/longest-common-subsequence-between-sorted-arrays/description/)。
