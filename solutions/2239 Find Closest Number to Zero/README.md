# [2239. 找到最接近 0 的数字 (Find Closest Number to Zero)](https://leetcode.cn/problems/find-closest-number-to-zero/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/find-closest-number-to-zero/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-closest-number-to-zero/description/) | 源码：[JavaScript](./2239%20Find%20Closest%20Number%20to%20Zero.js) · [Go](./2239%20Find%20Closest%20Number%20to%20Zero.go) · [Rust](./2239%20Find%20Closest%20Number%20to%20Zero.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;，请你返回 <code>nums</code>&nbsp;中最 <strong>接近</strong>&nbsp;<code>0</code>&nbsp;的数字。如果有多个答案，请你返回它们中的 <strong>最大值</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [-4,-2,1,4,8]
<b>输出：</b>1
<strong>解释：</strong>
-4 到 0 的距离为 |-4| = 4 。
-2 到 0 的距离为 |-2| = 2 。
1 到 0 的距离为 |1| = 1 。
4 到 0 的距离为 |4| = 4 。
8 到 0 的距离为 |8| = 8 。
所以，数组中距离 0 最近的数字为 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [2,-1,1]
<b>输出：</b>1
<b>解释：</b>1 和 -1 都是距离 0 最近的数字，所以返回较大值 1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 找绝对值最小的数；并列时取较大者。 $n \le 10^3$，排序后取最靠近零的几个即可，但只需维护当前最优。
>
> 一遍扫描：若绝对值更小，或绝对值相同且数值更大，则更新答案。额外空间 $O(1)$。

我们定义一个变量 $d$ 来记录当前最小的距离，初始时 $d=\infty$。然后我们遍历数组，对于每个元素 $x$，我们计算 $y=|x|$，如果 $y \lt d$ 或者 $y=d$ 且 $x \gt \textit{ans}$，我们就更新答案 $\textit{ans}=x$ 和 $d=y$。

遍历结束后返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> We want the value closest to zero, breaking ties toward the larger number. $n \le 10^3$ would allow a sort, but a single running optimum is enough.
>
> Scan once: replace the answer when the absolute value is smaller, or equal and the number itself is larger.

We define a variable $d$ to record the current minimum distance, initially $d=\infty$. Then we traverse the array, for each element $x$, we calculate $y=|x|$. If $y \lt d$ or $y=d$ and $x \gt \textit{ans}$, we update the answer $\textit{ans}=x$ and $d=y$.

After the traversal, return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化最小距离 d = +∞ 与最优值 ans = 0"]
    A --> B["遍历数组元素 x，计算绝对值 y = abs(x)"]
    B --> C{"y 小于 d，或 y = d 且 x 大于 ans?"}
    C -->|"是"| D["更新 ans = x 与 d = y"]
    C -->|"否"| B
    D --> B
    B -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2239 Find Closest Number to Zero.js](./2239%20Find%20Closest%20Number%20to%20Zero.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-closest-number-to-zero/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function findClosestNumber(nums) {
    let [ans, d] = [
        0,
        1 << 30
    ];
    for (const x of nums){
        const y = Math.abs(x);
        if (y < d || y == d && x > ans) {
            [ans, d] = [
                x,
                y
            ];
        }
    }
    return ans;
}
```

### Go

> 源码：[2239 Find Closest Number to Zero.go](./2239%20Find%20Closest%20Number%20to%20Zero.go)

```go
// @desc see:https://leetcode.com/problems/find-closest-number-to-zero/description/

func findClosestNumber(nums []int) int {
	ans, d := 0, 1<<30
	for _, x := range nums {
		if y := abs(x); y < d || (y == d && x > ans) {
			ans, d = x, y
		}
	}
	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2239 Find Closest Number to Zero.rs](./2239%20Find%20Closest%20Number%20to%20Zero.rs)

```rust
// @desc see:https://leetcode.com/problems/find-closest-number-to-zero/description/

impl Solution {
    pub fn find_closest_number(nums: Vec<i32>) -> i32 {
        nums.iter()
            .copied()
            .min_by_key(|&x| if x < 0 { 1 - x * 2 } else { x * 2 })
            .unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2239](https://leetcode.cn/problems/find-closest-number-to-zero/description/) · [LeetCode #2239](https://leetcode.com/problems/find-closest-number-to-zero/description/)。
