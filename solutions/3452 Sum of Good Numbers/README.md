# [3452. 好数字之和 (Sum of Good Numbers)](https://leetcode.cn/problems/sum-of-good-numbers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-good-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-good-numbers/description/) | 源码：[JavaScript](./3452%20Sum%20of%20Good%20Numbers.js) · [Go](./3452%20Sum%20of%20Good%20Numbers.go) · [Rust](./3452%20Sum%20of%20Good%20Numbers.rs)

## 题目描述

<p>给定一个整数数组 <code>nums</code> 和一个整数 <code>k</code>，如果元素 <code>nums[i]</code> <strong>严格</strong> 大于下标&nbsp;<code>i - k</code> 和 <code>i + k</code> 处的元素（如果这些元素存在），则该元素 <code>nums[i]</code> 被认为是 <strong>好</strong> 的。如果这两个下标都不存在，那么 <code>nums[i]</code> 仍然被认为是 <strong>好</strong> 的。</p>

<p>返回数组中所有 <strong>好</strong> 元素的 <strong>和</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,3,2,1,5,4], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<p>好的数字包括&nbsp;<code>nums[1] = 3</code>，<code>nums[4] = 5</code> 和 <code>nums[5] = 4</code>，因为它们严格大于下标&nbsp;<code>i - k</code> 和 <code>i + k</code> 处的数字。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,1], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>唯一的好数字是 <code>nums[0] = 2</code>，因为它严格大于 <code>nums[1]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
	<li><code>1 &lt;= k &lt;= floor(nums.length / 2)</code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 好数须严格大于两侧距离为 $k$ 的邻居（若存在）。 $n\le 100$，逐个检查即可。
>
> 越界的一侧视为没有约束，不能把它当成 $0$ 去比较。
>
> 对每个 $i$，若左侧存在且 $x\le \textit{nums}[i-k]$，或右侧存在且 $x\le \textit{nums}[i+k]$，则跳过；否则累加 $x$。

我们可以遍历数组 $\textit{nums}$，对于每个元素 $\textit{nums}[i]$，检查是否满足条件：

- 如果 $i \ge k$ 且 $\textit{nums}[i] \le \textit{nums}[i - k]$，则 $\textit{nums}[i]$ 不是好数字；
- 如果 $i + k < \textit{len}(\textit{nums})$ 且 $\textit{nums}[i] \le \textit{nums}[i + k]$，则 $\textit{nums}[i]$ 不是好数字。
- 否则， $\textit{nums}[i]$ 是好数字，我们将其累加到答案中。

遍历结束后，返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Traversal

> **Thinking**
>
> A good number is strictly larger than the neighbors $k$ away, when they exist. $n\le 100$, so we test each index.
>
> A missing side imposes no constraint and must not be treated as $0$.
>
> Skip $i$ when a left neighbor exists and $x\le \textit{nums}[i-k]$, or a right neighbor exists and $x\le \textit{nums}[i+k]$; otherwise add $x$.

We can traverse the array $\textit{nums}$ and check each element $\textit{nums}[i]$ to see if it meets the conditions:

- If $i \ge k$ and $\textit{nums}[i] \le \textit{nums}[i - k]$, then $\textit{nums}[i]$ is not a good number.
- If $i + k < \textit{len}(\textit{nums})$ and $\textit{nums}[i] \le \textit{nums}[i + k]$, then $\textit{nums}[i]$ is not a good number.
- Otherwise, $\textit{nums}[i]$ is a good number, and we add it to the answer.

After traversing, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与距离 k"]) --> A["初始化好数字之和 ans=0，遍历下标 i"]
    A --> B{"左侧 i-k 存在且 nums[i] ≤ nums[i-k]?"}
    B -->|"是"| A
    B -->|"否"| C{"右侧 i+k 存在且 nums[i] ≤ nums[i+k]?"}
    C -->|"是"| A
    C -->|"否"| D["累加 nums[i] 到 ans"]
    D --> A
    A -->|"遍历完成"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3452 Sum of Good Numbers.js](./3452%20Sum%20of%20Good%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-good-numbers/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function sumOfGoodNumbers(nums, k) {
    const n = nums.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        if (i >= k && nums[i] <= nums[i - k]) {
            continue;
        }
        if (i + k < n && nums[i] <= nums[i + k]) {
            continue;
        }
        ans += nums[i];
    }
    return ans;
}
```

### Go

> 源码：[3452 Sum of Good Numbers.go](./3452%20Sum%20of%20Good%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-good-numbers/description/

func sumOfGoodNumbers(nums []int, k int) (ans int) {
	for i, x := range nums {
		if i >= k && x <= nums[i-k] {
			continue
		}
		if i+k < len(nums) && x <= nums[i+k] {
			continue
		}
		ans += x
	}
	return
}
```

### Rust

> 源码：[3452 Sum of Good Numbers.rs](./3452%20Sum%20of%20Good%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-good-numbers/description/

impl Solution {
    pub fn sum_of_good_numbers(nums: Vec<i32>, k: i32) -> i32 {
        let k = k.cast_unsigned() as usize;

        nums.iter()
            .enumerate()
            .filter_map(|(i, &num)| {
                [i.wrapping_sub(k), i + k]
                    .iter()
                    .all(|&j| nums.get(j).is_none_or(|&other| num > other))
                    .then_some(num)
            })
            .sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3452](https://leetcode.cn/problems/sum-of-good-numbers/description/) · [LeetCode #3452](https://leetcode.com/problems/sum-of-good-numbers/description/)。
