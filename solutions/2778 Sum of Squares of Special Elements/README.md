# [2778. 特殊元素平方和 (Sum of Squares of Special Elements )](https://leetcode.cn/problems/sum-of-squares-of-special-elements/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-squares-of-special-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-squares-of-special-elements/description/) | 源码：[JavaScript](./2778%20Sum%20of%20Squares%20of%20Special%20Elements.js) · [Go](./2778%20Sum%20of%20Squares%20of%20Special%20Elements.go) · [Rust](./2778%20Sum%20of%20Squares%20of%20Special%20Elements.rs)

## 题目描述

<p>给你一个下标从 <strong>1</strong> 开始、长度为 <code>n</code> 的整数数组 <code>nums</code> 。</p>

<p>对 <code>nums</code> 中的元素 <code>nums[i]</code> 而言，如果 <code>n</code>&nbsp;能够被 <code>i</code> 整除，即 <code>n % i == 0</code> ，则认为 <code>nums[i]</code> 是一个 <strong>特殊元素</strong> 。</p>

<p>返回 <code>nums</code> 中所有 <strong>特殊元素</strong> 的 <strong>平方和</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4]
<strong>输出：</strong>21
<strong>解释：</strong>nums 中共有 3 个特殊元素：nums[1]，因为 4 被 1 整除；nums[2]，因为 4 被 2 整除；以及 nums[4]，因为 4 被 4 整除。 
因此，nums 中所有特殊元素的平方和等于 nums[1] * nums[1] + nums[2] * nums[2] + nums[4] * nums[4] = 1 * 1 + 2 * 2 + 4 * 4 = 21 。  
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,7,1,19,18,3]
<strong>输出：</strong>63
<strong>解释：</strong>nums 中共有 4 个特殊元素：nums[1]，因为 6 被 1 整除；nums[2] ，因为 6 被 2 整除；nums[3]，因为 6 被 3 整除；以及 nums[6]，因为 6 被 6 整除。 
因此，nums 中所有特殊元素的平方和等于 nums[1] * nums[1] + nums[2] * nums[2] + nums[3] * nums[3] + nums[6] * nums[6] = 2 * 2 + 7 * 7 + 1 * 1 + 3 * 3 = 63 。 </pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length == n &lt;= 50</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 特殊元素是下标（从 $1$ 计）能整除 $n$ 的项，求它们的平方和。不必另开数组收集下标。
>
> 枚举 $i=1..n$，当 $n\bmod i=0$ 时把 $\textit{nums}[i-1]^2$ 累加。

我们可以枚举数组中的每个元素，判断其是否为特殊元素，如果是则将其平方加入答案中。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A special element is one whose $1$-based index divides $n$; we want the sum of their squares. Collecting the indices first is unnecessary.
>
> Enumerate $i=1..n$ and add $\textit{nums}[i-1]^2$ whenever $n\bmod i=0$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度 n 的数组 nums"]) --> A["初始化 ans = 0，遍历下标 i = 0..n-1"]
    A --> B{"n % (i + 1) == 0?"}
    B -->|"是"| C["累加 ans += nums[i] × nums[i]"]
    B -->|"否"| D{"是否遍历完数组?"}
    C --> D
    D -->|"否"| A
    D -->|"是"| Z(["返回特殊元素平方和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2778 Sum of Squares of Special Elements.js](./2778%20Sum%20of%20Squares%20of%20Special%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-squares-of-special-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function sumOfSquares(nums) {
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        if (n % (i + 1) === 0) {
            ans += nums[i] * nums[i];
        }
    }
    return ans;
}
```

### Go

> 源码：[2778 Sum of Squares of Special Elements.go](./2778%20Sum%20of%20Squares%20of%20Special%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-squares-of-special-elements/description/

func sumOfSquares(nums []int) (ans int) {
	n := len(nums)
	for i, x := range nums {
		if n%(i+1) == 0 {
			ans += x * x
		}
	}
	return
}
```

### Rust

> 源码：[2778 Sum of Squares of Special Elements.rs](./2778%20Sum%20of%20Squares%20of%20Special%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-squares-of-special-elements/description/

impl Solution {
    pub fn sum_of_squares(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut ans = 0;
        for (i, &x) in nums.iter().enumerate() {
            if n % (i + 1) == 0 {
                ans += x * x;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2778](https://leetcode.cn/problems/sum-of-squares-of-special-elements/description/) · [LeetCode #2778](https://leetcode.com/problems/sum-of-squares-of-special-elements/description/)。
