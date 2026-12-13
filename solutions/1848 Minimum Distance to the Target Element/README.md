# [1848. 到目标元素的最小距离 (Minimum Distance to the Target Element)](https://leetcode.cn/problems/minimum-distance-to-the-target-element/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-distance-to-the-target-element/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-distance-to-the-target-element/description/) | 源码：[JavaScript](./1848%20Minimum%20Distance%20to%20the%20Target%20Element.js) · [Go](./1848%20Minimum%20Distance%20to%20the%20Target%20Element.go) · [Rust](./1848%20Minimum%20Distance%20to%20the%20Target%20Element.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> （下标 <strong>从 0 开始</strong> 计数）以及两个整数 <code>target</code> 和 <code>start</code> ，请你找出一个下标 <code>i</code> ，满足 <code>nums[i] == target</code> 且 <code>abs(i - start)</code> <strong>最小化</strong> 。注意：<code>abs(x)</code> 表示 <code>x</code> 的绝对值。</p>

<p>返回 <code>abs(i - start)</code> 。</p>

<p>题目数据保证 <code>target</code> 存在于 <code>nums</code> 中。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4,5], target = 5, start = 3
<strong>输出：</strong>1
<strong>解释：</strong>nums[4] = 5 是唯一一个等于 target 的值，所以答案是 abs(4 - 3) = 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1], target = 1, start = 0
<strong>输出：</strong>0
<strong>解释：</strong>nums[0] = 1 是唯一一个等于 target 的值，所以答案是 abs(0 - 0) = 0 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,1,1,1,1,1,1,1,1], target = 1, start = 0
<strong>输出：</strong>0
<strong>解释：</strong>nums 中的每个值都是 1 ，但 nums[0] 使 abs(i - start) 的结果得以最小化，所以答案是 abs(0 - 0) = 0 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 1000</code></li>
	<li><code>1 <= nums[i] <= 10<sup>4</sup></code></li>
	<li><code>0 <= start < nums.length</code></li>
	<li><code>target</code> 存在于 <code>nums</code> 中</li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 目标值保证出现，求与 $\textit{start}$ 下标距离最小的出现位置。不必构造额外结构。
>
> 一次遍历所有等于 $\textit{target}$ 的下标，取 $|i-\textit{start}|$ 的最小值。

遍历数组，找到所有等于 $\textit{target}$ 的下标，然后计算 $|i - \textit{start}|$，取最小值即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> The target is guaranteed to appear; we need the closest index to $\textit{start}$. No auxiliary structure is required.
>
> Scan every index equal to $\textit{target}$ and take the minimum of $|i-\textit{start}|$.

Traverse the array, find all indices equal to $\textit{target}$, then calculate $|i - \textit{start}|$, and take the minimum value.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 ans = ∞"]) --> A["遍历下标 i = 0..n-1"]
    A --> B{"nums[i] = target?"}
    B -->|"是"| C["更新 ans = min(ans, |i - start|)"]
    B -->|"否"| D["跳过当前下标"]
    C --> A
    D --> A
    A -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1848 Minimum Distance to the Target Element.js](./1848%20Minimum%20Distance%20to%20the%20Target%20Element.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-distance-to-the-target-element/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @param {number} start
 * @return {number}
 */
function getMinDistance(nums, target, start) {
    let ans = Infinity;
    for(let i = 0; i < nums.length; ++i){
        if (nums[i] === target) {
            ans = Math.min(ans, Math.abs(i - start));
        }
    }
    return ans;
}
```

### Go

> 源码：[1848 Minimum Distance to the Target Element.go](./1848%20Minimum%20Distance%20to%20the%20Target%20Element.go)

```go
// @desc see:https://leetcode.com/problems/minimum-distance-to-the-target-element/description/

func getMinDistance(nums []int, target int, start int) int {
	ans := 1 << 30
	for i, x := range nums {
		if t := abs(i - start); x == target && t < ans {
			ans = t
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

> 源码：[1848 Minimum Distance to the Target Element.rs](./1848%20Minimum%20Distance%20to%20the%20Target%20Element.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-distance-to-the-target-element/description/

impl Solution {
    pub fn get_min_distance(nums: Vec<i32>, target: i32, start: i32) -> i32 {
        nums.iter()
            .enumerate()
            .filter(|&(_, &x)| x == target)
            .map(|(i, _)| ((i as i32) - start).abs())
            .min()
            .unwrap_or_default()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1848](https://leetcode.cn/problems/minimum-distance-to-the-target-element/description/) · [LeetCode #1848](https://leetcode.com/problems/minimum-distance-to-the-target-element/description/)。
