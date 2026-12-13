# [658. 找到 K 个最接近的元素 (Find K Closest Elements)](https://leetcode.cn/problems/find-k-closest-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`二分查找`、`排序`、`滑动窗口`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/find-k-closest-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-k-closest-elements/description/) | 源码：[JavaScript](./658%20Find%20K%20Closest%20Elements.js) · [Go](./658%20Find%20K%20Closest%20Elements.go) · [Rust](./658%20Find%20K%20Closest%20Elements.rs)

## 题目描述

<p>给定一个 <strong>排序好</strong> 的数组&nbsp;<code>arr</code> ，两个整数 <code>k</code> 和 <code>x</code> ，从数组中找到最靠近 <code>x</code>（两数之差最小）的 <code>k</code> 个数。返回的结果必须要是按升序排好的。</p>

<p>整数 <code>a</code> 比整数 <code>b</code> 更接近 <code>x</code> 需要满足：</p>

<ul>
	<li><code>|a - x| &lt; |b - x|</code> 或者</li>
	<li><code>|a - x| == |b - x|</code> 且 <code>a &lt; b</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2,3,4,5], k = 4, x = 3
<strong>输出：</strong>[1,2,3,4]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,1,2,3,4,5], k = 4, x = -1
<strong>输出：</strong>[1,1,2,3]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= arr.length</code></li>
	<li><code>1 &lt;= arr.length&nbsp;&lt;= 10<sup>4</sup></code><meta charset="UTF-8" /></li>
	<li><code>arr</code>&nbsp;按 <strong>升序</strong> 排列</li>
	<li><code>-10<sup>4</sup>&nbsp;&lt;= arr[i], x &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 有序数组中找与 $x$ 最接近的 $k$ 个数，结果仍要有序。按距离排序再取前 $k$ 个即可，代价是 $O(n \log n)$。
>
> 以 $|v-x|$ 为键排序，截取前 $k$ 个后再按值排序。

将 $\textit{arr}$ 中的所有元素按照与 $x$ 的距离从小到大进行排列。取前 $k$ 个元素排序后返回。

时间复杂度 $O(n \log n)$。

## Solution Explanation (English)

### Solution 1: Sort

> **Thinking**
>
> We need the $k$ closest values to $x$, reported in sorted order. Sorting by distance then taking $k$ is $O(n \log n)$.
>
> Sort by $|v-x|$, keep $k$ elements, and sort those by value.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序数组 arr, 个数 k 与目标 x"]) --> A["按与 x 的绝对差 abs(v - x) 升序排序（差同则值小优先）"]
    A --> B["截取排序后的前 k 个最接近元素"]
    B --> C["将这 k 个元素重新按数值升序排列"]
    C --> Z(["返回升序结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[658 Find K Closest Elements.js](./658%20Find%20K%20Closest%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-k-closest-elements/description/
 */

/**
 * @param {number[]} arr
 * @param {number} k
 * @param {number} x
 * @return {number[]}
 */
function findClosestElements(arr, k, x) {
    arr.sort((a, b)=>Math.abs(a - x) - Math.abs(b - x) || a - b);
    return arr.slice(0, k).sort((a, b)=>a - b);
}
```

### Go

> 源码：[658 Find K Closest Elements.go](./658%20Find%20K%20Closest%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/find-k-closest-elements/description/

func findClosestElements(arr []int, k int, x int) []int {
	sort.Slice(arr, func(i, j int) bool {
		v := abs(arr[i]-x) - abs(arr[j]-x)
		if v == 0 {
			return arr[i] < arr[j]
		}
		return v < 0
	})
	ans := arr[:k]
	sort.Ints(ans)
	return ans
}

func abs(x int) int {
	if x >= 0 {
		return x
	}
	return -x
}
```

### Rust

> 源码：[658 Find K Closest Elements.rs](./658%20Find%20K%20Closest%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/find-k-closest-elements/description/

impl Solution {
    pub fn find_closest_elements(arr: Vec<i32>, k: i32, x: i32) -> Vec<i32> {
        let mut arr = arr;
        arr.sort_by_key(|&v| ((v - x).abs(), v));
        arr.truncate(k as usize);
        arr.sort();
        arr
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #658](https://leetcode.cn/problems/find-k-closest-elements/description/) · [LeetCode #658](https://leetcode.com/problems/find-k-closest-elements/description/)。
