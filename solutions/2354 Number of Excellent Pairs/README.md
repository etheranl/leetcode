# [2354. 优质数对的数目 (Number of Excellent Pairs)](https://leetcode.cn/problems/number-of-excellent-pairs/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-excellent-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-excellent-pairs/description/) | 源码：[JavaScript](./2354%20Number%20of%20Excellent%20Pairs.js) · [Go](./2354%20Number%20of%20Excellent%20Pairs.go) · [Rust](./2354%20Number%20of%20Excellent%20Pairs.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的正整数数组 <code>nums</code> 和一个正整数 <code>k</code> 。</p>

<p>如果满足下述条件，则数对 <code>(num1, num2)</code> 是 <strong>优质数对</strong> ：</p>

<ul>
	<li><code>num1</code> 和 <code>num2</code> <strong>都</strong> 在数组 <code>nums</code> 中存在。</li>
	<li><code>num1 OR num2</code> 和 <code>num1 AND num2</code> 的二进制表示中值为 <strong>1</strong> 的位数之和大于等于 <code>k</code> ，其中 <code>OR</code> 是按位 <strong>或</strong> 操作，而 <code>AND</code> 是按位 <strong>与</strong> 操作。</li>
</ul>

<p>返回 <strong>不同</strong> 优质数对的数目。</p>

<p>如果&nbsp;<code>a != c</code> 或者 <code>b != d</code> ，则认为 <code>(a, b)</code> 和 <code>(c, d)</code> 是不同的两个数对。例如，<code>(1, 2)</code> 和 <code>(2, 1)</code> 不同。</p>

<p><strong>注意：</strong>如果 <code>num1</code> 在数组中至少出现 <strong>一次</strong> ，则满足 <code>num1 == num2</code> 的数对 <code>(num1, num2)</code> 也可以是优质数对。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,1], k = 3
<strong>输出：</strong>5
<strong>解释：</strong>有如下几个优质数对：
- (3, 3)：(3 AND 3) 和 (3 OR 3) 的二进制表示都等于 (11) 。值为 1 的位数和等于 2 + 2 = 4 ，大于等于 k = 3 。
- (2, 3) 和 (3, 2)： (2 AND 3) 的二进制表示等于 (10) ，(2 OR 3) 的二进制表示等于 (11) 。值为 1 的位数和等于 1 + 2 = 3 。
- (1, 3) 和 (3, 1)： (1 AND 3) 的二进制表示等于 (01) ，(1 OR 3) 的二进制表示等于 (11) 。值为 1 的位数和等于 1 + 2 = 3 。
所以优质数对的数目是 5 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,1,1], k = 10
<strong>输出：</strong>0
<strong>解释：</strong>该数组中不存在优质数对。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 60</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 优秀数对满足 $\textit{popcount}(a\land b)+\textit{popcount}(a\lor b)\ge k$。该式恒等于 $\textit{popcount}(a)+\textit{popcount}(b)$。 $n \le 10^5$，且数对与顺序、取值集合有关，须先去重。
>
> 对去重后的值按位数计数。枚举每个 $v$ 的位数 $t$，累加所有 $i$ 使 $t+i\ge k$ 的个数。每个有序对（含相等）都被计一次。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A pair is excellent iff $\textit{popcount}(a\land b)+\textit{popcount}(a\lor b)\ge k$, which equals $\textit{popcount}(a)+\textit{popcount}(b)$. $n \le 10^5$, and pairs depend on the set of values, so we unique them first.
>
> Count uniques by bit count. For each $v$ with $t$ bits, add every frequency $i$ with $t+i\ge k$. Each ordered pair, including equals, is counted once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与阈值 k"]) --> A["用 Set 对 nums 去重"]
    A --> B["计算每个去重元素的二进制 1 的个数并统计频次 map"]
    B --> C["双重枚举位数 b1, b2"]
    C --> D{"b1 + b2 ≥ k?"}
    D -->|"是"| E["ans 累加 map[b1] * map[b2]"]
    D -->|"否"| C
    E --> C
    C -->|"枚举结束"| Z(["返回优质数对数目 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2354 Number of Excellent Pairs.js](./2354%20Number%20of%20Excellent%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-excellent-pairs/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countExcellentPairs = function(nums, k) {
  const map = new Map();
  const set = new Set(nums);

  for (const num of set) {
    const bits = num.toString(2).split('0').join('').length;
    map.set(bits, (map.get(bits) || 0) + 1);
  }

  let result = 0;
  for (const [i, countI] of map) {
    for (const [j, countJ] of map) {
      if (i + j >= k) {
        result += countI * countJ;
      }
    }
  }

  return result;
};
```

### Go

> 源码：[2354 Number of Excellent Pairs.go](./2354%20Number%20of%20Excellent%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/number-of-excellent-pairs/description/

func countExcellentPairs(nums []int, k int) int64 {
	s := map[int]bool{}
	for _, v := range nums {
		s[v] = true
	}
	cnt := make([]int, 32)
	for v := range s {
		t := bits.OnesCount(uint(v))
		cnt[t]++
	}
	ans := 0
	for v := range s {
		t := bits.OnesCount(uint(v))
		for i, x := range cnt {
			if t+i >= k {
				ans += x
			}
		}
	}
	return int64(ans)
}
```

### Rust

> 源码：[2354 Number of Excellent Pairs.rs](./2354%20Number%20of%20Excellent%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-excellent-pairs/description/

use std::collections::HashSet;

impl Solution {
    pub fn count_excellent_pairs(nums: Vec<i32>, k: i32) -> i64 {
        let k = k.cast_unsigned() as usize;
        let mut counts = [0_u32; 33];

        for &num in &HashSet::<_>::from_iter(nums) {
            counts[num.count_ones() as usize] += 1;
        }

        let mut result = 0;

        for lhs_count in 0..31 {
            for rhs_count in k.saturating_sub(lhs_count)..31 {
                result += u64::from(counts[lhs_count]) * u64::from(counts[rhs_count]);
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2354](https://leetcode.cn/problems/number-of-excellent-pairs/description/) · [LeetCode #2354](https://leetcode.com/problems/number-of-excellent-pairs/description/)。
