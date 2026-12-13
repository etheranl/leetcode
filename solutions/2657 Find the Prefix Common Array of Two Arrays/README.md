# [2657. 找到两个数组的前缀公共数组 (Find the Prefix Common Array of Two Arrays)](https://leetcode.cn/problems/find-the-prefix-common-array-of-two-arrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-prefix-common-array-of-two-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-prefix-common-array-of-two-arrays/description/) | 源码：[JavaScript](./2657%20Find%20the%20Prefix%20Common%20Array%20of%20Two%20Arrays.js) · [Go](./2657%20Find%20the%20Prefix%20Common%20Array%20of%20Two%20Arrays.go) · [Rust](./2657%20Find%20the%20Prefix%20Common%20Array%20of%20Two%20Arrays.rs)

## 题目描述

<p>给你两个下标从 <strong>0</strong>&nbsp;开始长度为 <code>n</code>&nbsp;的整数排列&nbsp;<code>A</code> 和&nbsp;<code>B</code>&nbsp;。</p>

<p><code>A</code>&nbsp;和&nbsp;<code>B</code>&nbsp;的 <strong>前缀公共数组</strong>&nbsp;定义为数组&nbsp;<code>C</code>&nbsp;，其中&nbsp;<code>C[i]</code>&nbsp;是数组&nbsp;<code>A</code> 和&nbsp;<code>B</code>&nbsp;到下标为&nbsp;<code>i</code>&nbsp;之前公共元素的数目。</p>

<p>请你返回 <code>A</code>&nbsp;和 <code>B</code>&nbsp;的 <strong>前缀公共数组</strong>&nbsp;。</p>

<p>如果一个长度为 <code>n</code>&nbsp;的数组包含 <code>1</code>&nbsp;到 <code>n</code>&nbsp;的元素恰好一次，我们称这个数组是一个长度为 <code>n</code>&nbsp;的 <strong>排列</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>A = [1,3,2,4], B = [3,1,2,4]
<b>输出：</b>[0,2,3,4]
<b>解释：</b>i = 0：没有公共元素，所以 C[0] = 0 。
i = 1：1 和 3 是两个数组的前缀公共元素，所以 C[1] = 2 。
i = 2：1，2 和 3 是两个数组的前缀公共元素，所以 C[2] = 3 。
i = 3：1，2，3 和 4 是两个数组的前缀公共元素，所以 C[3] = 4 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>A = [2,3,1], B = [3,1,2]
<b>输出：</b>[0,1,3]
<b>解释：</b>i = 0：没有公共元素，所以 C[0] = 0 。
i = 1：只有 3 是公共元素，所以 C[1] = 1 。
i = 2：1，2 和 3 是两个数组的前缀公共元素，所以 C[2] = 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= A.length == B.length == n &lt;= 50</code></li>
	<li><code>1 &lt;= A[i], B[i] &lt;= n</code></li>
	<li>题目保证&nbsp;<code>A</code>&nbsp;和&nbsp;<code>B</code>&nbsp;两个数组都是&nbsp;<code>n</code>&nbsp;个元素的排列。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 两个排列的前缀公共元素个数。每次重建集合求交， $n \le 50$ 可行，但前缀只增长一个元素。
>
> 分别计数 $A$、 $B$ 的出现，对值域 $[1,n]$ 取 $\min$ 再求和，即当前公共个数。

我们可以使用两个数组 $\textit{cnt1}$ 和 $\textit{cnt2}$ 分别记录数组 $A$ 和 $B$ 中每个元素出现的次数，用数组 $\textit{ans}$ 记录答案。

遍历数组 $A$ 和 $B$，将 $A[i]$ 在 $\textit{cnt1}$ 中出现次数加一，将 $B[i]$ 在 $\textit{cnt2}$ 中出现次数加一。然后枚举 $j \in [1,n]$，计算 $\textit{cnt1}$ 和 $\textit{cnt2}$ 中每个元素 $j$ 出现次数的最小值，累加到 $\textit{ans}[i]$ 中。

