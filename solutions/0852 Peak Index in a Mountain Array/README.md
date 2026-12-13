# [852. 山脉数组的峰顶索引 (Peak Index in a Mountain Array)](https://leetcode.cn/problems/peak-index-in-a-mountain-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`三分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/peak-index-in-a-mountain-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/peak-index-in-a-mountain-array/description/) | 源码：[JavaScript](./852%20Peak%20Index%20in%20a%20Mountain%20Array.js) · [Go](./852%20Peak%20Index%20in%20a%20Mountain%20Array.go) · [Rust](./852%20Peak%20Index%20in%20a%20Mountain%20Array.rs)

## 题目描述

<p>给定一个长度为&nbsp;<code>n</code>&nbsp;的整数 <strong>山脉&nbsp;</strong>数组&nbsp;<code>arr</code>&nbsp;，其中的值递增到一个&nbsp;<strong>峰值元素</strong>&nbsp;然后递减。</p>

<p>返回峰值元素的下标。</p>

<p>你必须设计并实现时间复杂度为 <code>O(log(n))</code> 的解决方案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [0,1,0]
<strong>输出：</strong>1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [0,2,1,0]
<strong>输出：</strong>1
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [0,10,5,2]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= arr.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= arr[i] &lt;= 10<sup>6</sup></code></li>
	<li>题目数据 <strong>保证</strong> <code>arr</code> 是一个山脉数组</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 数组保证先严格上升再严格下降，求峰下标。线性扫描可行，但 $n\le 10^5$ 且题目暗示对数时间。峰左侧 $\textit{arr}[i]<\textit{arr}[i+1]$，右侧相反。
>
> 在 $[1,n-2]$ 上二分：若 $\textit{arr}[\textit{mid}]>\textit{arr}[\textit{mid}+1]$ 则峰在左半（含 $\textit{mid}$），否则在右半。收缩后左端点即峰。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The array rises strictly then falls strictly; we need the peak index. A linear scan works, but $n\le 10^5$ and the peak test is monotone: left of the peak $\textit{arr}[i]<\textit{arr}[i+1]$, right of it the opposite.
>
> Binary search $[1,n-2]$: if $\textit{arr}[\textit{mid}]>\textit{arr}[\textit{mid}+1]$ the peak is in the left half (including $\textit{mid}$), otherwise in the right. The left endpoint is the peak.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入山脉数组 arr，设 l = 1, r = n - 2"]) --> A{"l 小于 r?"}
    A -->|"否"| Z(["返回峰顶下标 l"])
    A -->|"是"| B["取中点 mid = (l + r) / 2 下取整"]
    B --> C{"arr[mid] 小于 arr[mid + 1]?"}
    C -->|"是"| D["峰在右侧，更新 l = mid + 1"]
    C -->|"否"| E["峰在左侧或即 mid，更新 r = mid"]
    D --> A
    E --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[852 Peak Index in a Mountain Array.js](./852%20Peak%20Index%20in%20a%20Mountain%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/peak-index-in-a-mountain-array/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
var peakIndexInMountainArray = function (arr) {
    let left = 1;
    let right = arr.length - 2;
    while (left < right) {
        const mid = (left + right) >> 1;
        if (arr[mid] < arr[mid + 1]) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    return left;
};
```

### Go

> 源码：[852 Peak Index in a Mountain Array.go](./852%20Peak%20Index%20in%20a%20Mountain%20Array.go)

```go
// @desc see:https://leetcode.com/problems/peak-index-in-a-mountain-array/description/

func peakIndexInMountainArray(arr []int) int {
	left, right := 1, len(arr)-2
	for left < right {
		mid := (left + right) >> 1
		if arr[mid] > arr[mid+1] {
			right = mid
		} else {
			left = mid + 1
		}
	}
	return left
}
```

### Rust

> 源码：[852 Peak Index in a Mountain Array.rs](./852%20Peak%20Index%20in%20a%20Mountain%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/peak-index-in-a-mountain-array/description/

impl Solution {
    pub fn peak_index_in_mountain_array(arr: Vec<i32>) -> i32 {
        let mut left = 1;
        let mut right = arr.len() - 2;
        while left < right {
            let mid = left + (right - left) / 2;
            if arr[mid] > arr[mid + 1] {
                right = mid;
            } else {
                left = left + 1;
            }
        }
        left as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #852](https://leetcode.cn/problems/peak-index-in-a-mountain-array/description/) · [LeetCode #852](https://leetcode.com/problems/peak-index-in-a-mountain-array/description/)。
