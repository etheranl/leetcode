# [3745. 三元素表达式的最大值 (Maximize Expression of Three Elements)](https://leetcode.cn/problems/maximize-expression-of-three-elements/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`枚举`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-expression-of-three-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-expression-of-three-elements/description/) | 源码：[JavaScript](./3745%20Maximize%20Expression%20of%20Three%20Elements.js) · [Go](./3745%20Maximize%20Expression%20of%20Three%20Elements.go) · [Rust](./3745%20Maximize%20Expression%20of%20Three%20Elements.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>从 <code>nums</code> 中选择三个元素 <code>a</code>、<code>b</code> 和 <code>c</code>，它们的下标需&nbsp;<strong>互不相同</strong>&nbsp;，使表达式 <code>a + b - c</code> 的值最大化。</p>

<p>返回该表达式可能的<strong>&nbsp;最大值&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,4,2,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<p>可以选择 <code>a = 4</code>，<code>b = 5</code>，<code>c = 1</code>。表达式的值为 <code>4 + 5 - 1 = 8</code>，这是可能的最大值。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-2,0,5,-2,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">11</span></p>

<p><strong>解释：</strong></p>

<p>可以选择 <code>a = 5</code>，<code>b = 4</code>，<code>c = -2</code>。表达式的值为 <code>5 + 4 - (-2) = 11</code>，这是可能的最大值。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 100</code></li>
	<li><code>-100 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：求最大值和次大值以及最小值

> **思考**
>
> $a+b-c$ 要最大，应取最大的两个数作 $a,b$，最小的数作 $c$。一遍扫描维护最大值、次大值与最小值即可，无需排序。

根据题目描述，我们需要选择三个互不相同下标的元素 $a$、 $b$ 和 $c$，使得表达式 $a + b - c$ 的值最大化。

我们只需要遍历数组，找到最大的两个元素 $a$ 和 $b$ 以及最小的元素 $c$。然后计算表达式的值即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Find Maximum, Second Maximum, and Minimum Values

> **Thinking**
>
> $a+b-c$ is maximized by the two largest values as $a,b$ and the smallest as $c$. One scan that tracks the maximum, second maximum, and minimum is enough; sorting is unnecessary.

According to the problem description, we need to choose three elements $a$, $b$, and $c$ at distinct indices such that the value of the expression $a + b - c$ is maximized.

We only need to traverse the array to find the largest two elements $a$ and $b$ and the smallest element $c$. Then we can calculate the value of the expression.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化最大值 a、次大值 b、最小值 c"]
    A --> B{"遍历数组元素 x?"}
    B -->|"是"| C["更新最小值 c = min(c, x)"]
    C --> D["若 x ≥ a 则 b=a, a=x，否则按需更新次大值 b"]
    D --> B
    B -->|"否"| Z(["返回最大表达式值 a + b - c"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3745 Maximize Expression of Three Elements.js](./3745%20Maximize%20Expression%20of%20Three%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-expression-of-three-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximizeExpressionOfThree(nums) {
    const inf = 1 << 30;
    let [a, b, c] = [
        -inf,
        -inf,
        inf
    ];
    for (const x of nums){
        if (x < c) {
            c = x;
        }
        if (x >= a) {
            b = a;
            a = x;
        } else if (x > b) {
            b = x;
        }
    }
    return a + b - c;
}
```

### Go

> 源码：[3745 Maximize Expression of Three Elements.go](./3745%20Maximize%20Expression%20of%20Three%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/maximize-expression-of-three-elements/description/

func maximizeExpressionOfThree(nums []int) int {
    const inf = 1 << 30
    a, b, c := -inf, -inf, inf
    for _, x := range nums {
        if x < c {
            c = x
        }
        if x >= a {
            b = a
            a = x
        } else if x > b {
            b = x
        }
    }
    return a + b - c
}
```

### Rust

> 源码：[3745 Maximize Expression of Three Elements.rs](./3745%20Maximize%20Expression%20of%20Three%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-expression-of-three-elements/description/

impl Solution {
    pub fn maximize_expression_of_three(nums: Vec<i32>) -> i32 {
        let (first, rest) = nums.split_first_chunk::<3>().unwrap();
        let [mut x, mut y, mut z] = *first;

        (x, y, z) = if y < x {
            if z < x {
                if z < y { (z, y, x) } else { (y, z, x) }
            } else {
                (y, x, z)
            }
        } else {
            if z < y {
                if z < x { (z, x, y) } else { (x, z, y) }
            } else {
                (x, y, z)
            }
        };

        for &num in rest {
            if num < x {
                x = num;
            } else if num > y {
                (y, z) = if num > z { (z, num) } else { (num, z) };
            }
        }

        y + z - x
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3745](https://leetcode.cn/problems/maximize-expression-of-three-elements/description/) · [LeetCode #3745](https://leetcode.com/problems/maximize-expression-of-three-elements/description/)。
