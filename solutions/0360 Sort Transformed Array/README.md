# [360. 有序转化数组 (Sort Transformed Array) 🔒](https://leetcode.cn/problems/sort-transformed-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-transformed-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-transformed-array/description/) | 源码：[JavaScript](./360%20Sort%20Transformed%20Array.js) · [Go](./360%20Sort%20Transformed%20Array.go) · [Rust](./360%20Sort%20Transformed%20Array.rs)

## 题目描述

<p>给你一个已经<strong>&nbsp;排好序</strong>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;和整数&nbsp;<code>a</code>&nbsp;、&nbsp;<code>b</code>&nbsp;、&nbsp;<code>c</code>&nbsp;。对于数组中的每一个元素&nbsp;<code>nums[i]</code>&nbsp;，计算函数值&nbsp;<code>f(<em>x</em>) = <em>ax</em><sup>2</sup> + <em>bx</em> + c</code>&nbsp;，请 <em>按升序返回数组</em> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入: </strong>nums = [-4,-2,2,4], a = 1, b = 3, c = 5
<strong>输出: </strong>[3,9,15,33]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入: </strong>nums = [-4,-2,2,4], a = -1, b = 3, c = 5
<strong>输出: </strong>[-23,-5,1,7]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 200</code></li>
	<li><code>-100 &lt;= nums[i], a, b, c &lt;= 100</code></li>
	<li><code>nums</code>&nbsp;按照 <strong>升序排列</strong></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你可以在时间复杂度为&nbsp;<code>O(n)</code>&nbsp;的情况下解决这个问题吗？</p>

## 解题思路（中文）

### 方法一：数学 + 双指针

> **思考**
>
> $\textit{nums}$ 已排序，对 $ax^2+bx+c$ 后再排序。直接计算再 $O(n \log n)$ 排序即可，但二次函数在有序定义域上单调性已知。
>
> $a>0$ 开口向上，两端较大，从答案尾部填较大值； $a\le 0$ 则两端较小，从头部填较小值。双指针向内收，一次线性完成。

根据数学知识可知，二次函数的图像是一条抛物线，当 $a \gt 0$ 时，抛物线开口向上，顶点为最小值；当 $a \lt 0$ 时，抛物线开口向下，顶点为最大值。

由于数组 $\textit{nums}$ 已经排好序，我们可以使用双指针分别指向数组的两端，根据 $a$ 的正负决定从结果数组的头部还是尾部开始填充较大（或较小）的值。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Math + Two Pointers

> **Thinking**
>
> $\textit{nums}$ is sorted; we must output $ax^2+bx+c$ in order. Evaluating and sorting is $O(n \log n)$, but a quadratic is monotone on each side of the vertex.
>
> If $a>0$ the ends are larger, so fill the answer from the back; if $a\le 0$ fill from the front. Two pointers move inward in linear time.

By mathematical knowledge, the graph of a quadratic function is a parabola. When $a \gt 0$, the parabola opens upwards and its vertex is the minimum value; when $a \lt 0$, the parabola opens downwards and its vertex is the maximum value.

