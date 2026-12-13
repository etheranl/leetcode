# [3159. 查询数组中元素的出现位置 (Find Occurrences of an Element in an Array)](https://leetcode.cn/problems/find-occurrences-of-an-element-in-an-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/find-occurrences-of-an-element-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-occurrences-of-an-element-in-an-array/description/) | 源码：[JavaScript](./3159%20Find%20Occurrences%20of%20an%20Element%20in%20an%20Array.js) · [Go](./3159%20Find%20Occurrences%20of%20an%20Element%20in%20an%20Array.go) · [Rust](./3159%20Find%20Occurrences%20of%20an%20Element%20in%20an%20Array.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;，一个整数数组&nbsp;<code>queries</code>&nbsp;和一个整数&nbsp;<code>x</code>&nbsp;。</p>

<p>对于每个查询&nbsp;<code>queries[i]</code>&nbsp;，你需要找到&nbsp;<code>nums</code>&nbsp;中第&nbsp;<code>queries[i]</code>&nbsp;个&nbsp;<code>x</code>&nbsp;的位置，并返回它的下标。如果数组中&nbsp;<code>x</code>&nbsp;的出现次数少于&nbsp;<code>queries[i]</code>&nbsp;，该查询的答案为 -1 。</p>

<p>请你返回一个整数数组&nbsp;<code>answer</code>&nbsp;，包含所有查询的答案。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,3,1,7], queries = [1,3,2,4], x = 1</span></p>

<p><span class="example-io"><b>输出：</b>[0,-1,2,-1]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第 1 个查询，第一个 1 出现在下标 0 处。</li>
	<li>第 2 个查询，<code>nums</code>&nbsp;中只有两个 1 ，所以答案为 -1 。</li>
	<li>第 3 个查询，第二个 1 出现在下标 2 处。</li>
	<li>第 4 个查询，<code>nums</code>&nbsp;中只有两个 1 ，所以答案为 -1 。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3], queries = [10], x = 5</span></p>

<p><span class="example-io"><b>输出：</b>[-1]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>第 1 个查询，<code>nums</code>&nbsp;中没有 5 ，所以答案为 -1 。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length, queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i], x &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 询问第 $i$ 次出现的 $x$ 的下标。每次从左扫描到第 $i$ 次是 $O(nm)$。
>
> 所有出现位置可预处理成数组 $\textit{ids}$，询问变成一次下标访问。
>
> 先收集 $v=x$ 的下标，再对每个 $i$ 返回 $\textit{ids}[i-1]$ 或越界时的 $-1$。

根据题目描述，我们可以先遍历一遍数组 $\textit{nums}$，找出所有值为 $x$ 的元素的下标，记录在数组 $\textit{ids}$ 中。

接着遍历数组 $\textit{queries}$，对于每个查询 $i$，如果 $i - 1$ 小于 $\textit{ids}$ 的长度，那么答案就是 $\textit{ids}[i - 1]$，否则答案就是 $-1$。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是数组 $\textit{nums}$ 和数组 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Queries ask for the index of the $i$-th occurrence of $x$. Scanning from the left per query is $O(nm)$.
>
> All occurrence indices fit in an array $\textit{ids}$, after which a query is one lookup.
>
> Collect indices of $x$, then return $\textit{ids}[i-1]$ or $-1$ when $i$ is too large.

According to the problem description, we can first traverse the array `nums` to find the indices of all elements with a value of $x$, and record them in the array $\textit{ids}$.

Next, we traverse the array `queries`. For each query $i$, if $i - 1$ is less than the length of $\textit{ids}$, then the answer is `ids[i - 1]`, otherwise, the answer is $-1$.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the lengths of the arrays $\textit{nums}$ and $\textit{queries}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, queries, x"]) --> A["遍历 nums 收集等于 x 的下标到 ids"]
    A --> B["遍历每个查询次数 i"]
    B --> C{"i ≤ ids.length?"}
    C -->|"是"| D["记录 ids[i - 1]"]
    C -->|"否"| E["记录 -1"]
    D --> B
    E --> B
    B --> Z(["返回查询结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3159 Find Occurrences of an Element in an Array.js](./3159%20Find%20Occurrences%20of%20an%20Element%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-occurrences-of-an-element-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @param {number} x
 * @return {number[]}
 */
function occurrencesOfElement(nums, queries, x) {
    const ids = nums.map((v, i)=>v === x ? i : -1).filter((v)=>v !== -1);
    return queries.map((i)=>ids[i - 1] ?? -1);
}
```

### Go

> 源码：[3159 Find Occurrences of an Element in an Array.go](./3159%20Find%20Occurrences%20of%20an%20Element%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-occurrences-of-an-element-in-an-array/description/

func occurrencesOfElement(nums []int, queries []int, x int) (ans []int) {
	ids := []int{}
	for i, v := range nums {
		if v == x {
			ids = append(ids, i)
		}
	}
	for _, i := range queries {
		if i-1 < len(ids) {
			ans = append(ans, ids[i-1])
		} else {
			ans = append(ans, -1)
		}
	}
	return
}
```

### Rust

> 源码：[3159 Find Occurrences of an Element in an Array.rs](./3159%20Find%20Occurrences%20of%20an%20Element%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-occurrences-of-an-element-in-an-array/description/

impl Solution {
    pub fn occurrences_of_element(nums: Vec<i32>, queries: Vec<i32>, x: i32) -> Vec<i32> {
        let mut nums = nums;
        let nums = &mut *nums;
        let mut count = 0;

        for i in 0..nums.len() {
            if nums[i] == x {
                nums[count] = i as _;
                count += 1;
            }
        }

        let indices = &mut nums[..count];

        queries
            .into_iter()
            .map(|i| indices.get(i.cast_unsigned() as usize - 1).copied().unwrap_or(-1))
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3159](https://leetcode.cn/problems/find-occurrences-of-an-element-in-an-array/description/) · [LeetCode #3159](https://leetcode.com/problems/find-occurrences-of-an-element-in-an-array/description/)。
