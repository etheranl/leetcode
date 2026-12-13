# [3866. 找到第一个唯一偶数 (First Unique Even Element)](https://leetcode.cn/problems/first-unique-even-element/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/first-unique-even-element/description/) · [LeetCode 英文题面](https://leetcode.com/problems/first-unique-even-element/description/) | 源码：[JavaScript](./3866%20First%20Unique%20Even%20Element.js) · [Go](./3866%20First%20Unique%20Even%20Element.go) · [Rust](./3866%20First%20Unique%20Even%20Element.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>请你返回一个整数，表示 <code>nums</code> 中出现 <strong>恰好</strong> 一次的第一个 <strong>偶数</strong>（以数组下标最早为准）。如果不存在这样的整数，返回 -1。</p>

<p>如果一个整数 <code>x</code> 能被 2 整除，那么它就被认为是 <strong>偶数</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,4,2,5,4,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>2 和 6 都是偶数，并且它们都恰好出现一次。因为 2 在数组中出现得更早，所以答案是 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>没有恰好出现一次的偶数，所以返回 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 求第一次出现且全局只出现一次的偶数。长度 $\le 100$，两次遍历。
>
> 先计数再按原序扫描，保证「下标最早」。
>
> 条件为偶且频次为 $1$。
>
> 没有则 $-1$。

我们可以用一个哈希表或数组 $\textit{cnt}$ 来统计每个整数在数组中出现的次数。然后我们再遍历一次数组，找到第一个满足条件的偶数并返回它。如果没有满足条件的偶数，我们返回 -1。

时间复杂度 $O(n)$，空间复杂度 $O(M)$。其中 $n$ 是数组的长度，而 $M$ 是数组中整数的范围（在本题中为 100）。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Find the first even value that occurs exactly once. Length $\le 100$, two passes.
>
> Count first, then scan in original order so the earliest index wins.
>
> The predicate is even and frequency $1$.
>
> If none exists, return $-1$.

We can use a hash table or array $\textit{cnt}$ to count the number of occurrences of each integer in the array. Then we traverse the array again to find and return the first even number that satisfies the condition. If no such even number exists, we return -1.

The time complexity is $O(n)$, and the space complexity is $O(M)$, where $n$ is the length of the array, and $M$ is the range of integers in the array (100 in this problem).

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["第一遍遍历统计每个整数出现次数 cnt[x]"]
    A --> B["按原顺序第二遍遍历元素 x"]
    B --> C{"x 为偶数且 cnt[x] 等于 1?"}
    C -->|"是"| D(["立即返回当前偶数 x"])
    C -->|"否"| B
    B -->|"未找到合格偶数"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3866 First Unique Even Element.js](./3866%20First%20Unique%20Even%20Element.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/first-unique-even-element/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function firstUniqueEven(nums) {
    const cnt = new Array(101).fill(0);
    for (const x of nums){
        cnt[x]++;
    }
    for (const x of nums){
        if (x % 2 === 0 && cnt[x] === 1) {
            return x;
        }
    }
    return -1;
}
```

### Go

> 源码：[3866 First Unique Even Element.go](./3866%20First%20Unique%20Even%20Element.go)

```go
// @desc see:https://leetcode.com/problems/first-unique-even-element/description/

func firstUniqueEven(nums []int) int {
	cnt := make([]int, 101)
	for _, x := range nums {
		cnt[x]++
	}
	for _, x := range nums {
		if x%2 == 0 && cnt[x] == 1 {
			return x
		}
	}
	return -1
}
```

### Rust

> 源码：[3866 First Unique Even Element.rs](./3866%20First%20Unique%20Even%20Element.rs)

```rust
// @desc see:https://leetcode.com/problems/first-unique-even-element/description/

impl Solution {
    pub fn first_unique_even(nums: Vec<i32>) -> i32 {
        let mut states = [0_u8; 100];

        for &num in &nums {
            if num & 1 == 0 {
                let state = &mut states[num.cast_unsigned() as usize - 1];

                *state = if *state == 0 { 1 } else { 2 };
            }
        }

        nums.iter()
            .copied()
            .find(|&num| states[num.cast_unsigned() as usize - 1] == 1)
            .unwrap_or(-1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3866](https://leetcode.cn/problems/first-unique-even-element/description/) · [LeetCode #3866](https://leetcode.com/problems/first-unique-even-element/description/)。
