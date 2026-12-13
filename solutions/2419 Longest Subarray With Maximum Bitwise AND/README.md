# [2419. 按位与最大的最长子数组 (Longest Subarray With Maximum Bitwise AND)](https://leetcode.cn/problems/longest-subarray-with-maximum-bitwise-and/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`脑筋急转弯`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-subarray-with-maximum-bitwise-and/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-subarray-with-maximum-bitwise-and/description/) | 源码：[JavaScript](./2419%20Longest%20Subarray%20With%20Maximum%20Bitwise%20AND.js) · [Go](./2419%20Longest%20Subarray%20With%20Maximum%20Bitwise%20AND.go) · [Rust](./2419%20Longest%20Subarray%20With%20Maximum%20Bitwise%20AND.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 。</p>

<p>考虑 <code>nums</code> 中进行 <strong>按位与（bitwise AND）</strong>运算得到的值 <strong>最大</strong> 的 <strong>非空</strong> 子数组。</p>

<ul>
	<li>换句话说，令 <code>k</code> 是 <code>nums</code> <strong>任意</strong> 子数组执行按位与运算所能得到的最大值。那么，只需要考虑那些执行一次按位与运算后等于 <code>k</code> 的子数组。</li>
</ul>

<p>返回满足要求的 <strong>最长</strong> 子数组的长度。</p>

<p>数组的按位与就是对数组中的所有数字进行按位与运算。</p>

<p><strong>子数组</strong> 是数组中的一个连续元素序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,3,2,2]
<strong>输出：</strong>2
<strong>解释：</strong>
子数组按位与运算的最大值是 3 。
能得到此结果的最长子数组是 [3,3]，所以返回 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4]
<strong>输出：</strong>1
<strong>解释：</strong>
子数组按位与运算的最大值是 4 。 
能得到此结果的最长子数组是 [4]，所以返回 1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 按位与不会使数值变大，故子数组 AND 的最大值只能是数组最大值 $mx$。一段子数组的 AND 等于 $mx$，当且仅当其中每个元素都是 $mx$。
>
> 问题化为 $mx$ 的最长连续段。先求最大值，再扫一遍统计其连续出现次数。

由于按位与的操作，不会使得数字变大，因此最大值就是数组中的最大值。

题目可以转换为求最大值在数组中最多连续出现的次数。

我们先遍历数组 $\textit{nums}$ 找到最大值 $mx$，然后再遍历数组一次，找到最大值连续出现的次数，最后返回这个次数即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Brain Teaser

> **Thinking**
>
> Bitwise AND never increases a value, so the maximum AND of any subarray is the global maximum $mx$. A subarray AND equals $mx$ iff every element is $mx$.
>
> The task is the longest run of $mx$. Find the maximum, then scan once for its longest streak.

Since the bitwise AND operation does not increase the number, the maximum value is the maximum value in the array.

The problem can be converted to finding the maximum number of consecutive occurrences of the maximum value in the array.

First, traverse the array $\textit{nums}$ to find the maximum value $mx$, then traverse the array again to find the maximum number of consecutive occurrences of the maximum value. Finally, return this count.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["线性扫描求全局最大值 mx"]
    A --> B["初始化 ans = 0、连续计数 cnt = 0，再次遍历 x"]
    B --> C{"x 等于最大值 mx?"}
    C -->|"是"| D["cnt 加 1，更新 ans = max(ans, cnt)"]
    C -->|"否"| E["连续段中断，重置 cnt = 0"]
    D --> F{"数组是否遍历完?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回最大连续长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2419 Longest Subarray With Maximum Bitwise AND.js](./2419%20Longest%20Subarray%20With%20Maximum%20Bitwise%20AND.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-subarray-with-maximum-bitwise-and/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubarray = function (nums) {
    const mx = Math.max(...nums);
    let [ans, cnt] = [0, 0];
    for (const x of nums) {
        if (x === mx) {
            ans = Math.max(ans, ++cnt);
        } else {
            cnt = 0;
        }
    }
    return ans;
};
```

### Go

> 源码：[2419 Longest Subarray With Maximum Bitwise AND.go](./2419%20Longest%20Subarray%20With%20Maximum%20Bitwise%20AND.go)

```go
// @desc see:https://leetcode.com/problems/longest-subarray-with-maximum-bitwise-and/description/

func longestSubarray(nums []int) (ans int) {
	mx := slices.Max(nums)
	cnt := 0
	for _, x := range nums {
		if x == mx {
			cnt++
			ans = max(ans, cnt)
		} else {
			cnt = 0
		}
	}
	return
}
```

### Rust

> 源码：[2419 Longest Subarray With Maximum Bitwise AND.rs](./2419%20Longest%20Subarray%20With%20Maximum%20Bitwise%20AND.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-subarray-with-maximum-bitwise-and/description/

impl Solution {
    pub fn longest_subarray(nums: Vec<i32>) -> i32 {
        let mx = *nums.iter().max().unwrap();
        let mut ans = 0;
        let mut cnt = 0;

        for &x in nums.iter() {
            if x == mx {
                cnt += 1;
                ans = ans.max(cnt);
            } else {
                cnt = 0;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2419](https://leetcode.cn/problems/longest-subarray-with-maximum-bitwise-and/description/) · [LeetCode #2419](https://leetcode.com/problems/longest-subarray-with-maximum-bitwise-and/description/)。
