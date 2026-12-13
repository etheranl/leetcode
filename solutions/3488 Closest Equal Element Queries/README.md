# [3488. 距离最小相等元素查询 (Closest Equal Element Queries)](https://leetcode.cn/problems/closest-equal-element-queries/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/closest-equal-element-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/closest-equal-element-queries/description/) | 源码：[JavaScript](./3488%20Closest%20Equal%20Element%20Queries.js) · [Go](./3488%20Closest%20Equal%20Element%20Queries.go) · [Rust](./3488%20Closest%20Equal%20Element%20Queries.rs)

## 题目描述

<p>给你一个&nbsp;<strong>环形&nbsp;</strong>数组&nbsp;<code>nums</code>&nbsp;和一个数组&nbsp;<code>queries</code>&nbsp;。</p>

<p>对于每个查询&nbsp;<code>i</code>&nbsp;，你需要找到以下内容：</p>

<ul>
	<li>数组&nbsp;<code>nums</code>&nbsp;中下标&nbsp;<code>queries[i]</code>&nbsp;处的元素与&nbsp;<strong>任意&nbsp;</strong>其他下标&nbsp;<code>j</code>（满足&nbsp;<code>nums[j] == nums[queries[i]]</code>）之间的&nbsp;<strong>最小&nbsp;</strong>距离。如果不存在这样的下标&nbsp;<code>j</code>，则该查询的结果为 <code>-1</code> 。</li>
</ul>

