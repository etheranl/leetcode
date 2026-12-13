# [1122. 数组的相对排序 (Relative Sort Array)](https://leetcode.cn/problems/relative-sort-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`冒泡排序`、`计数排序`、`排序`、`快速排序`
>
> [力扣中文题面](https://leetcode.cn/problems/relative-sort-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/relative-sort-array/description/) | 源码：[JavaScript](./1122%20Relative%20Sort%20Array.js) · [Go](./1122%20Relative%20Sort%20Array.go) · [Rust](./1122%20Relative%20Sort%20Array.rs)

## 题目描述

<p>给你两个数组，<code>arr1</code> 和&nbsp;<code>arr2</code>，<code>arr2</code>&nbsp;中的元素各不相同，<code>arr2</code> 中的每个元素都出现在&nbsp;<code>arr1</code>&nbsp;中。</p>

<p>对 <code>arr1</code>&nbsp;中的元素进行排序，使 <code>arr1</code> 中项的相对顺序和&nbsp;<code>arr2</code>&nbsp;中的相对顺序相同。未在&nbsp;<code>arr2</code>&nbsp;中出现过的元素需要按照升序放在&nbsp;<code>arr1</code>&nbsp;的末尾。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr1 = [2,3,1,3,2,4,6,7,9,2,19], arr2 = [2,1,4,3,9,6]
<strong>输出：</strong>[2,2,2,1,4,3,3,9,6,7,19]
</pre>

<p><strong>示例 &nbsp;2:</strong></p>

<pre>
<strong>输入：</strong>arr1 = [28,6,22,8,44,17], arr2 = [22,28,8,6]
<strong>输出：</strong>[22,28,8,6,17,44]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr1.length, arr2.length &lt;= 1000</code></li>
	<li><code>0 &lt;= arr1[i], arr2[i] &lt;= 1000</code></li>
	<li><code>arr2</code>&nbsp;中的元素&nbsp;<code>arr2[i]</code>&nbsp;&nbsp;<strong>各不相同</strong>&nbsp;</li>
	<li><code>arr2</code> 中的每个元素&nbsp;<code>arr2[i]</code>&nbsp;都出现在&nbsp;<code>arr1</code>&nbsp;中</li>
</ul>

## 解题思路（中文）

### 方法一：自定义排序

> **思考**
>
> 排序关键字由 $\textit{arr2}$ 中的相对次序决定，未出现的元素再按自身大小排在后面。哈希表记下 $\textit{arr2}$ 的下标，自定义比较键为「在表中则用下标，否则用 $1000+x$」，一次排序即可同时处理两类元素。 $\textit{arr2}$ 中的值互不相同，下标作为次序是稳定的。

我们先用哈希表 $\textit{pos}$ 记录数组 $\textit{arr2}$ 中每个元素的位置。然后，我们将数组 $\textit{arr1}$ 中的每个元素映射成一个二元组 $(\textit{pos}.\textit{get}(x, 1000 + x), x)$，并对二元组进行排序。最后我们取出所有二元组的第二个元素并返回即可。

时间复杂度 $O(n \log n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是数组 $\textit{arr1}$ 和 $\textit{arr2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Custom Sorting

> **Thinking**
>
> The sort key is the relative order in $\textit{arr2}$; values absent from $\textit{arr2}$ follow, sorted by themselves. A map stores each $\textit{arr2}$ index; the comparator uses that index if present and $1000+x$ otherwise, so one sort handles both groups. Values in $\textit{arr2}$ are unique, so indices are a stable order.

First, we use a hash table $\textit{pos}$ to record the position of each element in array $\textit{arr2}$. Then, we map each element in array $\textit{arr1}$ to a tuple $(\textit{pos}.\textit{get}(x, 1000 + x), x)$, and sort these tuples. Finally, we take out the second element of all tuples and return it.

The time complexity is $O(n \log n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the lengths of arrays $\textit{arr1}$ and $\textit{arr2}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arr1 与 arr2"]) --> A["哈希表 pos 记录 arr2 元素与下标"]
    A --> B["遍历 arr1 元素 x 映射为二元组"]
    B --> C{"x 是否在 pos 中?"}
    C -->|"是"| D["键设为 pos[x], x"]
    C -->|"否"| E["键设为 arr2.length, x"]
    D --> F["按二元组字典序排序并还原数组"]
    E --> F
    F --> Z(["返回相对排序结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1122 Relative Sort Array.js](./1122%20Relative%20Sort%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/relative-sort-array/description/
 */

/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number[]}
 */
function relativeSortArray(arr1, arr2) {
    const pos = new Map();
    for(let i = 0; i < arr2.length; ++i){
        pos.set(arr2[i], i);
    }
    const arr = [];
    for (const x of arr1){
        const j = pos.get(x) ?? arr2.length;
        arr.push([
            j,
            x
        ]);
    }
    arr.sort((a, b)=>a[0] - b[0] || a[1] - b[1]);
    return arr.map((a)=>a[1]);
}
```

### Go

> 源码：[1122 Relative Sort Array.go](./1122%20Relative%20Sort%20Array.go)

```go
// @desc see:https://leetcode.com/problems/relative-sort-array/description/

func relativeSortArray(arr1 []int, arr2 []int) []int {
	pos := map[int]int{}
	for i, x := range arr2 {
		pos[x] = i
	}
	arr := make([][2]int, len(arr1))
	for i, x := range arr1 {
		if p, ok := pos[x]; ok {
			arr[i] = [2]int{p, x}
		} else {
			arr[i] = [2]int{len(arr2), x}
		}
	}
	sort.Slice(arr, func(i, j int) bool {
		return arr[i][0] < arr[j][0] || arr[i][0] == arr[j][0] && arr[i][1] < arr[j][1]
	})
	for i, x := range arr {
		arr1[i] = x[1]
	}
	return arr1
}
```

### Rust

> 源码：[1122 Relative Sort Array.rs](./1122%20Relative%20Sort%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/relative-sort-array/description/

use std::collections::HashMap;

impl Solution {
    pub fn relative_sort_array(arr1: Vec<i32>, arr2: Vec<i32>) -> Vec<i32> {
        let mut arr1 = arr1;
        let ranks = arr2.into_iter().zip(1..).collect::<HashMap<_, u16>>();

        arr1.sort_unstable_by_key(|value| {
            if let Some(&rank) = ranks.get(value) {
                Ok(rank)
            } else {
                Err(*value)
            }
        });

        arr1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1122](https://leetcode.cn/problems/relative-sort-array/description/) · [LeetCode #1122](https://leetcode.com/problems/relative-sort-array/description/)。
