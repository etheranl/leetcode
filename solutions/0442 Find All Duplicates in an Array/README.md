# [442. 数组中重复的数据 (Find All Duplicates in an Array)](https://leetcode.cn/problems/find-all-duplicates-in-an-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-all-duplicates-in-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-all-duplicates-in-an-array/description/) | 源码：[JavaScript](./442%20Find%20All%20Duplicates%20in%20an%20Array.js) · [Go](./442%20Find%20All%20Duplicates%20in%20an%20Array.go) · [Rust](./442%20Find%20All%20Duplicates%20in%20an%20Array.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> ，其中 <code>nums</code> 的所有整数都在范围 <code>[1, n]</code> 内，且每个整数出现 <strong>最多</strong><strong>两次</strong> 。请你找出所有出现 <strong>两次</strong> 的整数，并以数组形式返回。</p>

<p>你必须设计并实现一个时间复杂度为 <code>O(n)</code> 且仅使用常量额外空间（不包括存储输出所需的空间）的算法解决此问题。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,3,2,7,8,2,3,1]
<strong>输出：</strong>[2,3]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,2]
<strong>输出：</strong>[1]
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1]
<strong>输出：</strong>[]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= n</code></li>
	<li><code>nums</code> 中的每个元素出现 <strong>一次</strong> 或 <strong>两次</strong></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每个值落在 $[1,n]$ 且至多出现两次，进阶要求线性时间、常数额外空间。哈希表能找重复，但多用 $O(n)$ 空间。
>
> 把 $v$ 交换到下标 $v-1$（循环排序）。结束后位置 $i$ 上若不是 $i+1$，则该值是多出来的重复。
>
> 交换持续到 $\textit{nums}[i]=\textit{nums}[\textit{nums}[i]-1]$，重复值会与已就位的那个撞车而停下，不会死循环。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Values lie in $[1,n]$ and appear at most twice; the follow-up wants linear time and constant extra memory. A hash set finds duplicates but uses $O(n)$ space.
>
> Swap $v$ into index $v-1$ (cycle sort). Afterwards a value that is not $i+1$ at index $i$ is a leftover duplicate.
>
> The swap loop stops when $\textit{nums}[i]=\textit{nums}[\textit{nums}[i]-1]$, so a duplicate collides with the value already in place and never cycles forever.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入范围 1 到 n 的数组 nums"]) --> A["遍历元素 num 并计算映射下标 i = |num| - 1"]
    A --> B{"nums[i] 小于 0?"}
    B -->|"是"| C["说明 i + 1 已出现过将其加入结果列表"]
    B -->|"否"| D["将 nums[i] 取反标记为已访问"]
    C --> A
    D --> A
    A -->|"遍历完成"| Z(["返回重复数字列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[442 Find All Duplicates in an Array.js](./442%20Find%20All%20Duplicates%20in%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-all-duplicates-in-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findDuplicates = function (nums) {
  const result = [];
  for (const num of nums) {
    const i = Math.abs(num) - 1;
    if (nums[i] < 0) result.push(i + 1);
    else nums[i] = -nums[i];
  }
  return result;
};
```

### Go

> 源码：[442 Find All Duplicates in an Array.go](./442%20Find%20All%20Duplicates%20in%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-all-duplicates-in-an-array/description/

func findDuplicates(nums []int) []int {
	for i := range nums {
		for nums[i] != nums[nums[i]-1] {
			nums[i], nums[nums[i]-1] = nums[nums[i]-1], nums[i]
		}
	}
	var ans []int
	for i, v := range nums {
		if v != i+1 {
			ans = append(ans, v)
		}
	}
	return ans
}
```

### Rust

> 源码：[442 Find All Duplicates in an Array.rs](./442%20Find%20All%20Duplicates%20in%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-all-duplicates-in-an-array/description/

impl Solution {
    pub fn find_duplicates(nums: Vec<i32>) -> Vec<i32> {
        const MARKER: i32 = 1 << 31;

        let mut result = Vec::new();
        let mut nums = nums;

        for i in 0..nums.len() {
            let num = nums[i] & !MARKER;
            let target = &mut nums[(num - 1) as usize];

            if *target & MARKER == 0 {
                *target |= MARKER;
            } else {
                result.push(num);
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #442](https://leetcode.cn/problems/find-all-duplicates-in-an-array/description/) · [LeetCode #442](https://leetcode.com/problems/find-all-duplicates-in-an-array/description/)。
