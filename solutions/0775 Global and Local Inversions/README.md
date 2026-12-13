# [775. 全局倒置与局部倒置 (Global and Local Inversions)](https://leetcode.cn/problems/global-and-local-inversions/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/global-and-local-inversions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/global-and-local-inversions/description/) | 源码：[JavaScript](./775%20Global%20and%20Local%20Inversions.js) · [Go](./775%20Global%20and%20Local%20Inversions.go) · [Rust](./775%20Global%20and%20Local%20Inversions.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> ，表示由范围 <code>[0, n - 1]</code> 内所有整数组成的一个排列。</p>

<p><strong>全局倒置</strong> 的数目等于满足下述条件不同下标对 <code>(i, j)</code> 的数目：</p>

<ul>
	<li><code>0 &lt;= i &lt; j &lt; n</code></li>
	<li><code>nums[i] &gt; nums[j]</code></li>
</ul>

<p><strong>局部倒置</strong> 的数目等于满足下述条件的下标 <code>i</code> 的数目：</p>

<ul>
	<li><code>0 &lt;= i &lt; n - 1</code></li>
	<li><code>nums[i] &gt; nums[i + 1]</code></li>
</ul>

<p>当数组 <code>nums</code> 中 <strong>全局倒置</strong> 的数量等于 <strong>局部倒置</strong> 的数量时，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,0,2]
<strong>输出：</strong>true
<strong>解释：</strong>有 1 个全局倒置，和 1 个局部倒置。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,0]
<strong>输出：</strong>false
<strong>解释：</strong>有 2 个全局倒置，和 1 个局部倒置。
</pre>

&nbsp;

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt; n</code></li>
	<li><code>nums</code> 中的所有整数 <strong>互不相同</strong></li>
	<li><code>nums</code> 是范围 <code>[0, n - 1]</code> 内所有数字组成的一个排列</li>
</ul>

## 解题思路（中文）

### 方法一：维护前缀最大值

> **思考**
>
> 判断全局逆序是否等于局部（相邻）逆序。 $n\le 10^5$，数全部逆序对可以，但更弱的条件是：不存在跨度大于 $1$ 的逆序。
>
> 即不存在 $i\le j-2$ 且 $\textit{nums}[i]>\textit{nums}[j]$。维护 $\textit{nums}[0..i-2]$ 的最大值，一旦大于 $\textit{nums}[i]$ 则失败。

根据题意，我们可以发现，一个数组中的局部倒置一定是全局倒置，但是全局倒置不一定是局部倒置。也就是说，全局倒置的数量一定大于等于局部倒置的数量。

因此，我们枚举每个数 $\textit{nums}[i]$，其中 $2 \leq i \leq n - 1$，维护前缀数组 $\textit{nums}[0,..i-2]$ 中的最大值，记为 $mx$。如果存在 $mx$ 大于 $\textit{nums}[i]$，则说明全局倒置的数量大于局部倒置的数量，返回 `false` 即可。

遍历结束后，返回 `true`。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Decide whether global inversions equal adjacent ones. $n\le 10^5$. Equivalently, there is no inversion of distance greater than $1$.
>
> No $i\le j-2$ with $\textit{nums}[i]>\textit{nums}[j]$. Track the prefix max of $\textit{nums}[0..i-2]$ and fail if it exceeds $\textit{nums}[i]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排列 nums"]) --> A["从 i = 0 到 n - 1 逐个扫描元素"]
    A --> B{"|nums[i] - i| 大于 1?"}
    B -->|"是"| Z1(["存在非局部倒置，返回 false"])
    B -->|"否"| C{"所有元素检查完毕?"}
    C -->|"否"| A
    C -->|"是"| Z2(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[775 Global and Local Inversions.js](./775%20Global%20and%20Local%20Inversions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/global-and-local-inversions/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var isIdealPermutation = function(nums) {
  for (let i = 0; i < nums.length; i++) {
    if (Math.abs(nums[i] - i) > 1) {
      return false;
    }
  }
  return true;
};
```

### Go

> 源码：[775 Global and Local Inversions.go](./775%20Global%20and%20Local%20Inversions.go)

```go
// @desc see:https://leetcode.com/problems/global-and-local-inversions/description/

func isIdealPermutation(nums []int) bool {
	mx := 0
	for i := 2; i < len(nums); i++ {
		mx = max(mx, nums[i-2])
		if mx > nums[i] {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[775 Global and Local Inversions.rs](./775%20Global%20and%20Local%20Inversions.rs)

```rust
// @desc see:https://leetcode.com/problems/global-and-local-inversions/description/

impl Solution {
    pub fn is_ideal_permutation(nums: Vec<i32>) -> bool {
        for (i, num) in (0..).zip(nums) {
            if !matches!(num - i, -1..=1) {
                return false;
            }
        }

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #775](https://leetcode.cn/problems/global-and-local-inversions/description/) · [LeetCode #775](https://leetcode.com/problems/global-and-local-inversions/description/)。
