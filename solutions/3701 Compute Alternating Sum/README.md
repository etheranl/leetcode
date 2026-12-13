# [3701. 计算交替和 (Compute Alternating Sum)](https://leetcode.cn/problems/compute-alternating-sum/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/compute-alternating-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/compute-alternating-sum/description/) | 源码：[JavaScript](./3701%20Compute%20Alternating%20Sum.js) · [Go](./3701%20Compute%20Alternating%20Sum.go) · [Rust](./3701%20Compute%20Alternating%20Sum.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p><strong>交替和&nbsp;</strong>定义为：将 <code>nums</code> 中偶数下标位置的元素&nbsp;<strong>相加&nbsp;</strong>，<strong>减去</strong> 奇数下标位置的元素。即：<code>nums[0] - nums[1] + nums[2] - nums[3]...</code></p>

<p>返回表示 <code>nums</code> 的交替和的整数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,3,5,7]</span></p>

<p><strong>输出：</strong> <span class="example-io">-4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>偶数下标位置的元素是 <code>nums[0] = 1</code> 和 <code>nums[2] = 5</code>，因为 0 和 2 是偶数。</li>
	<li>奇数下标位置的元素是 <code>nums[1] = 3</code> 和 <code>nums[3] = 7</code>，因为 1 和 3 是奇数。</li>
	<li>交替和为 <code>nums[0] - nums[1] + nums[2] - nums[3] = 1 - 3 + 5 - 7 = -4</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [100]</span></p>

<p><strong>输出：</strong> <span class="example-io">100</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>唯一的偶数下标位置的元素是 <code>nums[0] = 100</code>，因为 0 是偶数。</li>
	<li>没有奇数下标位置的元素。</li>
	<li>交替和为 <code>nums[0] = 100</code>。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 数组长度不超过 $100$，直接按定义累加即可。交替和正是偶数下标之和减去奇数下标之和，用切片一次取完两段即可，不必再按奇偶分支书写循环。

我们可以直接遍历数组 $\textit{nums}$，对于每个下标 $i$，如果 $i$ 是偶数，则将 $\textit{nums}[i]$ 加到答案中，否则将 $\textit{nums}[i]$ 减去。

最后返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The array has length at most $100$, so evaluating the definition in one pass is enough. The alternating sum is the sum of even-indexed entries minus the sum of odd-indexed ones, which the two slices compute directly.

We can directly traverse the array $\textit{nums}$. For each index $i$, if $i$ is even, we add $\textit{nums}[i]$ to the answer; otherwise, we subtract $\textit{nums}[i]$ from the answer.

Finally, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化交替和 ans = 0"]
    A --> B["遍历下标 i = 0 到 n - 1"]
    B --> C{"i 为偶数?"}
    C -->|"是"| D["ans = ans + nums[i]"]
    C -->|"否"| E["ans = ans - nums[i]"]
    D --> F{"遍历完成?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3701 Compute Alternating Sum.js](./3701%20Compute%20Alternating%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/compute-alternating-sum/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function alternatingSum(nums) {
    let ans = 0;
    for(let i = 0; i < nums.length; ++i){
        ans += i % 2 === 0 ? nums[i] : -nums[i];
    }
    return ans;
}
```

### Go

> 源码：[3701 Compute Alternating Sum.go](./3701%20Compute%20Alternating%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/compute-alternating-sum/description/

func alternatingSum(nums []int) (ans int) {
	for i, x := range nums {
		if i%2 == 0 {
			ans += x
		} else {
			ans -= x
		}
	}
	return
}
```

### Rust

> 源码：[3701 Compute Alternating Sum.rs](./3701%20Compute%20Alternating%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/compute-alternating-sum/description/

impl Solution {
    pub fn alternating_sum(nums: Vec<i32>) -> i32 {
        let mut result = 0;
        let (chunks, rest) = nums.as_chunks::<2>();

        for &[add, minus] in chunks {
            result += add;
            result -= minus;
        }

        if let &[last] = rest {
            result += last;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3701](https://leetcode.cn/problems/compute-alternating-sum/description/) · [LeetCode #3701](https://leetcode.com/problems/compute-alternating-sum/description/)。
