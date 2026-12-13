# [1995. 统计特殊四元组 (Count Special Quadruplets)](https://leetcode.cn/problems/count-special-quadruplets/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/count-special-quadruplets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-special-quadruplets/description/) | 源码：[JavaScript](./1995%20Count%20Special%20Quadruplets.js) · [Go](./1995%20Count%20Special%20Quadruplets.go) · [Rust](./1995%20Count%20Special%20Quadruplets.rs)

## 题目描述

<p>给你一个 <strong>下标从 0 开始</strong> 的整数数组 <code>nums</code> ，返回满足下述条件的 <strong>不同</strong> 四元组 <code>(a, b, c, d)</code> 的 <strong>数目</strong> ：</p>

<ul>
	<li><code>nums[a] + nums[b] + nums[c] == nums[d]</code> ，且</li>
	<li><code>a &lt; b &lt; c &lt; d</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [1,2,3,6]
<strong>输出：</strong>1
<strong>解释：</strong>满足要求的唯一一个四元组是 (0, 1, 2, 3) 因为 1 + 2 + 3 == 6 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [3,3,6,4,5]
<strong>输出：</strong>0
<strong>解释：</strong>[3,3,6,4,5] 中不存在满足要求的四元组。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [1,1,1,3,5]
<strong>输出：</strong>4
<strong>解释：</strong>满足要求的 4 个四元组如下：
- (0, 1, 2, 3): 1 + 1 + 1 == 3
- (0, 1, 3, 4): 1 + 1 + 3 == 5
- (0, 2, 3, 4): 1 + 1 + 3 == 5
- (1, 2, 3, 4): 1 + 1 + 3 == 5
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>4 &lt;= nums.length &lt;= 50</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：暴力枚举

> **思考**
>
> $n\le 50$，四重循环枚举 $a<b<c<d$ 并判断和式，时间可接受。

四重循环枚举 $a < b < c < d$。

## Solution Explanation (English)

### Solution 1: Brute Force

> **Thinking**
>
> $n\le 50$, so four nested loops over $a<b<c<d$ checking the sum are acceptable.

Enumerate $a < b < c < d$ with four nested loops.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["倒序枚举下标 c，用哈希表记录 c 右侧 nums[d] 频次"]
    A --> B["双重循环枚举左侧下标 a 与 b（a 小于 b 小于 c）"]
    B --> C["计算三数之和 sum = nums[a] + nums[b] + nums[c]"]
    C --> D["从哈希表累加等于 sum 的 nums[d] 出现次数"]
    D --> B
    B -->|"内层结束"| A
    A -->|"枚举结束"| Z(["返回特殊四元组总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1995 Count Special Quadruplets.js](./1995%20Count%20Special%20Quadruplets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-special-quadruplets/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var countQuadruplets = function(nums) {
  const map = new Map();
  let result = 0;

  for (let c = nums.length - 2; c >= 2; c--) {
    map.set(nums[c + 1], (map.get(nums[c + 1]) || 0) + 1);
    for (let a = 0; a < c - 1; a++) {
      for (let b = a + 1; b < c; b++) {
        const sum = nums[a] + nums[b] + nums[c];
        result += map.get(sum) || 0;
      }
    }
  }

  return result;
};
```

### Go

> 源码：[1995 Count Special Quadruplets.go](./1995%20Count%20Special%20Quadruplets.go)

```go
// @desc see:https://leetcode.com/problems/count-special-quadruplets/description/

func countQuadruplets(nums []int) int {
	ans, n := 0, len(nums)
	for a := 0; a < n-3; a++ {
		for b := a + 1; b < n-2; b++ {
			for c := b + 1; c < n-1; c++ {
				for d := c + 1; d < n; d++ {
					if nums[a]+nums[b]+nums[c] == nums[d] {
						ans++
					}
				}
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[1995 Count Special Quadruplets.rs](./1995%20Count%20Special%20Quadruplets.rs)

```rust
// @desc see:https://leetcode.com/problems/count-special-quadruplets/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

impl Solution {
    pub fn count_quadruplets(nums: Vec<i32>) -> i32 {
        let nums = nums.as_slice();
        let n = nums.len();

        assert!(n > 3);

        let mut sums = HashMap::new();

        sums.insert(nums[0] + nums[1], 1);

        let mut result = 0;

        for c in 2..n - 1 {
            let num_c = nums[c];

            for &num_d in &nums[c + 1..] {
                result += sums.get(&(num_d - num_c)).copied().unwrap_or(0);
            }

            for &num_a in &nums[..c] {
                match sums.entry(num_a + num_c) {
                    Entry::Occupied(entry) => *entry.into_mut() += 1,
                    Entry::Vacant(entry) => {
                        entry.insert(1);
                    }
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
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1995](https://leetcode.cn/problems/count-special-quadruplets/description/) · [LeetCode #1995](https://leetcode.com/problems/count-special-quadruplets/description/)。
