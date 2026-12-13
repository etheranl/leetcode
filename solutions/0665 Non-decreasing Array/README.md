# [665. 非递减数列 (Non-decreasing Array)](https://leetcode.cn/problems/non-decreasing-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/non-decreasing-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/non-decreasing-array/description/) | 源码：[JavaScript](./665%20Non-decreasing%20Array.js) · [Go](./665%20Non-decreasing%20Array.go) · [Rust](./665%20Non-decreasing%20Array.rs)

## 题目描述

<p>给你一个长度为&nbsp;<code>n</code>&nbsp;的整数数组<meta charset="UTF-8" />&nbsp;<code>nums</code>&nbsp;，请你判断在 <strong>最多 </strong>改变&nbsp;<code>1</code> 个元素的情况下，该数组能否变成一个非递减数列。</p>

<p>我们是这样定义一个非递减数列的：&nbsp;对于数组中任意的&nbsp;<code>i</code> <code>(0 &lt;= i &lt;= n-2)</code>，总满足 <code>nums[i] &lt;= nums[i + 1]</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [4,2,3]
<strong>输出:</strong> true
<strong>解释:</strong> 你可以通过把第一个 4 变成 1 来使得它成为一个非递减数列。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [4,2,1]
<strong>输出:</strong> false
<strong>解释:</strong> 你不能在只改变一个元素的情况下将其变为非递减数列。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>
<meta charset="UTF-8" />

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>-10<sup>5</sup>&nbsp;&lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：两次遍历

> **思考**
>
> 最多改一个数使数组非递减。出现两处下降则无解；一处下降时改左边或改右边都可能。
>
> 找到第一处 $a>b$，分别尝试把 $a$ 改成 $b$、把 $b$ 改成 $a$，再检查整段是否有序。没有下降则本身已合法。

在最多改变一个元素的情况下，若要将数组变成非递减数列，那么数组最多只能有一个位置，其左右两侧的元素不满足非递减数列的要求。也即数组中只会存在一个位置 $i$，使得 $\textit{nums}[i] \gt \textit{nums}[i+1]$。

因此，我们可以从左到右遍历数组，找到第一个不满足非递减数列要求的位置 $i$，然后将 $\textit{nums}[i]$ 修改为 $\textit{nums}[i+1]$ 或者将 $\textit{nums}[i+1]$ 修改为 $\textit{nums}[i]$，再判断修改后的数组是否满足非递减数列的要求。如果满足，则返回 `true`，否则返回 `false`。

遍历结束后，如果没有找到不满足非递减数列要求的位置，说明数组本身就是非递减数列，返回 `true`。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Change at most one value to make the array non-decreasing. Two descents fail; one descent can be fixed on either side.
>
> At the first $a>b$, try setting $a$ to $b$ and $b$ to $a$, then test sortedness. No descent means it already works.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A{"扫描找首个 nums[i] 大于 nums[i+1]?"}
    A -->|"未找到"| T(["数组已有序，返回 true"])
    A -->|"找到 (a, b)"| B["尝试方案一：将 nums[i] 改为 b 后检验全数组非递减"]
    B --> C{"检验通过?"}
    C -->|"是"| T
    C -->|"否"| D["尝试方案二：将 nums[i+1] 改为 a 后检验全数组非递减"]
    D --> E{"检验通过?"}
    E -->|"是"| T
    E -->|"否"| F(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[665 Non-decreasing Array.js](./665%20Non-decreasing%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/non-decreasing-array/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
function checkPossibility(nums) {
    const isSorted = (nums)=>{
        for(let i = 0; i < nums.length - 1; ++i){
            if (nums[i] > nums[i + 1]) {
                return false;
            }
        }
        return true;
    };
    for(let i = 0; i < nums.length - 1; ++i){
        const a = nums[i], b = nums[i + 1];
        if (a > b) {
            nums[i] = b;
            if (isSorted(nums)) {
                return true;
            }
            nums[i] = a;
            nums[i + 1] = a;
            return isSorted(nums);
        }
    }
    return true;
}
```

### Go

> 源码：[665 Non-decreasing Array.go](./665%20Non-decreasing%20Array.go)

```go
// @desc see:https://leetcode.com/problems/non-decreasing-array/description/

func checkPossibility(nums []int) bool {
	isSorted := func(nums []int) bool {
		for i, b := range nums[1:] {
			if nums[i] > b {
				return false
			}
		}
		return true
	}
	for i := 0; i < len(nums)-1; i++ {
		a, b := nums[i], nums[i+1]
		if a > b {
			nums[i] = b
			if isSorted(nums) {
				return true
			}
			nums[i] = a
			nums[i+1] = a
			return isSorted(nums)
		}
	}
	return true
}
```

### Rust

> 源码：[665 Non-decreasing Array.rs](./665%20Non-decreasing%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/non-decreasing-array/description/

impl Solution {
    fn is_sorted(nums: &[i32]) -> bool {
        nums.iter().zip(&nums[1..]).all(|(lhs, rhs)| lhs <= rhs)
    }
    pub fn check_possibility(nums: Vec<i32>) -> bool {
        if let Some((i, (lhs, rhs))) = nums
            .iter()
            .zip(&nums[1..])
            .enumerate()
            .find(|(_, (lhs, rhs))| lhs > rhs)
        {
            if nums.get(i.wrapping_sub(1)).is_none_or(|x| x <= rhs) {
                Self::is_sorted(&nums[i + 1..])
            } else {
                let suffix = &nums[i + 2..];

                suffix
                    .first()
                    .is_none_or(|suffix_first| lhs <= suffix_first && Self::is_sorted(suffix))
            }
        } else {
            true
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #665](https://leetcode.cn/problems/non-decreasing-array/description/) · [LeetCode #665](https://leetcode.com/problems/non-decreasing-array/description/)。
