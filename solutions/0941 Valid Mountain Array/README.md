# [941. 有效的山脉数组 (Valid Mountain Array)](https://leetcode.cn/problems/valid-mountain-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-mountain-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-mountain-array/description/) | 源码：[JavaScript](./941%20Valid%20Mountain%20Array.js) · [Go](./941%20Valid%20Mountain%20Array.go) · [Rust](./941%20Valid%20Mountain%20Array.rs)

## 题目描述

<p>给定一个整数数组 <code>arr</code>，如果它是有效的山脉数组就返回&nbsp;<code>true</code>，否则返回 <code>false</code>。</p>

<p>让我们回顾一下，如果 <code>arr</code>&nbsp;满足下述条件，那么它是一个山脉数组：</p>

<ul>
	<li><code>arr.length &gt;= 3</code></li>
	<li>在&nbsp;<code>0 &lt; i&nbsp;&lt; arr.length - 1</code>&nbsp;条件下，存在&nbsp;<code>i</code>&nbsp;使得：
	<ul>
		<li><code>arr[0] &lt; arr[1] &lt; ... arr[i-1] &lt; arr[i] </code></li>
		<li><code>arr[i] &gt; arr[i+1] &gt; ... &gt; arr[arr.length - 1]</code></li>
	</ul>
	</li>
</ul>

<p>&nbsp;</p>

<p><img alt="" src="./images/hint_valid_mountain_array.png" style="height: 316px; width: 500px;" /></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [2,1]
<strong>输出：</strong>false
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [3,5,5]
<strong>输出：</strong>false
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [0,3,2,1]
<strong>输出：</strong>true</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= arr[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 山脉须严格升再严格降，长度至少 $3$。从两端分别走到第一个不升/不降的位置，峰应重合且不能落在端点。左右指针各自只走一趟。

我们首先判断数组的长度是否小于 $3$，如果小于 $3$，那么一定不是山脉数组，直接返回 `false`。

然后，我们使用指针 $i$ 从数组的左端开始向右移动，直到找到一个位置 $i$，使得 $\textit{arr}[i] > \textit{arr}[i + 1]$。然后，我们使用指针 $j$ 从数组的右端开始向左移动，直到找到一个位置 $j$，使得 $\textit{arr}[j] > \textit{arr}[j - 1]$。如果满足条件 $i = j$，那么就说明数组 $\textit{arr}$ 是一个山脉数组。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> A mountain strictly rises then strictly falls, and needs length at least $3$. Walk inward from both ends until the sequence stops rising or falling; the two peaks must meet and cannot sit on an endpoint. Each pointer moves once.

First, we check if the length of the array is less than $3$. If it is, then it definitely is not a mountain array, so we return `false` directly.

Then, we use a pointer $i$ to move from the left end of the array to the right, until we find a position $i$ such that $\textit{arr}[i] > \textit{arr}[i + 1]$. After that, we use a pointer $j$ to move from the right end of the array to the left, until we find a position $j$ such that $\textit{arr}[j] > \textit{arr}[j - 1]$. If the condition $i = j$ is satisfied, then it means that the array $\textit{arr}$ is a mountain array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr"]) --> A{"长度 n 小于 3?"}
    A -->|"是"| F(["返回 false"])
    A -->|"否"| B["左指针 i=0 严格递增向右爬坡"]
    B --> C["右指针 j=n-1 严格递增向左爬坡"]
    C --> D{"峰顶重合且非端点 (i == j)?"}
    D -->|"是"| E(["返回 true"])
    D -->|"否"| F
```

## 代码实现 / Implementation

### JavaScript

> 源码：[941 Valid Mountain Array.js](./941%20Valid%20Mountain%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-mountain-array/description/
 */

/**
 * @param {number[]} arr
 * @return {boolean}
 */
function validMountainArray(arr) {
    const n = arr.length;
    if (n < 3) {
        return false;
    }
    let [i, j] = [
        0,
        n - 1
    ];
    while(i + 1 < n - 1 && arr[i] < arr[i + 1]){
        i++;
    }
    while(j - 1 > 0 && arr[j] < arr[j - 1]){
        j--;
    }
    return i === j;
}
```

### Go

> 源码：[941 Valid Mountain Array.go](./941%20Valid%20Mountain%20Array.go)

```go
// @desc see:https://leetcode.com/problems/valid-mountain-array/description/

func validMountainArray(arr []int) bool {
	n := len(arr)
	if n < 3 {
		return false
	}
	i, j := 0, n-1
	for i+1 < n-1 && arr[i] < arr[i+1] {
		i++
	}
	for j-1 > 0 && arr[j-1] > arr[j] {
		j--
	}
	return i == j
}
```

### Rust

> 源码：[941 Valid Mountain Array.rs](./941%20Valid%20Mountain%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-mountain-array/description/

use std::cmp::Ordering;

impl Solution {
    pub fn valid_mountain_array(arr: Vec<i32>) -> bool {
        if let [first, second, ref rest @ ..] = *arr {
            if first < second {
                let mut prev = second;
                let mut iter = rest.iter().copied();

                loop {
                    if let Some(num) = iter.next() {
                        match num.cmp(&prev) {
                            Ordering::Less => {
                                prev = num;

                                break;
                            }
                            Ordering::Equal => return false,
                            Ordering::Greater => prev = num,
                        }
                    } else {
                        return false;
                    }
                }

                for num in iter {
                    if num < prev {
                        prev = num;
                    } else {
                        return false;
                    }
                }

                true
            } else {
                false
            }
        } else {
            false
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #941](https://leetcode.cn/problems/valid-mountain-array/description/) · [LeetCode #941](https://leetcode.com/problems/valid-mountain-array/description/)。
