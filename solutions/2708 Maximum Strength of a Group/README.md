# [2708. 一个小组的最大实力值 (Maximum Strength of a Group)](https://leetcode.cn/problems/maximum-strength-of-a-group/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`、`数组`、`动态规划`、`回溯`、`枚举`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-strength-of-a-group/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-strength-of-a-group/description/) | 源码：[JavaScript](./2708%20Maximum%20Strength%20of%20a%20Group.js) · [Go](./2708%20Maximum%20Strength%20of%20a%20Group.go) · [Rust](./2708%20Maximum%20Strength%20of%20a%20Group.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;，它表示一个班级中所有学生在一次考试中的成绩。老师想选出一部分同学组成一个 <strong>非空</strong>&nbsp;小组，且这个小组的 <strong>实力值</strong>&nbsp;最大，如果这个小组里的学生下标为&nbsp;<code>i<sub>0</sub></code>, <code>i<sub>1</sub></code>, <code>i<sub>2</sub></code>, ... , <code>i<sub>k</sub></code>&nbsp;，那么这个小组的实力值定义为&nbsp;<code>nums[i<sub>0</sub>] * nums[i<sub>1</sub>] * nums[i<sub>2</sub>] * ... * nums[i<sub>k</sub>​]</code>&nbsp;。</p>

<p>请你返回老师创建的小组能得到的最大实力值为多少。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [3,-1,-5,2,5,-9]
<strong>输出：</strong>1350
<b>解释：</b>一种构成最大实力值小组的方案是选择下标为 [0,2,3,4,5] 的学生。实力值为 3 * (-5) * 2 * 5 * (-9) = 1350 ，这是可以得到的最大实力值。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [-4,-5,-4]
<b>输出：</b>20
<b>解释：</b>选择下标为 [0, 1] 的学生。得到的实力值为 20 。我们没法得到更大的实力值。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 13</code></li>
	<li><code>-9 &lt;= nums[i] &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：二进制枚举

> **思考**
>
> 实力是非空子集的乘积，需取其最大。 $n\le 13$，子集共 $2^n-1$ 个，枚举每个掩码并连乘对应元素即可得到全局最大。
>
> 空集被排除，负数与零也一并参与乘积，无需事先分类。

题目实际上是求所有子集的乘积的最大值，由于数组长度不超过 $13$，我们可以考虑使用二进制枚举的方法。

我们在 $[1, 2^n)$ 的范围内枚举所有的子集，对于每个子集，我们计算其乘积，最后返回最大值即可。

时间复杂度 $O(2^n n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Binary Enumeration

> **Thinking**
>
> Strength is the product of a nonempty subset, and we want the maximum. With $n\le 13$ there are $2^n-1$ subsets, so every mask can be multiplied out.
>
> The empty set is skipped; negatives and zeros participate in the product, so no prior case split is required.

The problem is actually to find the maximum product of all subsets. Since the length of the array does not exceed $13$, we can consider using the method of binary enumeration.

We enumerate all subsets in the range of $[1, 2^n)$, and for each subset, we calculate its product, and finally return the maximum value.

The time complexity is $O(2^n n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums (n ≤ 13)"]) --> A["初始化 ans = -Infinity"]
    A --> B["枚举非空子集掩码 i = 1..(2^n - 1)"]
    B --> C["按二进制位取出选中元素计算连乘积 t"]
    C --> D["用 t 更新全局最大乘积 ans = max(ans, t)"]
    D --> E{"枚举完所有掩码?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回最大实力值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2708 Maximum Strength of a Group.js](./2708%20Maximum%20Strength%20of%20a%20Group.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-strength-of-a-group/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxStrength(nums) {
    let ans = -Infinity;
    const n = nums.length;
    for(let i = 1; i < 1 << n; ++i){
        let t = 1;
        for(let j = 0; j < n; ++j){
            if (i >> j & 1) {
                t *= nums[j];
            }
        }
        ans = Math.max(ans, t);
    }
    return ans;
}
```

### Go

> 源码：[2708 Maximum Strength of a Group.go](./2708%20Maximum%20Strength%20of%20a%20Group.go)

```go
// @desc see:https://leetcode.com/problems/maximum-strength-of-a-group/description/

func maxStrength(nums []int) int64 {
	ans := int64(-1e14)
	for i := 1; i < 1<<len(nums); i++ {
		var t int64 = 1
		for j, x := range nums {
			if i>>j&1 == 1 {
				t *= int64(x)
			}
		}
		ans = max(ans, t)
	}
	return ans
}
```

### Rust

> 源码：[2708 Maximum Strength of a Group.rs](./2708%20Maximum%20Strength%20of%20a%20Group.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-strength-of-a-group/description/

impl Solution {
    pub fn max_strength(nums: Vec<i32>) -> i64 {
        0i64
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2708](https://leetcode.cn/problems/maximum-strength-of-a-group/description/) · [LeetCode #2708](https://leetcode.com/problems/maximum-strength-of-a-group/description/)。
