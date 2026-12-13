# [1089. 复写零 (Duplicate Zeros)](https://leetcode.cn/problems/duplicate-zeros/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/duplicate-zeros/description/) · [LeetCode 英文题面](https://leetcode.com/problems/duplicate-zeros/description/) | 源码：[JavaScript](./1089%20Duplicate%20Zeros.js) · [Go](./1089%20Duplicate%20Zeros.go) · [Rust](./1089%20Duplicate%20Zeros.rs)

## 题目描述

<p>给你一个长度固定的整数数组&nbsp;<code>arr</code> ，请你将该数组中出现的每个零都复写一遍，并将其余的元素向右平移。</p>

<p>注意：请不要在超过该数组长度的位置写入元素。请对输入的数组&nbsp;<strong>就地&nbsp;</strong>进行上述修改，不要从函数返回任何东西。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,0,2,3,0,4,5,0]
<strong>输出：</strong>[1,0,0,2,3,0,0,4]
<strong>解释：</strong>调用函数后，输入的数组将被修改为：[1,0,0,2,3,0,0,4]</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2,3]
<strong>输出：</strong>[1,2,3]
<strong>解释：</strong>调用函数后，输入的数组将被修改为：[1,2,3]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= arr[i] &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 要求原地把每个 $0$ 复写成两个，超出原长度的部分丢弃。 $n\le 10^4$，另开数组再拷回不符合原地。从左写入会覆盖尚未处理的元素，应先算能留下的最右原下标，再从右回填。
>
> 指针 $i$ 与虚拟长度 $k$ 同步前进：非零 $k$ 加 $1$，零加 $2$，直到 $k\ge n$。若最后一次因零使 $k=n+1$，该零只能写一次，先放在末尾。
>
> 然后 $j$ 从 $n-1$ 回写：零连续写两格，非零写一格。

先从左往右扫一遍，统计复写零之后会占到的长度。指针 $i$ 指向原数组中还能留下的最后一个位置， $k$ 是复写后的虚拟长度：非零元素 $k$ 加 $1$，零则加 $2$。当 $k \ge n$ 时停止。

再设写入位置 $j = n - 1$。如果最后一个留下的是零且刚好超出数组末尾（ $k = n + 1$），这个零只能写一次，先把它放到 $\textit{arr}[j]$，再把 $i$ 和 $j$ 各减 $1$。

然后从右往左回填。若 $\textit{arr}[i] \ne 0$，直接写入 $\textit{arr}[j]$；若为 $0$，连续写入两个 $0$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Each zero must be duplicated in place and the tail truncated. An extra array is not in-place. Writing from the left overwrites unread values, so we first find the last original index that still fits, then fill from the right.
>
> $i$ and a virtual length $k$ advance together: $+1$ for a nonzero, $+2$ for a zero, until $k\ge n$. If a final zero makes $k=n+1$, that zero is written once at the end.
>
> Then $j$ walks from $n-1$: a zero occupies two slots, a nonzero one.

Scan from left to right to see how far the original array can go after zeros are duplicated. Pointer $i$ is the last source index that still fits, and $k$ is the virtual length after duplication: add $1$ for a nonzero value and $2$ for a zero. Stop when $k \ge n$.

Let $j = n - 1$ be the write index. If the last kept value is a zero that would overflow ($k = n + 1$), write that single zero at $\textit{arr}[j]$ and decrement both $i$ and $j$.

Then fill from right to left. Copy $\textit{arr}[i]$ once into $\textit{arr}[j]$ if it is nonzero, or twice if it is zero.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr"]) --> A["统计可复写零个数并确定右边界"]
    A --> B["从右向左遍历下标 i，写指针为 i + zeros"]
    B --> C{"arr[i] == 0?"}
    C -->|"是"| D["写指针界内填 0，zeros 减 1 后再于新写位置填 0"]
    C -->|"否"| E["若写指针在界内写入 arr[i]"]
    D -->|"i 左移"| B
    E -->|"i 左移"| B
    B -->|"i 小于 0"| Z(["完成原地修改 arr"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1089 Duplicate Zeros.js](./1089%20Duplicate%20Zeros.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/duplicate-zeros/description/
 */

/**
 * @param {number[]} arr
 * @return {void} Do not return anything, modify arr in-place instead.
 */
var duplicateZeros = function(arr) {
  let zerosToAdd = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === 0) zerosToAdd++;
  }

  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] === 0) {
      zerosToAdd--;
      if (i + zerosToAdd + 1 < arr.length) {
        arr[i + zerosToAdd + 1] = 0;
      }
    }
    if (i + zerosToAdd < arr.length) {
      arr[i + zerosToAdd] = arr[i];
    }
  }
};
```

### Go

> 源码：[1089 Duplicate Zeros.go](./1089%20Duplicate%20Zeros.go)

```go
// @desc see:https://leetcode.com/problems/duplicate-zeros/description/

func duplicateZeros(arr []int) {
	n := len(arr)
	i, k := -1, 0
	for k < n {
		i, k = i+1, k+1
		if arr[i] == 0 {
			k++
		}
	}
	j := n - 1
	if k == n+1 {
		arr[j] = 0
		i, j = i-1, j-1
	}
	for j >= 0 {
		arr[j] = arr[i]
		if arr[i] == 0 {
			j--
			arr[j] = arr[i]
		}
		i, j = i-1, j-1
	}
}
```

### Rust

> 源码：[1089 Duplicate Zeros.rs](./1089%20Duplicate%20Zeros.rs)

```rust
// @desc see:https://leetcode.com/problems/duplicate-zeros/description/

impl Solution {
    pub fn duplicate_zeros(arr: &mut Vec<i32>) {
        let n = arr.len();
        let mut i = 0;
        let mut j = 0;
        while j < n {
            if arr[i] == 0 {
                j += 1;
            }
            j += 1;
            i += 1;
        }
        while i > 0 {
            if arr[i - 1] == 0 {
                if j <= n {
                    arr[j - 1] = arr[i - 1];
                }
                j -= 1;
            }
            arr[j - 1] = arr[i - 1];
            i -= 1;
            j -= 1;
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1089](https://leetcode.cn/problems/duplicate-zeros/description/) · [LeetCode #1089](https://leetcode.com/problems/duplicate-zeros/description/)。
