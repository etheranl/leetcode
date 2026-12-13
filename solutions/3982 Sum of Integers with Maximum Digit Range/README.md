# [3982. 最大数字范围的整数之和 (Sum of Integers with Maximum Digit Range)](https://leetcode.cn/problems/sum-of-integers-with-maximum-digit-range/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-integers-with-maximum-digit-range/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-integers-with-maximum-digit-range/description/) | 源码：[JavaScript](./3982%20Sum%20of%20Integers%20with%20Maximum%20Digit%20Range.js) · [Go](./3982%20Sum%20of%20Integers%20with%20Maximum%20Digit%20Range.go) · [Rust](./3982%20Sum%20of%20Integers%20with%20Maximum%20Digit%20Range.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>一个整数的&nbsp;<strong>数字范围&nbsp;</strong>定义为其<strong>&nbsp;最大</strong>&nbsp;数字与<strong>&nbsp;最小&nbsp;</strong>数字之间的差。</p>

<p>例如，5724 的数字范围为 <code>7 - 2 = 5</code>。</p>

<p>返回 <code>nums</code> 中所有&nbsp;<strong>数字范围&nbsp;</strong>等于数组中&nbsp;<strong>最大数字范围&nbsp;</strong>的整数之和。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5724,111,350]</span></p>

<p><strong>输出：</strong> <span class="example-io">6074</span></p>

<p><strong>解释：</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<tbody>
		<tr>
			<th style="text-align:center;"><code>i</code></th>
			<th style="text-align:center;"><code>nums[i]</code></th>
			<th style="text-align:center;">最大数字</th>
			<th style="text-align:center;">最小数字</th>
			<th style="text-align:center;">数字范围</th>
		</tr>
		<tr>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">5724</td>
			<td style="text-align:center;">7</td>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">5</td>
		</tr>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">111</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">0</td>
		</tr>
		<tr>
			<td style="text-align:center;">2</td>
			<td style="text-align:center;">350</td>
			<td style="text-align:center;">5</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">5</td>
		</tr>
	</tbody>
</table>

<p>最大数字范围为 5。数字范围为 5 的整数是 5724 和 350，因此答案为 <code>5724 + 350 = 6074</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [90,900]</span></p>

<p><strong>输出：</strong> <span class="example-io">990</span></p>

<p><strong>解释：</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<tbody>
		<tr>
			<th style="text-align:center;"><code>i</code></th>
			<th style="text-align:center;"><code>nums[i]</code></th>
			<th style="text-align:center;">最大数字</th>
			<th style="text-align:center;">最小数字</th>
			<th style="text-align:center;">数字范围</th>
		</tr>
		<tr>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">90</td>
			<td style="text-align:center;">9</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">9</td>
		</tr>
		<tr>
			<td style="text-align:center;">1</td>
			<td style="text-align:center;">900</td>
			<td style="text-align:center;">9</td>
			<td style="text-align:center;">0</td>
			<td style="text-align:center;">9</td>
		</tr>
	</tbody>
</table>

<p>最大数字范围为 9。两个整数的数字范围都是 9&nbsp;，因此答案为 <code>90 + 900 = 990</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>10 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 数字范围是各位最大数字减最小数字。 $n\le 100$，对每个数剥位求 $b-a$，维护当前最大范围 $mx$：更大则重置答案为该数，相等则累加。
>
> 一次遍历即可。

我们遍历数组 $\textit{nums}$，对于每个整数 $x$，逐位取出数字，求出最大数字 $b$ 和最小数字 $a$，计算数字范围 $r = b - a$。若 $r$ 大于当前最大数字范围 $mx$，则更新 $mx = r$ 并将答案重置为 $x$；若 $r$ 等于 $mx$，则将 $x$ 累加到答案中。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度， $M$ 是数组元素的最大值。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Digit range is the largest digit minus the smallest. $n\le 100$, so peel each value, compute $b-a$, and keep the best range $mx$: a strictly larger range resets the answer, a tie adds the number.
>
> One pass suffices.

We traverse the array $\textit{nums}$. For each integer $x$, we extract its digits to find the largest digit $b$ and the smallest digit $a$, then compute the digit range $r = b - a$. If $r$ is greater than the current maximum digit range $mx$, we update $mx = r$ and reset the answer to $x$; if $r$ equals $mx$, we add $x$ to the answer.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$ and $M$ is the maximum value in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化最大范围 mx=0 与结果和 ans=0"]
    A --> B["遍历数组中每个数 x 并剥位求最大数字 b 与最小数字 a"]
    B --> C["计算当前数字范围 r = b - a"]
    C --> D{"比较 r 与当前 mx?"}
    D -->|"r 大于 mx"| E["更新 mx = r 并重置 ans = x"]
    D -->|"r 等于 mx"| F["将 x 累加进 ans"]
    D -->|"r 小于 mx"| B
    E --> B
    F --> B
    B -->|"遍历结束"| Z(["返回总和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3982 Sum of Integers with Maximum Digit Range.js](./3982%20Sum%20of%20Integers%20with%20Maximum%20Digit%20Range.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-integers-with-maximum-digit-range/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxDigitRange(nums) {
    let [ans, mx] = [
        0,
        0
    ];
    for (const x of nums){
        let [a, b] = [
            10,
            0
        ];
        for(let y = x; y; y = y / 10 | 0){
            const v = y % 10;
            a = Math.min(a, v);
            b = Math.max(b, v);
        }
        const r = b - a;
        if (mx < r) {
            mx = r;
            ans = x;
        } else if (mx == r) {
            ans += x;
        }
    }
    return ans;
}
```

### Go

> 源码：[3982 Sum of Integers with Maximum Digit Range.go](./3982%20Sum%20of%20Integers%20with%20Maximum%20Digit%20Range.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-integers-with-maximum-digit-range/description/

func maxDigitRange(nums []int) (ans int) {
	mx := 0
	for _, x := range nums {
		a, b := 10, 0
		for y := x; y > 0; y /= 10 {
			v := y % 10
			a = min(a, v)
			b = max(b, v)
		}
		r := b - a
		if mx < r {
			mx = r
			ans = x
		} else if mx == r {
			ans += x
		}
	}
	return
}
```

### Rust

> 源码：[3982 Sum of Integers with Maximum Digit Range.rs](./3982%20Sum%20of%20Integers%20with%20Maximum%20Digit%20Range.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-integers-with-maximum-digit-range/description/

use std::cmp::Ordering;

impl Solution {
    fn digit_range(x: i32) -> u32 {
        let mut x = x.cast_unsigned();
        let mut min = x % 10;
        let mut max = min;

        loop {
            x /= 10;

            if x == 0 {
                return max - min;
            }

            let digit = x % 10;

            if digit < min {
                min = digit;
            } else if digit > max {
                max = digit;
            }
        }
    }

    pub fn max_digit_range(nums: Vec<i32>) -> i32 {
        let mut result = 0;
        let mut max_digit_range = 0;

        for num in nums {
            let digit_range = Self::digit_range(num);

            match digit_range.cmp(&max_digit_range) {
                Ordering::Less => {}
                Ordering::Equal => result += num,
                Ordering::Greater => {
                    max_digit_range = digit_range;
                    result = num;
                }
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
- 题目来源：[力扣中文 #3982](https://leetcode.cn/problems/sum-of-integers-with-maximum-digit-range/description/) · [LeetCode #3982](https://leetcode.com/problems/sum-of-integers-with-maximum-digit-range/description/)。
