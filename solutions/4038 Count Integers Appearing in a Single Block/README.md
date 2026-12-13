# [4038. 计算单个区间中出现的整数数量 (Count Integers Appearing in a Single Block)](https://leetcode.cn/problems/count-integers-appearing-in-a-single-block/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/count-integers-appearing-in-a-single-block/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-integers-appearing-in-a-single-block/description/) | 源码：[JavaScript](./4038%20Count%20Integers%20Appearing%20in%20a%20Single%20Block.js) · [Go](./4038%20Count%20Integers%20Appearing%20in%20a%20Single%20Block.go) · [Rust](./4038%20Count%20Integers%20Appearing%20in%20a%20Single%20Block.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果整数 <code>x</code> 在 <code>nums</code> 中的所有出现位置都位于同一个<strong>&nbsp;连续&nbsp;</strong>区间内，则称 <code>x</code> 为<strong>&nbsp;特殊整数</strong>。</p>

<p>返回 <code>nums</code> 中<strong>&nbsp;不同</strong>&nbsp;特殊整数的数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>1 出现在下标 0 和 3，形成了两个分离的区间，因此它不是特殊整数。</li>
	<li>2 在下标 <code>[1, 2]</code> 处形成一个连续区间，因此它是特殊整数。</li>
</ul>

<p>因此，共有一个特殊整数。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,3,1,2,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>3 在下标 <code>[0, 1]</code> 处形成一个连续区间，因此它是特殊整数。</li>
	<li>1 出现在下标 2 和 5，形成了两个分离的区间，因此它不是特殊整数。</li>
	<li>2 在下标 <code>[3, 4]</code> 处形成一个连续区间，因此它是特殊整数。</li>
</ul>

<p>因此，共有两个特殊整数。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：统计每个整数所在的块数

> **思考**
>
> 特殊整数是恰好只形成一段连续相等块的值。若先按值收集全部下标再判断是否连成一段，需要额外的下标列表。
>
> 遍历数组，在块的起点给该值的计数加一，最后统计计数恰好为 $1$ 的值的个数。
>
> 值域只有 $100$，用计数器即可。

把数组中每一段极大的连续相等元素称为一个 **块**。整数 $x$ 是特殊整数，当且仅当 $x$ 恰好只构成一个块。

因此，我们遍历数组，当 $i = 0$ 或 $\textit{nums}[i] \neq \textit{nums}[i - 1]$ 时，说明位置 $i$ 是一个新块的起点，我们将 $\textit{cnt}[\textit{nums}[i]]$ 加一。遍历结束后，统计 $\textit{cnt}$ 中值恰好为 $1$ 的整数个数即为答案。

时间复杂度 $O(n + M)$，空间复杂度 $O(M)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M = 100$ 是数组中元素的最大值。

## Solution Explanation (English)

### Solution 1: Count the Blocks of Each Integer

> **Thinking**
>
> A special integer is one that forms exactly one contiguous equal block. Collecting every index of each value just to test contiguity would store extra lists.
>
> A scan increments a counter at the start of each block; afterwards we count how many values have counter $1$.
>
> The universe has size $100$, so a frequency table suffices.

Call each maximal run of consecutive equal elements a **block**. An integer $x$ is special if and only if it forms exactly one block.

So we traverse the array, and whenever $i = 0$ or $\textit{nums}[i] \neq \textit{nums}[i - 1]$, position $i$ starts a new block, and we increment $\textit{cnt}[\textit{nums}[i]]$. After the traversal, the answer is the number of integers whose count in $\textit{cnt}$ is exactly $1$.

The time complexity is $O(n + M)$, and the space complexity is $O(M)$, where $n$ is the length of the array $\textit{nums}$, and $M = 100$ is the maximum value in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化值域计数数组 cnt"]
    A --> B["从左到右遍历下标 i"]
    B --> C{"i=0 或 nums[i] ≠ nums[i-1]?"}
    C -->|"是"| D["发现新连续块起点, 令 cnt[nums[i]] 加 1"]
    C -->|"否"| E["仍在同一块内跳过"]
    D --> F{"遍历结束?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["统计 cnt 中恰好为 1 的值数量返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4038 Count Integers Appearing in a Single Block.js](./4038%20Count%20Integers%20Appearing%20in%20a%20Single%20Block.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-integers-appearing-in-a-single-block/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countSpecialIntegers(nums) {
    const cnt = Array(101).fill(0);
    for(let i = 0; i < nums.length; ++i){
        if (i === 0 || nums[i] !== nums[i - 1]) {
            ++cnt[nums[i]];
        }
    }
    return cnt.filter((c)=>c === 1).length;
}
```

### Go

> 源码：[4038 Count Integers Appearing in a Single Block.go](./4038%20Count%20Integers%20Appearing%20in%20a%20Single%20Block.go)

```go
// @desc see:https://leetcode.com/problems/count-integers-appearing-in-a-single-block/description/

func countSpecialIntegers(nums []int) int {
	cnt := [101]int{}
	for i, x := range nums {
		if i == 0 || x != nums[i-1] {
			cnt[x]++
		}
	}
	ans := 0
	for _, c := range cnt {
		if c == 1 {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[4038 Count Integers Appearing in a Single Block.rs](./4038%20Count%20Integers%20Appearing%20in%20a%20Single%20Block.rs)

```rust
// @desc see:https://leetcode.com/problems/count-integers-appearing-in-a-single-block/description/

impl Solution {
    pub fn count_special_integers(nums: Vec<i32>) -> i32 {
        let mut states = [0_u8; 100];

        for (i, num) in (1..).zip(nums) {
            let state = &mut states[num.cast_unsigned() as usize - 1];

            *state = if *state == 0 || *state + 1 == i { i } else { u8::MAX };
        }

        states.iter().filter(|&&state| state != 0 && state != u8::MAX).count() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4038](https://leetcode.cn/problems/count-integers-appearing-in-a-single-block/description/) · [LeetCode #4038](https://leetcode.com/problems/count-integers-appearing-in-a-single-block/description/)。
