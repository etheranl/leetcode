# [2529. 正整数和负整数的最大计数 (Maximum Count of Positive Integer and Negative Integer)](https://leetcode.cn/problems/maximum-count-of-positive-integer-and-negative-integer/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-count-of-positive-integer-and-negative-integer/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-count-of-positive-integer-and-negative-integer/description/) | 源码：[JavaScript](./2529%20Maximum%20Count%20of%20Positive%20Integer%20and%20Negative%20Integer.js) · [Go](./2529%20Maximum%20Count%20of%20Positive%20Integer%20and%20Negative%20Integer.go) · [Rust](./2529%20Maximum%20Count%20of%20Positive%20Integer%20and%20Negative%20Integer.rs)

## 题目描述

<p>给你一个按 <strong>非递减顺序</strong> 排列的数组 <code>nums</code> ，返回正整数数目和负整数数目中的最大值。</p>

<ul>
	<li>换句话讲，如果 <code>nums</code> 中正整数的数目是 <code>pos</code> ，而负整数的数目是 <code>neg</code> ，返回 <code>pos</code> 和 <code>neg</code>二者中的最大值。</li>
</ul>

<p><strong>注意：</strong><code>0</code> 既不是正整数也不是负整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [-2,-1,-1,1,2,3]
<strong>输出：</strong>3
<strong>解释：</strong>共有 3 个正整数和 3 个负整数。计数得到的最大值是 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [-3,-2,-1,0,0,1,2]
<strong>输出：</strong>3
<strong>解释：</strong>共有 2 个正整数和 3 个负整数。计数得到的最大值是 3 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,20,66,1314]
<strong>输出：</strong>4
<strong>解释：</strong>共有 4 个正整数和 0 个负整数。计数得到的最大值是 4 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2000</code></li>
	<li><code>-2000 &lt;= nums[i] &lt;= 2000</code></li>
	<li><code>nums</code> 按 <strong>非递减顺序</strong> 排列。</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你可以设计并实现时间复杂度为 <code>O(log(n))</code> 的算法解决此问题吗？</p>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 求正数个数与负数个数的较大值， $0$ 不计。 $n\le 10^5$，一次遍历即可分别累加。

我们可以直接遍历数组，统计正整数和负整数的个数 $a$ 和 $b$，返回 $a$ 和 $b$ 中的较大值即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Traversal

> **Thinking**
>
> Return the larger of the positive count and the negative count; zeros are ignored. A single pass at $n\le 10^5$ is enough.

We can directly traverse the array, count the number of positive and negative integers $a$ and $b$, and return the larger of $a$ and $b$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化正数计数 a=0，负数计数 b=0"]
    A --> B{"遍历元素 x，是否大于 0?"}
    B -->|"是"| C["正数计数 a 加 1"]
    B -->|"否"| D{"x 是否小于 0?"}
    D -->|"是"| E["负数计数 b 加 1"]
    D -->|"否"| F["跳过 0 继续扫描下一元素"]
    C --> F
    E --> F
    F --> Z(["遍历结束返回 max(a, b)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2529 Maximum Count of Positive Integer and Negative Integer.js](./2529%20Maximum%20Count%20of%20Positive%20Integer%20and%20Negative%20Integer.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-count-of-positive-integer-and-negative-integer/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumCount(nums) {
    let [a, b] = [
        0,
        0
    ];
    for (const x of nums){
        if (x > 0) {
            ++a;
        } else if (x < 0) {
            ++b;
        }
    }
    return Math.max(a, b);
}
```

### Go

> 源码：[2529 Maximum Count of Positive Integer and Negative Integer.go](./2529%20Maximum%20Count%20of%20Positive%20Integer%20and%20Negative%20Integer.go)

```go
// @desc see:https://leetcode.com/problems/maximum-count-of-positive-integer-and-negative-integer/description/

func maximumCount(nums []int) int {
	var a, b int
	for _, x := range nums {
		if x > 0 {
			a++
		} else if x < 0 {
			b++
		}
	}
	return max(a, b)
}
```

### Rust

> 源码：[2529 Maximum Count of Positive Integer and Negative Integer.rs](./2529%20Maximum%20Count%20of%20Positive%20Integer%20and%20Negative%20Integer.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-count-of-positive-integer-and-negative-integer/description/

impl Solution {
    pub fn maximum_count(nums: Vec<i32>) -> i32 {
        let mut a = 0;
        let mut b = 0;

        for x in nums {
            if x > 0 {
                a += 1;
            } else if x < 0 {
                b += 1;
            }
        }

        std::cmp::max(a, b)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2529](https://leetcode.cn/problems/maximum-count-of-positive-integer-and-negative-integer/description/) · [LeetCode #2529](https://leetcode.com/problems/maximum-count-of-positive-integer-and-negative-integer/description/)。
