# [3024. 三角形类型 (Type of Triangle)](https://leetcode.cn/problems/type-of-triangle/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`多边形`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/type-of-triangle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/type-of-triangle/description/) | 源码：[JavaScript](./3024%20Type%20of%20Triangle.js) · [Go](./3024%20Type%20of%20Triangle.go) · [Rust](./3024%20Type%20of%20Triangle.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始长度为 <code>3</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;，需要用它们来构造三角形。</p>

<ul>
	<li>如果一个三角形的所有边长度相等，那么这个三角形称为&nbsp;<strong>equilateral</strong>&nbsp;。</li>
	<li>如果一个三角形恰好有两条边长度相等，那么这个三角形称为&nbsp;<strong>isosceles</strong>&nbsp;。</li>
	<li>如果一个三角形三条边的长度互不相同，那么这个三角形称为&nbsp;<strong>scalene</strong>&nbsp;。</li>
</ul>

<p>如果这个数组无法构成一个三角形，请你返回字符串&nbsp;<code>"none"</code>&nbsp;，否则返回一个字符串表示这个三角形的类型。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [3,3,3]
<b>输出：</b>"equilateral"
<b>解释：</b>由于三条边长度相等，所以可以构成一个等边三角形，返回 "equilateral" 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [3,4,5]
<b>输出：</b>"scalene"
<b>解释：</b>
nums[0] + nums[1] = 3 + 4 = 7 ，大于 nums[2] = 5 <span style="text-wrap: wrap;">。</span>
nums[0] + nums[2] = 3 + 5 = 8 ，大于 nums[1] = 4 。
nums[1] + nums[2] = 4 + 5 = 9 ，大于 nums[0] = 3 。
由于任意两边之和都大于第三边，所以可以构成一个三角形，因为三条边的长度互不相等，所以返回 "scalene"。
</pre>

<p><strong>提示：</strong></p>

<ul>
	<li><code>nums.length == 3</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 分类讨论

> **思考**
>
> 三边已给出且范围很小。先判定能否构成三角形，再区分等边、等腰与不等边。
>
> 排序后三角形不等式化为 $a+b>c$；等边即最小等于最大；等腰即相邻两边相等。
>
> 为此先排序再按上述顺序分支。

我们先对数组进行排序，然后根据三角形的定义进行分类讨论即可。

- 如果最小的两个数之和小于等于最大的数，那么无法构成三角形，返回 "none"。
- 如果最小的数等于最大的数，那么是等边三角形，返回 "equilateral"。
- 如果最小的数等于中间的数或者中间的数等于最大的数，那么是等腰三角形，返回 "isosceles"。
- 否则，返回 "scalene"。

时间复杂度 $O(1)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Sorting + Case Discussion

> **Thinking**
>
> Three side lengths are given and tiny. We first test the triangle inequality, then distinguish equilateral, isosceles, and scalene.
>
> After sorting, the inequality is $a+b>c$; equilateral is $\min=\max$; isosceles is any adjacent pair equal.
>
> Sort, then branch in that order.

First, we sort the array, and then we can classify and discuss according to the definition of a triangle.

- If the sum of the smallest two numbers is less than or equal to the largest number, then it cannot form a triangle, return "none".
- If the smallest number is equal to the largest number, then it is an equilateral triangle, return "equilateral".
- If the smallest number is equal to the middle number or the middle number is equal to the largest number, then it is an isosceles triangle, return "isosceles".
- Otherwise, return "scalene".

The time complexity is $O(1)$, and the space complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入三边数组 nums"]) --> A["对 nums 升序排序"]
    A --> B{"nums[0] + nums[1] ≤ nums[2]?"}
    B -->|"是"| C(["返回 none"])
    B -->|"否"| D{"nums[0] = nums[2]?"}
    D -->|"是"| E(["返回 equilateral"])
    D -->|"否"| F{"nums[0] = nums[1] 或 nums[1] = nums[2]?"}
    F -->|"是"| G(["返回 isosceles"])
    F -->|"否"| Z(["返回 scalene"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3024 Type of Triangle.js](./3024%20Type%20of%20Triangle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/type-of-triangle/description/
 */

/**
 * @param {number[]} nums
 * @return {string}
 */
function triangleType(nums) {
    nums.sort((a, b)=>a - b);
    if (nums[0] + nums[1] <= nums[2]) {
        return 'none';
    }
    if (nums[0] === nums[2]) {
        return 'equilateral';
    }
    if (nums[0] === nums[1] || nums[1] === nums[2]) {
        return 'isosceles';
    }
    return 'scalene';
}
```

### Go

> 源码：[3024 Type of Triangle.go](./3024%20Type%20of%20Triangle.go)

```go
// @desc see:https://leetcode.com/problems/type-of-triangle/description/

func triangleType(nums []int) string {
	sort.Ints(nums)
	if nums[0]+nums[1] <= nums[2] {
		return "none"
	}
	if nums[0] == nums[2] {
		return "equilateral"
	}
	if nums[0] == nums[1] || nums[1] == nums[2] {
		return "isosceles"
	}
	return "scalene"
}
```

### Rust

> 源码：[3024 Type of Triangle.rs](./3024%20Type%20of%20Triangle.rs)

```rust
// @desc see:https://leetcode.com/problems/type-of-triangle/description/

use std::mem;

impl Solution {
    pub fn triangle_type(nums: Vec<i32>) -> String {
        const BUFFER: &str = "isoscelescalenequilateral";

        let isosceles = &BUFFER[..9];
        let scalene = &BUFFER[8..15];
        let equilateral = &BUFFER[14..];
        let [mut a, mut b, mut c] = <[_; 3]>::map(nums.try_into().ok().unwrap(), i32::cast_unsigned);

        'block: {
            let max = if b > a {
                if c > b { &mut c } else { &mut b }
            } else if c > a {
                &mut c
            } else {
                break 'block;
            };

            mem::swap(&mut a, max);
        }

        String::from(if b + c > a {
            if a == b {
                if a == c { equilateral } else { isosceles }
            } else if a == c || b == c {
                isosceles
            } else {
                scalene
            }
        } else {
            "none"
        })
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3024](https://leetcode.cn/problems/type-of-triangle/description/) · [LeetCode #3024](https://leetcode.com/problems/type-of-triangle/description/)。