<p>返回一个数组&nbsp;<code>answer</code>，其大小与&nbsp;<code>queries</code>&nbsp;相同，其中&nbsp;<code>answer[i]</code>&nbsp;表示查询<code>i</code>的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,3,1,4,1,3,2], queries = [0,3,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,-1,3]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>查询 0：下标&nbsp;<code>queries[0] = 0</code>&nbsp;处的元素为&nbsp;<code>nums[0] = 1</code>&nbsp;。最近的相同值下标为 2，距离为 2。</li>
	<li>查询 1：下标&nbsp;<code>queries[1] = 3</code>&nbsp;处的元素为&nbsp;<code>nums[3] = 4</code>&nbsp;。不存在其他包含值 4 的下标，因此结果为 -1。</li>
	<li>查询 2：下标&nbsp;<code>queries[2] = 5</code>&nbsp;处的元素为&nbsp;<code>nums[5] = 3</code>&nbsp;。最近的相同值下标为 1，距离为 3（沿着循环路径：<code>5 -&gt; 6 -&gt; 0 -&gt; 1</code>）。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4], queries = [0,1,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">[-1,-1,-1,-1]</span></p>

<p><strong>解释：</strong></p>

<p>数组&nbsp;<code>nums</code>&nbsp;中的每个值都是唯一的，因此没有下标与查询的元素值相同。所有查询的结果均为 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= queries.length &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>0 &lt;= queries[i] &lt; nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：环形数组 + 哈希表

> **思考**
>
> 环形数组上查询每个下标到最近相同值的距离。 $n,q\le 10^5$，不能对每个询问扫描。
>
> 把数组复制一份接到后面，环就变成直线上的相邻两次出现。
>
> 正反各扫一遍，用哈希表记左右最近同值，写入 $d$。原下标取 $d[i]$ 与 $d[i+n]$ 的较小者；距离 $\ge n$ 表示只有自己，答案为 $-1$。

根据题目描述，我们需要找出数组每个元素与上一个相同元素的最小距离，以及与下一个相同元素的最小距离。并且，由于数组是循环的，所以我们需要考虑数组的环形特性，我们可以将数组扩展为原数组的两倍，然后使用哈希表 $\textit{left}$ 和 $\textit{right}$ 分别记录每个元素上一次出现的位置和下一次出现的位置，计算出每个位置的元素与另一个相同元素的最小距离，记录在数组 $d$ 中。最后，我们遍历查询，对于每个查询 $i$，我们取 $d[i]$ 和 $d[i+n]$ 中的最小值，如果该值大于等于 $n$，则说明不存在与查询元素相同的元素，返回 $-1$，否则返回该值。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Circular Array + Hash Table

> **Thinking**
>
> On a circular array we want the distance from each queried index to the nearest equal value. $n,q\le 10^5$ forbids a scan per query.
>
> Concatenating a second copy unfolds the circle into nearest occurrences on a line.
>
> Forward and backward passes store the closest same value in $d$. Index $i$ takes $\min(d[i],d[i+n])$; a distance $\ge n$ means the value is unique and the answer is $-1$.

According to the problem description, we need to find the minimum distance between each element in the array and its previous identical element, as well as the minimum distance to its next identical element. Since the array is circular, we need to consider the circular nature of the array. We can extend the array to twice its original length, and then use hash tables $\textit{left}$ and $\textit{right}$ to record the positions where each element last appeared and will next appear, respectively. We calculate the minimum distance between each position's element and another identical element, recording it in the array $d$. Finally, we traverse the queries, and for each query $i$, we take the minimum value of $d[i]$ and $d[i+n]$. If this value is greater than or equal to $n$, it means there is no element identical to the queried element, so we return $-1$; otherwise, we return the value.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入循环数组 nums 与 queries"]) --> A["将数组倍长至 2n 展平环形结构"]
    A --> B["正序扫描用哈希表记左侧最近同值距离"]
    B --> C["倒序扫描用哈希表记右侧最近同值距离，取更小值存 d"]
    C --> D["对查询 q 取 min(d[q], d[q+n])，若 ≥ n 则取 -1"]
    D --> Z(["返回所有查询最短距离"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3488 Closest Equal Element Queries.js](./3488%20Closest%20Equal%20Element%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/closest-equal-element-queries/description/
 */

/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @return {number[]}
 */
function solveQueries(nums, queries) {
    const n = nums.length;
    const m = n * 2;
    const d = Array(m).fill(m);
    const left = new Map();
    for(let i = 0; i < m; i++){
        const x = nums[i % n];
        if (left.has(x)) {
            d[i] = Math.min(d[i], i - left.get(x));
        }
        left.set(x, i);
    }
    const right = new Map();
    for(let i = m - 1; i >= 0; i--){
        const x = nums[i % n];
        if (right.has(x)) {
            d[i] = Math.min(d[i], right.get(x) - i);
        }
        right.set(x, i);
    }
    for(let i = 0; i < n; i++){
        d[i] = Math.min(d[i], d[i + n]);
    }
    return queries.map((query)=>d[query] >= n ? -1 : d[query]);
}
```

### Go

> 源码：[3488 Closest Equal Element Queries.go](./3488%20Closest%20Equal%20Element%20Queries.go)

```go
// @desc see:https://leetcode.com/problems/closest-equal-element-queries/description/

func solveQueries(nums []int, queries []int) []int {
	n := len(nums)
	m := n * 2
	d := make([]int, m)
	for i := range d {
		d[i] = m
	}

	left := make(map[int]int)
	for i := 0; i < m; i++ {
		x := nums[i%n]
		if idx, exists := left[x]; exists {
			d[i] = min(d[i], i-idx)
		}
		left[x] = i
	}

	right := make(map[int]int)
	for i := m - 1; i >= 0; i-- {
		x := nums[i%n]
		if idx, exists := right[x]; exists {
			d[i] = min(d[i], idx-i)
		}
		right[x] = i
	}

	for i := 0; i < n; i++ {
		d[i] = min(d[i], d[i+n])
	}

	ans := make([]int, len(queries))
	for i, query := range queries {
		if d[query] >= n {
			ans[i] = -1
		} else {
			ans[i] = d[query]
		}
	}
	return ans
}
```

### Rust

> 源码：[3488 Closest Equal Element Queries.rs](./3488%20Closest%20Equal%20Element%20Queries.rs)

```rust
// @desc see:https://leetcode.com/problems/closest-equal-element-queries/description/

use std::collections::HashMap;

impl Solution {
    pub fn solve_queries(nums: Vec<i32>, queries: Vec<i32>) -> Vec<i32> {
        let n = nums.len();
        let m = n * 2;
        let mut d = vec![m as i32; m];
        let mut left = HashMap::new();

        for i in 0..m {
            let x = nums[i % n];
            if let Some(&l) = left.get(&x) {
                d[i] = d[i].min((i - l) as i32);
            }
            left.insert(x, i);
        }

        let mut right = HashMap::new();

        for i in (0..m).rev() {
            let x = nums[i % n];
            if let Some(&r) = right.get(&x) {
                d[i] = d[i].min((r - i) as i32);
            }
            right.insert(x, i);
        }

        for i in 0..n {
            d[i] = d[i].min(d[i + n]);
        }

        queries
            .iter()
            .map(|&query| {
                if d[query as usize] >= n as i32 {
                    -1
                } else {
                    d[query as usize]
                }
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3488](https://leetcode.cn/problems/closest-equal-element-queries/description/) · [LeetCode #3488](https://leetcode.com/problems/closest-equal-element-queries/description/)。