Since the array $\textit{nums}$ is already sorted, we can use two pointers at both ends of the array. Depending on the sign of $a$, we decide whether to fill the result array from the beginning or the end with the larger (or smaller) values.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序数组 nums 与系数 a, b, c"]) --> A["设左右指针 i = 0, j = n - 1 与结果数组"]
    A --> B["计算两端函数值 y1 = f(nums[i]) 与 y2 = f(nums[j])"]
    B --> C{"二次项系数 a 大于 0?"}
    C -->|"是"| D["取 y1 与 y2 较大者从尾部倒序填入并移动指针"]
    C -->|"否"| E["取 y1 与 y2 较小者从头部正序填入并移动指针"]
    D --> F{"i ≤ j?"}
    E --> F
    F -->|"是"| B
    F -->|"否"| Z(["返回有序转化数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[360 Sort Transformed Array.js](./360%20Sort%20Transformed%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-transformed-array/description/
 */

/**
 * @param {number[]} nums
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number[]}
 */
var sortTransformedArray = function (nums, a, b, c) {
    const f = x => a * x * x + b * x + c;
    const n = nums.length;
    let [i, j] = [0, n - 1];
    const ans = Array(n);
    for (let k = 0; k < n; ++k) {
        const y1 = f(nums[i]);
        const y2 = f(nums[j]);
        if (a > 0) {
            if (y1 > y2) {
                ans[n - k - 1] = y1;
                ++i;
            } else {
                ans[n - k - 1] = y2;
                --j;
            }
        } else {
            if (y1 > y2) {
                ans[k] = y2;
                --j;
            } else {
                ans[k] = y1;
                ++i;
            }
        }
    }
    return ans;
};
```

### Go

> 源码：[360 Sort Transformed Array.go](./360%20Sort%20Transformed%20Array.go)

```go
// @desc see:https://leetcode.com/problems/sort-transformed-array/description/

func sortTransformedArray(nums []int, a int, b int, c int) []int {
	f := func(x int) int {
		return a*x*x + b*x + c
	}

	n := len(nums)
	ans := make([]int, n)
	i, j := 0, n-1

	for k := 0; k < n; k++ {
		y1, y2 := f(nums[i]), f(nums[j])
		if a > 0 {
			if y1 > y2 {
				ans[n-k-1] = y1
				i++
			} else {
				ans[n-k-1] = y2
				j--
			}
		} else {
			if y1 > y2 {
				ans[k] = y2
				j--
			} else {
				ans[k] = y1
				i++
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[360 Sort Transformed Array.rs](./360%20Sort%20Transformed%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-transformed-array/description/

use std::cmp::Ordering::*;
use std::collections::VecDeque;

impl Solution {
    pub fn sort_transformed_array(nums: Vec<i32>, a: i32, b: i32, c: i32) -> Vec<i32> {
        match a.cmp(&0) {
            Equal => {
                if b >= 0 {
                    let res: Vec<i32> = nums.into_iter().map(|x| Self::f(x, a, b, c)).collect();
                    res
                } else {
                    let mut res: Vec<i32> = nums.into_iter().map(|x| Self::f(x, a, b, c)).collect();
                    res.reverse();
                    res
                }
            }
            Greater => {
                let mut queue = VecDeque::from(nums);
                let mut res = vec![];
                while queue.len() > 1 {
                    let front = queue.front().unwrap();
                    let back = queue.back().unwrap();
                    let front = Self::f(*front, a, b, c);
                    let back = Self::f(*back, a, b, c);
                    if front > back {
                        queue.pop_front();
                        res.push(front);
                    } else {
                        queue.pop_back();
                        res.push(back);
                    }
                }
                let last = queue.pop_front().unwrap();
                let last = Self::f(last, a, b, c);
                res.push(last);
                res.reverse();
                res
            }
            Less => {
                let mut queue = VecDeque::from(nums);
                let mut res = vec![];
                while queue.len() > 1 {
                    let front = queue.front().unwrap();
                    let back = queue.back().unwrap();
                    let front = Self::f(*front, a, b, c);
                    let back = Self::f(*back, a, b, c);
                    if front < back {
                        queue.pop_front();
                        res.push(front);
                    } else {
                        queue.pop_back();
                        res.push(back);
                    }
                }
                let last = queue.pop_front().unwrap();
                let last = Self::f(last, a, b, c);
                res.push(last);
                res
            }
        }
    }
    fn f(x: i32, a: i32, b: i32, c: i32) -> i32 {
        a * x * x + b * x + c
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #360](https://leetcode.cn/problems/sort-transformed-array/description/) · [LeetCode #360](https://leetcode.com/problems/sort-transformed-array/description/)。
