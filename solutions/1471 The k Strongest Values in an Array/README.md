# [1471. 数组中的 k 个最强值 (The k Strongest Values in an Array)](https://leetcode.cn/problems/the-k-strongest-values-in-an-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/the-k-strongest-values-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-k-strongest-values-in-an-array/description/) | 源码：[JavaScript](./1471%20The%20k%20Strongest%20Values%20in%20an%20Array.js) · [Go](./1471%20The%20k%20Strongest%20Values%20in%20an%20Array.go) · [Rust](./1471%20The%20k%20Strongest%20Values%20in%20an%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>arr</code> 和一个整数 <code>k</code> 。</p>

<p>设 <code>m</code> 为数组的中位数，只要满足下述两个前提之一，就可以判定 <code>arr[i]</code> 的值比 <code>arr[j]</code> 的值更强：</p>

<ul>
	<li>&nbsp;<code>|arr[i] - m| &gt; |arr[j]&nbsp;- m|</code></li>
	<li>&nbsp;<code>|arr[i] - m| == |arr[j] - m|</code>，且 <code>arr[i] &gt; arr[j]</code></li>
</ul>

<p>请返回由数组中最强的 <code>k</code> 个值组成的列表。答案可以以 <strong>任意顺序</strong> 返回。</p>

<p><strong>中位数</strong> 是一个有序整数列表中处于中间位置的值。形式上，如果列表的长度为 <code>n</code> ，那么中位数就是该有序列表（下标从 0 开始）中位于 <code>((n - 1) / 2)</code> 的元素。</p>

<ul>
	<li>例如 <code>arr =&nbsp;[6, -3, 7, 2, 11]</code>，<code>n = 5</code>：数组排序后得到 <code>arr = [-3, 2, 6, 7, 11]</code> ，数组的中间位置为 <code>m = ((5 - 1) / 2) = 2</code> ，中位数 <code>arr[m]</code> 的值为 <code>6</code> 。</li>
	<li>例如 <code>arr =&nbsp;[-7, 22, 17, 3]</code>，<code>n = 4</code>：数组排序后得到&nbsp;<code>arr = [-7, 3, 17, 22]</code> ，数组的中间位置为&nbsp;<code>m = ((4 - 1) / 2) = 1</code> ，中位数 <code>arr[m]</code> 的值为 <code>3</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2,3,4,5], k = 2
<strong>输出：</strong>[5,1]
<strong>解释：</strong>中位数为 3，按从强到弱顺序排序后，数组变为 [5,1,4,2,3]。最强的两个元素是 [5, 1]。[1, 5] 也是正确答案。
注意，尽管 |5 - 3| == |1 - 3| ，但是 5 比 1 更强，因为 5 &gt; 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,1,3,5,5], k = 2
<strong>输出：</strong>[5,5]
<strong>解释：</strong>中位数为 3, 按从强到弱顺序排序后，数组变为 [5,5,1,1,3]。最强的两个元素是 [5, 5]。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [6,7,11,7,6,8], k = 5
<strong>输出：</strong>[11,8,6,6,7]
<strong>解释：</strong>中位数为 7, 按从强到弱顺序排序后，数组变为 [11,8,6,6,7,7]。
[11,8,6,6,7] 的任何排列都是正确答案。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= arr[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= arr.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 强度由与中位数的距离决定，并列取较大值。 $n\le 10^5$，先排序得到中位数 $m=\textit{arr}[(n-1)//2]$，再按 $(-|x-m|,-x)$ 排序取前 $k$ 个。

我们首先对数组 $\textit{arr}$ 进行排序，然后找到数组的中位数 $m$。

接下来，我们按照题目描述的规则对数组进行排序，最后返回数组的前 $k$ 个元素即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Strength is distance to the median, ties broken by value. $n\le 10^5$. Sort to read $m=\textit{arr}[(n-1)//2]$, then sort by $(-|x-m|,-x)$ and take $k$ elements.

We first sort the array $\textit{arr}$ and then find the median $m$ of the array.

Next, we sort the array according to the rules described in the problem, and finally return the first $k$ elements of the array.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arr 与 k"]) --> A["升序排序 arr"]
    A --> B["取中位数 m = arr[(n - 1) // 2]"]
    B --> C["按 abs(x - m) 降序、相等时按 x 降序排序"]
    C --> Z(["返回排序后前 k 个元素"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1471 The k Strongest Values in an Array.js](./1471%20The%20k%20Strongest%20Values%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/the-k-strongest-values-in-an-array/description/
 */

/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number[]}
 */
function getStrongest(arr, k) {
    arr.sort((a, b)=>a - b);
    const m = arr[arr.length - 1 >> 1];
    return arr.sort((a, b)=>Math.abs(b - m) - Math.abs(a - m) || b - a).slice(0, k);
}
```

### Go

> 源码：[1471 The k Strongest Values in an Array.go](./1471%20The%20k%20Strongest%20Values%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/the-k-strongest-values-in-an-array/description/

func getStrongest(arr []int, k int) []int {
	sort.Ints(arr)
	m := arr[(len(arr)-1)>>1]
	sort.Slice(arr, func(i, j int) bool {
		x, y := abs(arr[i]-m), abs(arr[j]-m)
		if x == y {
			return arr[i] > arr[j]
		}
		return x > y
	})
	return arr[:k]
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1471 The k Strongest Values in an Array.rs](./1471%20The%20k%20Strongest%20Values%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/the-k-strongest-values-in-an-array/description/

use std::cmp::Reverse;

impl Solution {
    pub fn get_strongest(arr: Vec<i32>, k: i32) -> Vec<i32> {
        let mut arr = arr;
        let n = arr.len();
        let k = k as usize;

        if k < n {
            let median = *arr.select_nth_unstable((n - 1) / 2).1;

            arr.select_nth_unstable_by_key(k, |&value| Reverse(((value - median).abs(), value)));
            arr.truncate(k);
        }

        arr
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1471](https://leetcode.cn/problems/the-k-strongest-values-in-an-array/description/) · [LeetCode #1471](https://leetcode.com/problems/the-k-strongest-values-in-an-array/description/)。
