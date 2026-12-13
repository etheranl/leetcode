# [3755. 最大平衡异或子数组的长度 (Find Maximum Balanced XOR Subarray Length)](https://leetcode.cn/problems/find-maximum-balanced-xor-subarray-length/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/find-maximum-balanced-xor-subarray-length/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-maximum-balanced-xor-subarray-length/description/) | 源码：[JavaScript](./3755%20Find%20Maximum%20Balanced%20XOR%20Subarray%20Length.js) · [Go](./3755%20Find%20Maximum%20Balanced%20XOR%20Subarray%20Length.go) · [Rust](./3755%20Find%20Maximum%20Balanced%20XOR%20Subarray%20Length.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>，返回同时满足以下两个条件的&nbsp;<strong>最长子数组</strong>的<strong>长度&nbsp;</strong>：</p>

<ol>
	<li>子数组的按位异或（XOR）为 0。</li>
	<li>子数组包含的&nbsp;<strong>偶数&nbsp;</strong>和&nbsp;<strong>奇数&nbsp;</strong>数量相等。</li>
</ol>

<p>如果不存在这样的子数组，则返回 0。</p>

<p><strong>子数组&nbsp;</strong>是数组中的一个连续、<strong>非空</strong> 元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,3,2,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>子数组 <code>[1, 3, 2, 0]</code> 的按位异或为 <code>1 XOR 3 XOR 2 XOR 0 = 0</code>，且包含 2 个偶数和 2 个奇数。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,2,8,5,4,14,9,15]</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<p>整个数组的按位异或为 <code>0</code>，且包含 4 个偶数和 4 个奇数。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [0]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>没有非空子数组同时满足两个条件。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 哈希表

> **思考**
>
> 子数组异或为 $0$ 且奇偶个数相等，两个条件都是前缀可减的。记下 $(\textit{xor},\textit{even}-\textit{odd})$ 首次出现的位置，再次遇到同一状态时，中间一段同时满足两条件。

我们使用哈希表记录每个状态 $(a, b)$ 首次出现的位置，其中 $a$ 表示前缀异或和，而 $b$ 表示前缀偶数个数减去前缀奇数个数。当我们在遍历数组时遇到相同的状态 $(a, b)$，说明从上次出现该状态的位置到当前位置的子数组满足按位异或为 0 且偶数个数与奇数个数相等，我们可以更新答案，取最大长度。否则，我们将该状态和当前位置存入哈希表。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Hash Table

> **Thinking**
>
> A zero XOR together with equally many evens and odds are both prefix-subtractable. Recording the first index of each pair $(\textit{xor},\textit{even}-\textit{odd})$, a repeated state marks a segment that satisfies both conditions.

We use a hash table to record the first occurrence position of each state $(a, b)$, where $a$ represents the prefix XOR sum, and $b$ represents the prefix even count minus the prefix odd count. When we encounter the same state $(a, b)$ while traversing the array, it means that the subarray from the last occurrence of this state to the current position satisfies both bitwise XOR equals 0 and equal counts of even and odd numbers. We can then update the answer by taking the maximum length. Otherwise, we store this state and the current position in the hash table.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["哈希表 d 记录 (异或, 偶减奇) 首次出现下标"]
    A --> B{"遍历元素 nums[i]?"}
    B -->|"是"| C["更新前缀异或 a ^= nums[i] 与奇偶差 b += ±1"]
    C --> D{"状态键 (a, b) 已在哈希表 d 中?"}
    D -->|"是"| E["更新最大长度 ans = max(ans, i - d[key])"]
    E --> B
    D -->|"否"| F["记录首次出现位置 d[key] = i"]
    F --> B
    B -->|"否"| Z(["返回最长子数组长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3755 Find Maximum Balanced XOR Subarray Length.js](./3755%20Find%20Maximum%20Balanced%20XOR%20Subarray%20Length.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-maximum-balanced-xor-subarray-length/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxBalancedSubarray = function (nums) {
    const d = new Map();
    let ans = 0;
    let a = 0;
    let b = nums.length;
    d.set(BigInt(b), -1);
    for (let i = 0; i < nums.length; ++i) {
        a ^= nums[i];
        b += nums[i] % 2 === 0 ? 1 : -1;
        const key = (BigInt(a) << 32n) | BigInt(b);
        if (d.has(key)) {
            ans = Math.max(ans, i - d.get(key));
        } else {
            d.set(key, i);
        }
    }
    return ans;
};
```

### Go

> 源码：[3755 Find Maximum Balanced XOR Subarray Length.go](./3755%20Find%20Maximum%20Balanced%20XOR%20Subarray%20Length.go)

```go
// @desc see:https://leetcode.com/problems/find-maximum-balanced-xor-subarray-length/description/

func maxBalancedSubarray(nums []int) (ans int) {
	d := map[int64]int{}
	a := 0
	b := len(nums)
	d[int64(b)] = -1
	for i, x := range nums {
		a ^= x
		if x%2 == 0 {
			b++
		} else {
			b--
		}
		key := int64(a)<<32 | int64(b)
		if j, ok := d[key]; ok {
			ans = max(ans, i-j)
		} else {
			d[key] = i
		}
	}
	return
}
```

### Rust

> 源码：[3755 Find Maximum Balanced XOR Subarray Length.rs](./3755%20Find%20Maximum%20Balanced%20XOR%20Subarray%20Length.rs)

```rust
// @desc see:https://leetcode.com/problems/find-maximum-balanced-xor-subarray-length/description/

use std::collections::HashMap;

impl Solution {
    pub fn max_balanced_subarray(nums: Vec<i32>) -> i32 {
        let mut d = HashMap::new();
        let mut ans = 0;
        let mut a = 0;
        let mut b = nums.len() as i32;

        d.insert(b as i64, -1);

        for (i, &num) in nums.iter().enumerate() {
            a ^= num;
            b += if num % 2 == 0 { 1 } else { -1 };

            let key = ((a as i64) << 32) | b as i64;
            if let Some(&idx) = d.get(&key) {
                ans = ans.max(i as i32 - idx);
            } else {
                d.insert(key, i as i32);
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3755](https://leetcode.cn/problems/find-maximum-balanced-xor-subarray-length/description/) · [LeetCode #3755](https://leetcode.com/problems/find-maximum-balanced-xor-subarray-length/description/)。
