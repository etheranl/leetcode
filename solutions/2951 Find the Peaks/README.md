# [2951. 找出峰值 (Find the Peaks)](https://leetcode.cn/problems/find-the-peaks/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-peaks/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-peaks/description/) | 源码：[JavaScript](./2951%20Find%20the%20Peaks.js) · [Go](./2951%20Find%20the%20Peaks.go) · [Rust](./2951%20Find%20the%20Peaks.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的数组 <code>mountain</code> 。你的任务是找出数组&nbsp;<code>mountain</code> 中的所有 <strong>峰值</strong>。</p>

<p>以数组形式返回给定数组中 <strong>峰值</strong> 的下标，<strong>顺序不限</strong> 。</p>

<p><strong>注意：</strong></p>

<ul>
	<li><strong>峰值</strong> 是指一个严格大于其相邻元素的元素。</li>
	<li>数组的第一个和最后一个元素 <strong>不</strong> 是峰值。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>mountain = [2,4,4]
<strong>输出：</strong>[]
<strong>解释：</strong>mountain[0] 和 mountain[2] 不可能是峰值，因为它们是数组的第一个和最后一个元素。
mountain[1] 也不可能是峰值，因为它不严格大于 mountain[2] 。
因此，答案为 [] 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>mountain = [1,4,3,8,5]
<strong>输出：</strong>[1,3]
<strong>解释：</strong>mountain[0] 和 mountain[4] 不可能是峰值，因为它们是数组的第一个和最后一个元素。
mountain[2] 也不可能是峰值，因为它不严格大于 mountain[3] 和 mountain[1] 。
但是 mountain[1] 和 mountain[3] 严格大于它们的相邻元素。
因此，答案是 [1,3] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= mountain.length &lt;= 100</code></li>
	<li><code>1 &lt;= mountain[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：直接遍历

> **思考**
>
> 峰值定义为两侧都严格更小的内部下标。 $n \le 100$，从 $1$ 扫到 $n-2$ 比较三元组即可。
>
> 两端依题意不是峰值，无需特判边界以外的情况。

我们直接遍历下标 $i \in [1, n-2]$，对于每个下标 $i$，如果满足 $\textit{mountain}[i-1] < \textit{mountain}[i]$ 并且 $\textit{mountain}[i + 1] < \textit{mountain}[i]$，那么 $\textit{mountain}[i]$ 就是一个峰值，我们将下标 $i$ 加入答案数组中。

遍历结束后，返回答案数组即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Direct Traversal

> **Thinking**
>
> A peak is an interior index strictly larger than both neighbors. $n \le 100$, so a scan from $1$ to $n-2$ comparing triples suffices.
>
> The endpoints are never peaks by definition.

We directly traverse the index $i \in [1, n-2]$. For each index $i$, if $\textit{mountain}[i-1] < \textit{mountain}[i]$ and $\textit{mountain}[i + 1] < \textit{mountain}[i]$, then $\textit{mountain}[i]$ is a peak, and we add index $i$ to the answer array.

After the traversal ends, we return the answer array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 mountain"]) --> A["初始化 ans=[]，下标 i=1"]
    A --> B{"i 小于 n-1?"}
    B -->|"否"| Z(["返回 ans"])
    B -->|"是"| C{"mountain[i] 大于两侧相邻元素?"}
    C -->|"是"| D["将 i 加入 ans"]
    C -->|"否"| E["i 自增 1"]
    D --> E
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2951 Find the Peaks.js](./2951%20Find%20the%20Peaks.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-peaks/description/
 */

/**
 * @param {number[]} mountain
 * @return {number[]}
 */
function findPeaks(mountain) {
    const ans = [];
    for(let i = 1; i < mountain.length - 1; ++i){
        if (mountain[i - 1] < mountain[i] && mountain[i + 1] < mountain[i]) {
            ans.push(i);
        }
    }
    return ans;
}
```

### Go

> 源码：[2951 Find the Peaks.go](./2951%20Find%20the%20Peaks.go)

```go
// @desc see:https://leetcode.com/problems/find-the-peaks/description/

func findPeaks(mountain []int) (ans []int) {
	for i := 1; i < len(mountain)-1; i++ {
		if mountain[i-1] < mountain[i] && mountain[i+1] < mountain[i] {
			ans = append(ans, i)
		}
	}
	return
}
```

### Rust

> 源码：[2951 Find the Peaks.rs](./2951%20Find%20the%20Peaks.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-peaks/description/

impl Solution {
    pub fn find_peaks(mountain: Vec<i32>) -> Vec<i32> {
        (1..mountain.len().checked_sub(1).unwrap())
            .filter_map(|i| (mountain[i] > mountain[i - 1].max(mountain[i + 1])).then_some(i as _))
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2951](https://leetcode.cn/problems/find-the-peaks/description/) · [LeetCode #2951](https://leetcode.com/problems/find-the-peaks/description/)。
