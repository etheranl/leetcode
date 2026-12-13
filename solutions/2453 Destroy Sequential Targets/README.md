# [2453. 摧毁一系列目标 (Destroy Sequential Targets)](https://leetcode.cn/problems/destroy-sequential-targets/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/destroy-sequential-targets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/destroy-sequential-targets/description/) | 源码：[JavaScript](./2453%20Destroy%20Sequential%20Targets.js) · [Go](./2453%20Destroy%20Sequential%20Targets.go) · [Rust](./2453%20Destroy%20Sequential%20Targets.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的数组&nbsp;<code>nums</code>&nbsp;，它包含若干正整数，表示数轴上你需要摧毁的目标所在的位置。同时给你一个整数&nbsp;<code>space</code>&nbsp;。</p>

<p>你有一台机器可以摧毁目标。给机器 <strong>输入</strong>&nbsp;<code>nums[i]</code>&nbsp;，这台机器会摧毁所有位置在&nbsp;<code>nums[i] + c * space</code>&nbsp;的目标，其中&nbsp;<code>c</code>&nbsp;是任意非负整数。你想摧毁&nbsp;<code>nums</code>&nbsp;中 <strong>尽可能多</strong>&nbsp;的目标。</p>

<p>请你返回在摧毁数目最多的前提下，<code>nums[i]</code>&nbsp;的 <strong>最小值</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [3,7,8,1,1,5], space = 2
<b>输出：</b>1
<b>解释：</b>如果我们输入 nums[3] ，我们可以摧毁位于 1,3,5,7,9,... 这些位置的目标。
这种情况下， 我们总共可以摧毁 5 个目标（除了 nums[2]）。
没有办法摧毁多于 5 个目标，所以我们返回 nums[3] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [1,3,5,2,4,6], space = 2
<b>输出：</b>1
<b>解释：</b>输入 nums[0] 或者 nums[3] 都会摧毁 3 个目标。
没有办法摧毁多于 3 个目标。
由于 nums[0] 是最小的可以摧毁 3 个目标的整数，所以我们返回 1 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>nums = [6,2,5], space = 100
<b>输出：</b>2
<b>解释：</b>无论我们输入哪个数字，都只能摧毁 1 个目标。输入的最小整数是 nums[1] 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= space &lt;=&nbsp;10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：取模 + 枚举

> **思考**
>
> 从种子 $x$ 出发可摧毁所有 $x+k\cdot \textit{space}$，即同一余数类。 $n \le 10^5$，按 $v\bmod \textit{space}$ 计数，次数最多的一类摧毁最多；同类中取最小 $v$ 作为种子。

我们遍历数组 $\textit{nums}$，用哈希表 $\textit{cnt}$ 统计每个数模 $\textit{space}$ 后的余数出现的次数。次数越多，意味着可以摧毁的目标越多。我们找到最多次数的组，取组中的最小值即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Modulo + Enumeration

> **Thinking**
>
> From a seed $x$ we destroy every $x+k\cdot \textit{space}$, i.e. one residue class. At $n\le 10^5$, count by $v\bmod \textit{space}$. The most frequent class is best; within it pick the smallest $v$.

We traverse the array $\textit{nums}$ and use a hash table $\textit{cnt}$ to count the frequency of each number modulo $\textit{space}$. The higher the frequency, the more targets can be destroyed. We find the group with the highest frequency and take the minimum value in the group.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 space"]) --> A["初始化余数计数表 cnt 与最大频次 mx"]
    A --> B["遍历元素 v 按 v % space 累加次数并更新 mx"]
    B --> C["再次遍历数组 nums"]
    C --> D{"cnt[v % space] 等于 mx?"}
    D -->|"是"| E["用 v 更新最小种子 ans"]
    D -->|"否"| C
    E --> C
    C -->|"遍历结束"| Z(["返回最小种子 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2453 Destroy Sequential Targets.js](./2453%20Destroy%20Sequential%20Targets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/destroy-sequential-targets/description/
 */

/**
 * @param {number[]} nums
 * @param {number} space
 * @return {number}
 */
var destroyTargets = function(nums, space) {
  const map = new Map();
  let maxCount = 0;

  for (const num of nums) {
    const remainder = num % space;
    map.set(remainder, (map.get(remainder) || 0) + 1);
    maxCount = Math.max(maxCount, map.get(remainder));
  }

  let result = Infinity;
  for (const num of nums) {
    if (map.get(num % space) === maxCount) {
      result = Math.min(result, num);
    }
  }

  return result;
};
```

### Go

> 源码：[2453 Destroy Sequential Targets.go](./2453%20Destroy%20Sequential%20Targets.go)

```go
// @desc see:https://leetcode.com/problems/destroy-sequential-targets/description/

func destroyTargets(nums []int, space int) int {
	cnt := map[int]int{}
	for _, v := range nums {
		cnt[v%space]++
	}
	ans, mx := 0, 0
	for _, v := range nums {
		t := cnt[v%space]
		if t > mx || (t == mx && v < ans) {
			ans = v
			mx = t
		}
	}
	return ans
}
```

### Rust

> 源码：[2453 Destroy Sequential Targets.rs](./2453%20Destroy%20Sequential%20Targets.rs)

```rust
// @desc see:https://leetcode.com/problems/destroy-sequential-targets/description/

use std::cmp::Ordering;
use std::collections::HashMap;
use std::collections::hash_map::Entry;
use std::num::NonZeroU32;

impl Solution {
    pub fn destroy_targets(nums: Vec<i32>, space: i32) -> i32 {
        let space = NonZeroU32::new(space.cast_unsigned()).unwrap();
        let buckets = space.get() as usize;
        let mut state = (0, 0);

        let update_state = |&new_state: &(u32, u32)| match new_state.0.cmp(&state.0) {
            Ordering::Less => {}
            Ordering::Equal => state.1 = state.1.min(new_state.1),
            Ordering::Greater => state = new_state,
        };

        if buckets <= nums.len() {
            let mut groups = vec![(0_u32, 0_u32); buckets].into_boxed_slice();

            for num in nums {
                let num = num.cast_unsigned();
                let state = &mut groups[(num % space) as usize];

                *state = if state.0 == 0 {
                    (1, num)
                } else {
                    (state.0 + 1, state.1.min(num))
                };
            }

            groups.iter().for_each(update_state);
        } else {
            let mut groups = HashMap::<u32, (u32, u32)>::new();

            for num in nums {
                let num = num.cast_unsigned();

                match groups.entry(num % space) {
                    Entry::Occupied(occupied_entry) => {
                        let state = occupied_entry.into_mut();

                        state.0 += 1;
                        state.1 = state.1.min(num);
                    }
                    Entry::Vacant(vacant_entry) => {
                        vacant_entry.insert((1, num));
                    }
                }
            }

            groups.values().for_each(update_state);
        }

        state.1 as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2453](https://leetcode.cn/problems/destroy-sequential-targets/description/) · [LeetCode #2453](https://leetcode.com/problems/destroy-sequential-targets/description/)。
