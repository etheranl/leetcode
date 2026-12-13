# [3300. 替换为数位和以后的最小元素 (Minimum Element After Replacement With Digit Sum)](https://leetcode.cn/problems/minimum-element-after-replacement-with-digit-sum/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-element-after-replacement-with-digit-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-element-after-replacement-with-digit-sum/description/) | 源码：[JavaScript](./3300%20Minimum%20Element%20After%20Replacement%20With%20Digit%20Sum.js) · [Go](./3300%20Minimum%20Element%20After%20Replacement%20With%20Digit%20Sum.go) · [Rust](./3300%20Minimum%20Element%20After%20Replacement%20With%20Digit%20Sum.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>请你将 <code>nums</code>&nbsp;中每一个元素都替换为它的各个数位之 <strong>和</strong>&nbsp;。</p>

<p>请你返回替换所有元素以后 <code>nums</code>&nbsp;中的 <strong>最小</strong>&nbsp;元素。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [10,12,13,14]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code>&nbsp;替换后变为&nbsp;<code>[1, 3, 4, 5]</code>&nbsp;，最小元素为 1 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3,4]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><b>解释：</b></p>

<p><code>nums</code>&nbsp;替换后变为&nbsp;<code>[1, 2, 3, 4]</code>&nbsp;，最小元素为 1 。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [999,19,199]</span></p>

<p><span class="example-io"><b>输出：</b>10</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code>&nbsp;替换后变为&nbsp;<code>[27, 10, 19]</code>&nbsp;，最小元素为 10 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 题目要求对每个元素取数位和后再求最小值。 $n \le 100$ 且 $M \le 10^4$，逐个数拆位的代价仅为 $O(\log M)$，整体可行。
>
> 数位和只依赖该数本身，元素之间没有耦合，因此不必排序或建表。遍历时维护当前最小值即可。
>
> 为此对每个 $x$ 累加各位数字，再对所有结果取 $\min$。

我们可以遍历数组 $\textit{nums}$，对于每个数 $x$，我们计算其各个数位之和 $y$，取所有 $y$ 中的最小值即为答案。

时间复杂度 $O(n \log M)$，空间复杂度 $O(1)$。其中 $n$ 和 $M$ 分别是数组 $\textit{nums}$ 的长度和数组中的最大值。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> We replace each element by the sum of its digits and then take the minimum. With $n \le 100$ and $M \le 10^4$, splitting digits costs only $O(\log M)$ per value, which is acceptable.
>
> Digit sums are independent, so there is no need to sort or tabulate. A single scan that keeps the running minimum suffices.
>
> For each $x$ we accumulate its decimal digits and return the minimum among those sums.

We can traverse the array $\textit{nums}$. For each number $x$, we calculate the sum of its digits $y$. The minimum value among all $y$ is the answer.

The time complexity is $O(n \log M)$, and the space complexity is $O(1)$, where $n$ and $M$ are the length of the array $\textit{nums}$ and the maximum value in the array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化最小值 ans = +∞"]
    A --> B["遍历数组中每个元素 x"]
    B --> C["循环取 x % 10 累加各位得到数位和 y"]
    C --> D["更新 ans = min(ans, y)"]
    D --> E{"还有剩余元素?"}
    E -->|"是"| B
    E -->|"否"| Z(["返回最小数位和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3300 Minimum Element After Replacement With Digit Sum.js](./3300%20Minimum%20Element%20After%20Replacement%20With%20Digit%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-element-after-replacement-with-digit-sum/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minElement(nums) {
    let ans = 100;
    for (let x of nums){
        let y = 0;
        for(; x; x = Math.floor(x / 10)){
            y += x % 10;
        }
        ans = Math.min(ans, y);
    }
    return ans;
}
```

### Go

> 源码：[3300 Minimum Element After Replacement With Digit Sum.go](./3300%20Minimum%20Element%20After%20Replacement%20With%20Digit%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/minimum-element-after-replacement-with-digit-sum/description/

func minElement(nums []int) int {
	ans := 100
	for _, x := range nums {
		y := 0
		for ; x > 0; x /= 10 {
			y += x % 10
		}
		ans = min(ans, y)
	}
	return ans
}
```

### Rust

> 源码：[3300 Minimum Element After Replacement With Digit Sum.rs](./3300%20Minimum%20Element%20After%20Replacement%20With%20Digit%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-element-after-replacement-with-digit-sum/description/

impl Solution {
    pub fn min_element(nums: Vec<i32>) -> i32 {
        nums.iter()
            .fold(u32::MAX, |min, &num| {
                let mut sum = 0;
                let mut num = num.cast_unsigned();

                while num != 0 {
                    sum += num % 10;
                    num /= 10;
                }

                min.min(sum)
            })
            .cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3300](https://leetcode.cn/problems/minimum-element-after-replacement-with-digit-sum/description/) · [LeetCode #3300](https://leetcode.com/problems/minimum-element-after-replacement-with-digit-sum/description/)。
