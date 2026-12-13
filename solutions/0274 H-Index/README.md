# [274. H 指数 (H-Index)](https://leetcode.cn/problems/h-index/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`计数排序`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/h-index/description/) · [LeetCode 英文题面](https://leetcode.com/problems/h-index/description/) | 源码：[JavaScript](./274%20H-Index.js) · [Go](./274%20H-Index.go) · [Rust](./274%20H-Index.rs)

## 题目描述

<p>给你一个整数数组 <code>citations</code> ，其中 <code>citations[i]</code> 表示研究者的第 <code>i</code> 篇论文被引用的次数。计算并返回该研究者的 <strong><code>h</code><em>&nbsp;</em>指数</strong>。</p>

<p>根据维基百科上&nbsp;<a href="https://baike.baidu.com/item/h-index/3991452?fr=aladdin" target="_blank">h 指数的定义</a>：<code>h</code> 代表“高引用次数” ，一名科研人员的 <code>h</code><strong> 指数 </strong>是指他（她）至少发表了 <code>h</code> 篇论文，并且&nbsp;<strong>至少&nbsp;</strong>有 <code>h</code> 篇论文被引用次数大于等于 <code>h</code> 。如果 <code>h</code><em> </em>有多种可能的值，<strong><code>h</code> 指数 </strong>是其中最大的那个。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong><code>citations = [3,0,6,1,5]</code>
<strong>输出：</strong>3 
<strong>解释：</strong>给定数组表示研究者总共有 <code>5</code> 篇论文，每篇论文相应的被引用了 <code>3, 0, 6, 1, 5</code> 次。
&nbsp;    由于研究者有 <code>3 </code>篇论文每篇 <strong>至少 </strong>被引用了 <code>3</code> 次，其余两篇论文每篇被引用 <strong>不多于</strong> <code>3</code> 次，所以她的 <em>h </em>指数是 <code>3</code>。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>citations = [1,3,1]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == citations.length</code></li>
	<li><code>1 &lt;= n &lt;= 5000</code></li>
	<li><code>0 &lt;= citations[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> $h$ 指数是最大的 $h$ 使得至少 $h$ 篇论文引用不少于 $h$。降序排序后， $\textit{citations}[h-1]\ge h$ 即满足，从大到小找第一个即可。

我们可以先对数组 $\textit{citations}$ 按照元素值从大到小进行排序。然后我们从大到小枚举 $h$ 值，如果某个 $h$ 值满足 $\textit{citations}[h-1] \geq h$，则说明有至少 $h$ 篇论文分别被引用了至少 $h$ 次，直接返回 $h$ 即可。如果没有找到这样的 $h$ 值，说明所有的论文都没有被引用，返回 $0$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组 $\textit{citations}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> The $h$-index is the largest $h$ such that at least $h$ papers have $\ge h$ citations. After sorting descending, $\textit{citations}[h-1]\ge h$ is the test; search $h$ from large to small.

We can sort the array $\textit{citations}$ in descending order. Then we enumerate the value $h$ from large to small, if there is an $h$ value satisfying $\textit{citations}[h-1] \geq h$, it means that there are at least $h$ papers that have been cited at least $h$ times, just return $h$ directly. If we cannot find such an $h$ value, it means that all the papers have not been cited, return $0$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{citations}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入引用次数数组 citations"]) --> A["对 citations 进行降序排序"]
    A --> B["从大到小枚举候选指数 h"]
    B --> C{"citations[h - 1] ≥ h ?"}
    C -->|"是"| Z(["找到最大合法值, 返回 h"])
    C -->|"否"| D{"h 大于 0 ?"}
    D -->|"是"| B
    D -->|"否"| E(["无满足篇数, 返回 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[274 H-Index.js](./274%20H-Index.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/h-index/description/
 */

/**
 * @param {number[]} citations
 * @return {number}
 */
var hIndex = function (citations) {
  const n = citations.length, count = new Array(n + 1).fill(0);
  for (const c of citations) count[Math.min(c, n)]++;
  for (let h = n, total = 0; h >= 0; h--) {
    total += count[h];
    if (total >= h) return h;
  }
  return 0;
};
```

### Go

> 源码：[274 H-Index.go](./274%20H-Index.go)

```go
// @desc see:https://leetcode.com/problems/h-index/description/

func hIndex(citations []int) int {
	sort.Ints(citations)
	n := len(citations)
	for h := n; h > 0; h-- {
		if citations[n-h] >= h {
			return h
		}
	}
	return 0
}
```

### Rust

> 源码：[274 H-Index.rs](./274%20H-Index.rs)

```rust
// @desc see:https://leetcode.com/problems/h-index/description/

impl Solution {
    #[allow(dead_code)]
    pub fn h_index(citations: Vec<i32>) -> i32 {
        let mut citations = citations;
        citations.sort_by(|&lhs, &rhs| rhs.cmp(&lhs));

        let n = citations.len();

        for i in (1..=n).rev() {
            if citations[i - 1] >= (i as i32) {
                return i as i32;
            }
        }

        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #274](https://leetcode.cn/problems/h-index/description/) · [LeetCode #274](https://leetcode.com/problems/h-index/description/)。
