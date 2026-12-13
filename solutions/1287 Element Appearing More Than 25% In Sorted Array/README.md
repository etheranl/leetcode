# [1287. 有序数组中出现次数超过25%的元素 (Element Appearing More Than 25% In Sorted Array)](https://leetcode.cn/problems/element-appearing-more-than-25-in-sorted-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/element-appearing-more-than-25-in-sorted-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/element-appearing-more-than-25-in-sorted-array/description/) | 源码：[JavaScript](./1287%20Element%20Appearing%20More%20Than%2025%25%20In%20Sorted%20Array.js) · [Go](./1287%20Element%20Appearing%20More%20Than%2025%25%20In%20Sorted%20Array.go) · [Rust](./1287%20Element%20Appearing%20More%20Than%2025%25%20In%20Sorted%20Array.rs)

## 题目描述

<p>给你一个非递减的&nbsp;<strong>有序&nbsp;</strong>整数数组，已知这个数组中恰好有一个整数，它的出现次数超过数组元素总数的 25%。</p>

<p>请你找到并返回这个整数</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2,2,6,6,6,6,7,10]
<strong>输出：</strong>6
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 10^4</code></li>
	<li><code>0 &lt;= arr[i] &lt;= 10^5</code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 有序数组中必有元素出现超过 $25\%$，即跨度至少 $\lfloor n/4 \rfloor$。若 $\textit{arr}[i]=\textit{arr}[i+\lfloor n/4 \rfloor]$，该值已覆盖足够长度。从左扫描第一次命中即可，利用有序把计数变成下标比较。

我们从头开始遍历数组 $\textit{arr}$，对于每个元素 $\textit{arr}[i]$，我们检查 $\textit{arr}[i]$ 是否等于 $\textit{arr}[i + \left\lfloor \frac{n}{4} \right\rfloor]$，其中 $n$ 是数组的长度。如果等于，那么 $\textit{arr}[i]$ 就是我们要找的元素，直接返回即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Traversal

> **Thinking**
>
> In a sorted array some value occurs more than $25\%$, i.e. spans at least $\lfloor n/4 \rfloor$. If $\textit{arr}[i]=\textit{arr}[i+\lfloor n/4 \rfloor]$, that value already covers enough length. The first hit from the left is the answer; sorted order turns counting into an index comparison.

We traverse the array $\textit{arr}$ from the beginning. For each element $\textit{arr}[i]$, we check if $\textit{arr}[i]$ is equal to $\textit{arr}[i + \left\lfloor \frac{n}{4} \right\rfloor]$, where $n$ is the length of the array. If they are equal, then $\textit{arr}[i]$ is the element we are looking for, and we return it directly.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非递减有序数组 arr"]) --> A["计算四分之一跨度 step = floor(n/4)"]
    A --> B["从 i = 0 开始顺序扫描"]
    B --> C{"arr[i] = arr[i + step]?"}
    C -->|"是"| Z(["返回目标元素 arr[i]"])
    C -->|"否"| D["i 加 1 继续检查"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1287 Element Appearing More Than 25% In Sorted Array.js](./1287%20Element%20Appearing%20More%20Than%2025%25%20In%20Sorted%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/element-appearing-more-than-25-in-sorted-array/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
var findSpecialInteger = function (arr) {
    const n = arr.length;
    for (let i = 0; ; ++i) {
        if (arr[i] === arr[i + (n >> 2)]) {
            return arr[i];
        }
    }
};
```

### Go

> 源码：[1287 Element Appearing More Than 25% In Sorted Array.go](./1287%20Element%20Appearing%20More%20Than%2025%25%20In%20Sorted%20Array.go)

```go
// @desc see:https://leetcode.com/problems/element-appearing-more-than-25-in-sorted-array/description/

func findSpecialInteger(arr []int) int {
	for i := 0; ; i++ {
		if arr[i] == arr[i+len(arr)/4] {
			return arr[i]
		}
	}
}
```

### Rust

> 源码：[1287 Element Appearing More Than 25% In Sorted Array.rs](./1287%20Element%20Appearing%20More%20Than%2025%25%20In%20Sorted%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/element-appearing-more-than-25-in-sorted-array/description/

impl Solution {
    pub fn find_special_integer(arr: Vec<i32>) -> i32 {
        let target = arr.len() / 4;
        let mut current = 0;
        let mut length = 0;

        for value in arr {
            if value == current {
                length += 1;
            } else {
                current = value;
                length = 1;
            }

            if length > target {
                break;
            }
        }

        current
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1287](https://leetcode.cn/problems/element-appearing-more-than-25-in-sorted-array/description/) · [LeetCode #1287](https://leetcode.com/problems/element-appearing-more-than-25-in-sorted-array/description/)。
