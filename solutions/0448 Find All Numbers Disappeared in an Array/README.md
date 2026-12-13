# [448. 找到所有数组中消失的数字 (Find All Numbers Disappeared in an Array)](https://leetcode.cn/problems/find-all-numbers-disappeared-in-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/find-all-numbers-disappeared-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/description/) | 源码：[JavaScript](./448%20Find%20All%20Numbers%20Disappeared%20in%20an%20Array.js) · [Go](./448%20Find%20All%20Numbers%20Disappeared%20in%20an%20Array.go) · [Rust](./448%20Find%20All%20Numbers%20Disappeared%20in%20an%20Array.rs)

## 题目描述

<p>给你一个含 <code>n</code> 个整数的数组 <code>nums</code> ，其中 <code>nums[i]</code> 在区间 <code>[1, n]</code> 内。请你找出所有在 <code>[1, n]</code> 范围内但没有出现在 <code>nums</code> 中的数字，并以数组的形式返回结果。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,3,2,7,8,2,3,1]
<strong>输出：</strong>[5,6]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1]
<strong>输出：</strong>[2]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 <= n <= 10<sup>5</sup></code></li>
	<li><code>1 <= nums[i] <= n</code></li>
</ul>

<p><strong>进阶：</strong>你能在不使用额外空间且时间复杂度为<em> </em><code>O(n)</code><em> </em>的情况下解决这个问题吗? 你可以假定返回的数组不算在额外空间内。</p>

## 解题思路（中文）

### 方法一：数组或哈希表

> **思考**
>
> 值域为 $[1,n]$，缺的是集合差。哈希集合记录出现过的数，再扫一遍 $1..n$。线性时间，额外 $O(n)$ 空间。
>
> 进阶要求常数空间，这一解先保证正确。

我们可以使用数组或哈希表记录数组中的数字，然后遍历 `[1, n]` 区间内的数字，若数字不存在于数组或哈希表中，则说明数组中缺失该数字，将其添加到结果列表中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Values lie in $[1,n]$; missing numbers are a set difference. Store seen values in a hash set and scan $1..n$. Linear time, $O(n)$ extra space.
>
> The follow-up wants constant extra memory; this solution establishes correctness first.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["首趟遍历按 i = |num| - 1 将正数 nums[i] 置负"]
    A --> B["次趟遍历下标 0 到 n - 1"]
    B --> C{"nums[i] 大于 0?"}
    C -->|"是"| D["将缺失数字 i + 1 加入结果数组"]
    C -->|"否"| E["跳过已出现数字"]
    D --> B
    E --> B
    B -->|"遍历完成"| Z(["返回缺失数字列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[448 Find All Numbers Disappeared in an Array.js](./448%20Find%20All%20Numbers%20Disappeared%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findDisappearedNumbers = function (nums) {
  for (const num of nums) {
    const i = Math.abs(num) - 1;
    if (nums[i] > 0) nums[i] = -nums[i];
  }
  const result = [];
  for (let i = 0; i < nums.length; i++) if (nums[i] > 0) result.push(i + 1);
  return result;
};
```

### Go

> 源码：[448 Find All Numbers Disappeared in an Array.go](./448%20Find%20All%20Numbers%20Disappeared%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/description/

func findDisappearedNumbers(nums []int) (ans []int) {
	n := len(nums)
	s := make([]bool, n+1)
	for _, x := range nums {
		s[x] = true
	}
	for i := 1; i <= n; i++ {
		if !s[i] {
			ans = append(ans, i)
		}
	}
	return
}
```

### Rust

> 源码：[448 Find All Numbers Disappeared in an Array.rs](./448%20Find%20All%20Numbers%20Disappeared%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/description/

impl Solution {
    pub fn find_disappeared_numbers(nums: Vec<i32>) -> Vec<i32> {
        const MARKER: i32 = 1 << 31;

        let mut nums = nums;

        for i in 0..nums.len() {
            let index = ((nums[i] & !MARKER) - 1) as usize;

            nums[index] |= MARKER;
        }

        (1..=nums.len() as _)
            .filter(|i| nums[(i - 1) as usize] & MARKER == 0)
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #448](https://leetcode.cn/problems/find-all-numbers-disappeared-in-an-array/description/) · [LeetCode #448](https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/description/)。