遍历结束后，返回答案数组 $\textit{ans}$ 即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $A$ 和 $B$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> We need the size of the intersection of two permutation prefixes. Rebuilding sets each time works for $n \le 50$, but a prefix grows by one element.
>
> Count occurrences in $A$ and $B$ and sum $\min$ over $[1,n]$ to obtain the current common count.

We can use two arrays $\textit{cnt1}$ and $\textit{cnt2}$ to record the occurrence times of each element in arrays $A$ and $B$ respectively, and use an array $\textit{ans}$ to record the answer.

Traverse arrays $A$ and $B$, increment the occurrence times of $A[i]$ in $\textit{cnt1}$, and increment the occurrence times of $B[i]$ in $\textit{cnt2}$. Then enumerate $j \in [1,n]$, calculate the minimum occurrence times of each element $j$ in $\textit{cnt1}$ and $\textit{cnt2}$, and accumulate them into $\textit{ans}[i]$.

After the traversal, return the answer array $\textit{ans}$.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of arrays $A$ and $B$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排列 A 与 B"]) --> A["初始化计数数组 cnt1, cnt2 与 ans"]
    A --> B["遍历下标 i = 0 到 n-1"]
    B --> C["分别自增 cnt1[A[i]] 与 cnt2[B[i]]"]
    C --> D["遍历值域 j = 1..n 累加 min(cnt1[j], cnt2[j])"]
    D --> E["将公共元素个数写入 ans[i]"]
    E -->|"继续遍历"| B
    E -->|"全部处理"| Z(["返回前缀公共数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2657 Find the Prefix Common Array of Two Arrays.js](./2657%20Find%20the%20Prefix%20Common%20Array%20of%20Two%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-prefix-common-array-of-two-arrays/description/
 */

/**
 * @param {number[]} A
 * @param {number[]} B
 * @return {number[]}
 */
function findThePrefixCommonArray(A, B) {
    const n = A.length;
    const cnt1 = Array(n + 1).fill(0);
    const cnt2 = Array(n + 1).fill(0);
    const ans = Array(n).fill(0);
    for(let i = 0; i < n; ++i){
        ++cnt1[A[i]];
        ++cnt2[B[i]];
        for(let j = 1; j <= n; ++j){
            ans[i] += Math.min(cnt1[j], cnt2[j]);
        }
    }
    return ans;
}
```

### Go

> 源码：[2657 Find the Prefix Common Array of Two Arrays.go](./2657%20Find%20the%20Prefix%20Common%20Array%20of%20Two%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/find-the-prefix-common-array-of-two-arrays/description/

func findThePrefixCommonArray(A []int, B []int) []int {
	n := len(A)
	cnt1 := make([]int, n+1)
	cnt2 := make([]int, n+1)
	ans := make([]int, n)
	for i, a := range A {
		b := B[i]
		cnt1[a]++
		cnt2[b]++
		for j := 1; j <= n; j++ {
			ans[i] += min(cnt1[j], cnt2[j])
		}
	}
	return ans
}
```

### Rust

> 源码：[2657 Find the Prefix Common Array of Two Arrays.rs](./2657%20Find%20the%20Prefix%20Common%20Array%20of%20Two%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-prefix-common-array-of-two-arrays/description/

impl Solution {
    pub fn find_the_prefix_common_array(a: Vec<i32>, b: Vec<i32>) -> Vec<i32> {
        let n = a.len();
        let mut ans = vec![0; n];
        let mut cnt1 = vec![0; n + 1];
        let mut cnt2 = vec![0; n + 1];
        for i in 0..n {
            cnt1[a[i] as usize] += 1;
            cnt2[b[i] as usize] += 1;
            for j in 1..=n {
                ans[i] += std::cmp::min(cnt1[j], cnt2[j]);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2657](https://leetcode.cn/problems/find-the-prefix-common-array-of-two-arrays/description/) · [LeetCode #2657](https://leetcode.com/problems/find-the-prefix-common-array-of-two-arrays/description/)。
