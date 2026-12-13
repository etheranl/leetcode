# [3566. 等积子集的划分方案 (Partition Array into Two Equal Product Subsets)](https://leetcode.cn/problems/partition-array-into-two-equal-product-subsets/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`递归`、`数组`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/partition-array-into-two-equal-product-subsets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/partition-array-into-two-equal-product-subsets/description/) | 源码：[JavaScript](./3566%20Partition%20Array%20into%20Two%20Equal%20Product%20Subsets.js) · [Go](./3566%20Partition%20Array%20into%20Two%20Equal%20Product%20Subsets.go) · [Rust](./3566%20Partition%20Array%20into%20Two%20Equal%20Product%20Subsets.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>，其中包含的正整数&nbsp;<strong>互不相同&nbsp;</strong>，另给你一个整数 <code>target</code>。</p>

<p>请判断是否可以将 <code>nums</code> 分成两个&nbsp;<strong>非空</strong>、<strong>互不相交&nbsp;</strong>的&nbsp;<strong>子集&nbsp;</strong>，并且每个元素必须 &nbsp;<strong>恰好 </strong>属于&nbsp;<strong>一个&nbsp;</strong>子集，使得这两个子集中元素的乘积都等于 <code>target</code>。</p>

<p>如果存在这样的划分，返回 <code>true</code>；否则，返回 <code>false</code>。</p>

<p><strong>子集&nbsp;</strong>是数组中元素的一个选择集合。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,6,8,4], target = 24</span></p>

<p><strong>输出：</strong> <span class="example-io">true</span></p>

<p><strong>解释：</strong>子集 <code>[3, 8]</code> 和 <code>[1, 6, 4]</code> 的乘积均为 24。因此，输出为 true 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,5,3,7], target = 15</span></p>

<p><strong>输出：</strong> <span class="example-io">false</span></p>

<p><strong>解释：</strong>无法将 <code>nums</code> 划分为两个非空的互不相交子集，使得它们的乘积均为 15。因此，输出为 false。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 12</code></li>
	<li><code>1 &lt;= target &lt;= 10<sup>15</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li><code>nums</code> 中的所有元素互不相同。</li>
</ul>

## 解题思路（中文）

### 方法一：二进制枚举

> **思考**
>
> $n$ 很小，划分成两个乘积都为 $\textit{target}$ 的非空子集，可枚举 $2^n$ 种归属。
>
> 对每个掩码分别累乘两侧，两侧都等于 $\textit{target}$ 则成功。空集与全集自然被乘积 $1$ 对不上（除非 $\textit{target}=1$ 且处理得当）所排除。

我们可以使用二进制枚举的方式来检查所有可能的子集划分。对于每个子集划分，我们可以计算两个子集的乘积，并检查它们是否都等于目标值。

具体地，我们可以使用一个整数 $i$ 来表示子集划分的状态，其中 $i$ 的二进制位表示每个元素是否属于第一个子集。对于每个可能的 $i$，我们可以计算两个子集的乘积，并检查它们是否都等于目标值。

时间复杂度 $O(2^n n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Binary Enumeration

> **Thinking**
>
> $n$ is tiny. We partition into two subsets whose products both equal $\textit{target}$, so $2^n$ assignments suffice.
>
> For each mask multiply the two sides; both equaling $\textit{target}$ is success. The empty and full sets fail unless the products happen to match, which the same check covers.

We can use binary enumeration to check all possible subset partitions. For each subset partition, we can calculate the product of the two subsets and check whether both are equal to the target value.

Specifically, we can use an integer $i$ to represent the state of the subset partition, where the binary bits of $i$ indicate whether each element belongs to the first subset. For each possible $i$, we calculate the product of the two subsets and check whether both are equal to the target value.

The time complexity is $O(2^n n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与目标乘积 target"]) --> A["枚举 0 到 2^n - 1 的子集掩码"]
    A --> B["按掩码位分别累乘两侧子集积 x 与 y"]
    B --> C{"乘积提前超过 target?"}
    C -->|"是"| D["剪枝跳过当前掩码"]
    C -->|"否"| E{"x == target 且 y == target?"}
    E -->|"是"| Z(["找到等积划分返回 true"])
    E -->|"否"| A
    D --> A
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3566 Partition Array into Two Equal Product Subsets.js](./3566%20Partition%20Array%20into%20Two%20Equal%20Product%20Subsets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/partition-array-into-two-equal-product-subsets/description/
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {boolean}
 */
function checkEqualPartitions(nums, target) {
    const n = nums.length;
    for(let i = 0; i < 1 << n; ++i){
        let [x, y] = [
            1,
            1
        ];
        for(let j = 0; j < n; ++j){
            if ((i >> j & 1) === 1) {
                x *= nums[j];
            } else {
                y *= nums[j];
            }
            if (x > target || y > target) {
                break;
            }
        }
        if (x === target && y === target) {
            return true;
        }
    }
    return false;
}
```

### Go

> 源码：[3566 Partition Array into Two Equal Product Subsets.go](./3566%20Partition%20Array%20into%20Two%20Equal%20Product%20Subsets.go)

```go
// @desc see:https://leetcode.com/problems/partition-array-into-two-equal-product-subsets/description/

func checkEqualPartitions(nums []int, target int64) bool {
	n := len(nums)
	for i := 0; i < 1<<n; i++ {
		x, y := int64(1), int64(1)
		for j, v := range nums {
			if i>>j&1 == 1 {
				x *= int64(v)
			} else {
				y *= int64(v)
			}
			if x > target || y > target {
				break
			}
		}
		if x == target && y == target {
			return true
		}
	}
	return false
}
```

### Rust

> 源码：[3566 Partition Array into Two Equal Product Subsets.rs](./3566%20Partition%20Array%20into%20Two%20Equal%20Product%20Subsets.rs)

```rust
// @desc see:https://leetcode.com/problems/partition-array-into-two-equal-product-subsets/description/

use std::collections::HashSet;
use std::num::NonZero;

impl Solution {
    pub fn check_equal_partitions(nums: Vec<i32>, target: i64) -> bool {
        let target = target.cast_unsigned();

        if nums
            .iter()
            .copied()
            .map(i32::cast_unsigned)
            .map(u128::from)
            .product::<u128>()
            != u128::from(target).pow(2)
        {
            return false;
        }

        let Some(nums) = nums
            .into_iter()
            .map(i32::cast_unsigned)
            .map(|num| NonZero::new(num).filter(|&num| target % NonZero::from(num) == 0))
            .collect::<Option<Vec<_>>>()
        else {
            return false;
        };

        let mut values = HashSet::<u64>::from([1]);
        let mut buffer = Vec::new();

        for &num in &nums {
            let num = NonZero::from(num);

            if values.contains(&(target / num)) {
                return true;
            }

            buffer.extend(values.iter().filter_map(|&lhs| lhs.checked_mul(num.get())));
            values.extend(&buffer);
            buffer.clear();
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3566](https://leetcode.cn/problems/partition-array-into-two-equal-product-subsets/description/) · [LeetCode #3566](https://leetcode.com/problems/partition-array-into-two-equal-product-subsets/description/)。
