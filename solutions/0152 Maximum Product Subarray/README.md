# [152. 乘积最大子数组 (Maximum Product Subarray)](https://leetcode.cn/problems/maximum-product-subarray/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-product-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-product-subarray/description/) | 源码：[JavaScript](./152%20Maximum%20Product%20Subarray.js) · [Go](./152%20Maximum%20Product%20Subarray.go) · [Rust](./152%20Maximum%20Product%20Subarray.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>&nbsp;，请你找出数组中乘积最大的非空连续 <span data-keyword="subarray-nonempty">子数组</span>（该子数组中至少包含一个数字），并返回该子数组所对应的乘积。</p>

<p>测试用例的答案是一个&nbsp;<strong>32-位</strong> 整数。</p>

<p><strong>请注意</strong>，一个只包含一个元素的数组的乘积是这个元素的值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [2,3,-2,4]
<strong>输出:</strong> <code>6</code>
<strong>解释:</strong>&nbsp;子数组 [2,3] 有最大乘积 6。
</pre>

<p><strong class="example">示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [-2,0,-1]
<strong>输出:</strong> 0
<strong>解释:</strong>&nbsp;结果不能为 2, 因为 [-2,-1] 不是子数组。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>-10 &lt;= nums[i] &lt;= 10</code></li>
	<li><code>nums</code> 的任何子数组的乘积都 <strong>保证</strong>&nbsp;是一个 <strong>32-位</strong> 整数</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 最大子数组和可以用 Kadane，乘积则不同：负数会让最大变最小、最小变最大，零会切断。 $n\le 2\times 10^4$。同时维护以当前位置结尾的最大与最小乘积，新数乘上两者或单独成段，三者取最大/最小。答案是扫描过程中最大乘积的最大值。

我们定义两个变量 $f$ 和 $g$，其中 $f$ 表示以 $\textit{nums}[i]$ 结尾的乘积最大子数组的乘积，而 $g$ 表示以 $\textit{nums}[i]$ 结尾的乘积最小子数组的乘积。初始时 $f$ 和 $g$ 都等于 $\textit{nums}[0]$。答案为所有 $f$ 中的最大值。

从 $i=1$ 开始，我们可以考虑将第 $i$ 个数 $\textit{nums}[i]$ 添加到前面的乘积最大或者乘积最小的子数组乘积的后面，或者单独作为一个子数组乘积（即此时子数组长度只有 $1$）。我们将此前的乘积最大值记为 $ff$，乘积最小值记为 $gg$，那么 $f = \max(f, ff \times \textit{nums}[i], gg \times \textit{nums}[i])$，而 $g = \min(g, ff \times \textit{nums}[i], gg \times \textit{nums}[i])$。接下来，我们更新答案 $\textit{ans} = \max(\textit{ans}, f)$，然后继续计算下一个位置。

最后的答案即为 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。我们只需要遍历数组一次即可求得答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Kadane works for sums; products flip when a negative appears, and a zero resets the run. $n\le 2\times 10^4$. Keep the max and min product ending here; the new value may multiply either or start a new segment. The answer is the best max seen.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 max = min = best = nums[0]"]
    A --> B["从下标 1 遍历元素 x = nums[i]"]
    B --> C["计算 x, max*x, min*x 三个候选积"]
    C --> D["更新当前最大积 max 与最小积 min"]
    D --> E["用 max 更新全局最优 best"]
    E --> F{"是否遍历完数组?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回最大子数组乘积 best"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[152 Maximum Product Subarray.js](./152%20Maximum%20Product%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-product-subarray/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function (nums) {
  let best = nums[0], max = nums[0], min = nums[0];
  for (let i = 1; i < nums.length; i++) {
    const candidates = [nums[i], max * nums[i], min * nums[i]];
    max = Math.max(...candidates);
    min = Math.min(...candidates);
    best = Math.max(best, max);
  }
  return best;
};
```

### Go

> 源码：[152 Maximum Product Subarray.go](./152%20Maximum%20Product%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/maximum-product-subarray/description/

func maxProduct(nums []int) int {
	f, g, ans := nums[0], nums[0], nums[0]
	for _, x := range nums[1:] {
		ff, gg := f, g
		f = max(x, max(ff*x, gg*x))
		g = min(x, min(ff*x, gg*x))
		ans = max(ans, f)
	}
	return ans
}
```

### Rust

> 源码：[152 Maximum Product Subarray.rs](./152%20Maximum%20Product%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-product-subarray/description/

impl Solution {
    pub fn max_product(nums: Vec<i32>) -> i32 {
        let mut f = nums[0];
        let mut g = nums[0];
        let mut ans = nums[0];
        for &x in nums.iter().skip(1) {
            let (ff, gg) = (f, g);
            f = x.max(x * ff).max(x * gg);
            g = x.min(x * ff).min(x * gg);
            ans = ans.max(f);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #152](https://leetcode.cn/problems/maximum-product-subarray/description/) · [LeetCode #152](https://leetcode.com/problems/maximum-product-subarray/description/)。
