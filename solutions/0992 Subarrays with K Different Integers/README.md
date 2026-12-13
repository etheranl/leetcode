# [992. K 个不同整数的子数组 (Subarrays with K Different Integers)](https://leetcode.cn/problems/subarrays-with-k-different-integers/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/subarrays-with-k-different-integers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subarrays-with-k-different-integers/description/) | 源码：[JavaScript](./992%20Subarrays%20with%20K%20Different%20Integers.js) · [Go](./992%20Subarrays%20with%20K%20Different%20Integers.go) · [Rust](./992%20Subarrays%20with%20K%20Different%20Integers.rs)

## 题目描述

<p>给定一个正整数数组 <code>nums</code>和一个整数 <code>k</code>，返回 <code>nums</code> 中 「<strong>好子数组」</strong><em>&nbsp;</em>的数目。</p>

<p>如果 <code>nums</code>&nbsp;的某个子数组中不同整数的个数恰好为 <code>k</code>，则称 <code>nums</code>&nbsp;的这个连续、不一定不同的子数组为 <strong>「</strong><strong>好子数组 」</strong>。</p>

<ul>
	<li>例如，<code>[1,2,3,1,2]</code> 中有&nbsp;<code>3</code>&nbsp;个不同的整数：<code>1</code>，<code>2</code>，以及&nbsp;<code>3</code>。</li>
</ul>

<p><strong>子数组</strong> 是数组的 <strong>连续</strong> 部分。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,1,2,3], k = 2
<strong>输出：</strong>7
<strong>解释：</strong>恰好由 2 个不同整数组成的子数组：[1,2], [2,1], [1,2], [2,3], [1,2,1], [2,1,2], [1,2,1,2].
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,1,3,4], k = 3
<strong>输出：</strong>3
<strong>解释：</strong>恰好由 3 个不同整数组成的子数组：[1,2,1,3], [2,1,3], [1,3,4].
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i], k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 恰含 $k$ 种整数的子数组个数。 $n\le 2\times 10^4$，不能枚举。种类数随窗口单调，于是“至多 $k$ 种”可用滑动窗口。恰为 $k$ 种等于“至多 $k$ 种的最左端”减去“至多 $k-1$ 种的最左端”，对每个右端点求和。

我们遍历数组 $\textit{nums}$，对于每个 $i$，我们需要找到最小的 $j_1$，使得 $\textit{nums}[j_1], \textit{nums}[j_1 + 1], \dots, \textit{nums}[i]$ 中不同的整数个数小于等于 $k$，以及最小的 $j_2$，使得 $\textit{nums}[j_2], \textit{nums}[j_2 + 1], \dots, \textit{nums}[i]$ 中不同的整数个数小于等于 $k-1$。那么 $j_2 - j_1$ 就是以 $i$ 结尾的满足条件的子数组的个数。

在实现上，我们定义一个函数 $f(k)$，表示 $\textit{nums}$ 中每个位置 $i$ 对应的最小的 $j$，使得 $\textit{nums}[j], \textit{nums}[j + 1], \dots, \textit{nums}[i]$ 中不同的整数个数小于等于 $k$。该函数可以通过双指针实现，具体实现见代码。

然后我们调用 $f(k)$ 和 $f(k-1)$，计算出每个位置对应的 $j_1$ 和 $j_2$，然后计算出以每个位置 $i$ 结尾的满足条件的子数组的个数，最后求和即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count subarrays with exactly $k$ distinct values. $n\le 2\times 10^4$, so enumeration is too slow. The number of distinct values is monotone in the window, so “at most $k$” is a sliding window. Exactly $k$ equals the leftmost index for “at most $k$” minus that for “at most $k-1$”, summed over every right end.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k"]) --> A["定义辅助函数 atMost(d)"]
    A --> B["右指针遍历并用 Map 统计窗口频次"]
    B --> C{"窗口不同整数个数 大于 d?"}
    C -->|"是"| D["左指针右移并减少 Map 计数"]
    C -->|"否"| E["累加当前窗口子数组数 right - left + 1"]
    D --> C
    E --> F["分别求 atMost(k) 与 atMost(k - 1)"]
    F --> Z(["返回 atMost(k) - atMost(k - 1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[992 Subarrays with K Different Integers.js](./992%20Subarrays%20with%20K%20Different%20Integers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subarrays-with-k-different-integers/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraysWithKDistinct = function(nums, k) {
  return countAtMostK(k) - countAtMostK(k - 1);

  function countAtMostK(distinct) {
    const map = new Map();
    let left = 0;
    let result = 0;

    for (let right = 0; right < nums.length; right++) {
      map.set(nums[right], (map.get(nums[right]) || 0) + 1);

      while (map.size > distinct) {
        map.set(nums[left], map.get(nums[left]) - 1);
        if (map.get(nums[left]) === 0) {
          map.delete(nums[left]);
        }
        left++;
      }

      result += right - left + 1;
    }

    return result;
  }
};
```

### Go

> 源码：[992 Subarrays with K Different Integers.go](./992%20Subarrays%20with%20K%20Different%20Integers.go)

```go
// @desc see:https://leetcode.com/problems/subarrays-with-k-different-integers/description/

func subarraysWithKDistinct(nums []int, k int) (ans int) {
	f := func(k int) []int {
		n := len(nums)
		pos := make([]int, n)
		cnt := make([]int, n+1)
		s, j := 0, 0
		for i, x := range nums {
			cnt[x]++
			if cnt[x] == 1 {
				s++
			}
			for ; s > k; j++ {
				cnt[nums[j]]--
				if cnt[nums[j]] == 0 {
					s--
				}
			}
			pos[i] = j
		}
		return pos
	}
	left, right := f(k), f(k-1)
	for i := range left {
		ans += right[i] - left[i]
	}
	return
}
```

### Rust

> 源码：[992 Subarrays with K Different Integers.rs](./992%20Subarrays%20with%20K%20Different%20Integers.rs)

```rust
// @desc see:https://leetcode.com/problems/subarrays-with-k-different-integers/description/

use std::cmp::Ordering;
use std::collections::HashMap;
use std::collections::hash_map::{Entry, OccupiedEntry};

impl Solution {
    fn unwrap_occupied<K, V>(entry: Entry<K, V>) -> OccupiedEntry<K, V> {
        match entry {
            Entry::Occupied(entry) => entry,
            Entry::Vacant(_) => unreachable!(),
        }
    }

    fn fetch_add(value: &mut usize) -> usize {
        let result = *value;

        *value += 1;

        result
    }

    pub fn subarrays_with_k_distinct(nums: Vec<i32>, k: i32) -> i32 {
        let k = k as usize;
        let mut result = 0;
        let mut window = HashMap::<_, (u16, u16)>::new();
        let mut min_start = 0;
        let mut max_start = 0;

        for &num in &nums {
            window
                .entry(num)
                .and_modify(|count| {
                    count.0 += 1;
                    count.1 += 1;
                })
                .or_insert((1, 1));

            match window.len().cmp(&k) {
                Ordering::Less => {}
                Ordering::Equal => {
                    loop {
                        let entry = Self::unwrap_occupied(window.entry(nums[max_start]));

                        if entry.get().1 == 1 {
                            break;
                        }

                        entry.into_mut().1 -= 1;
                        max_start += 1;
                    }

                    result += max_start - min_start + 1;
                }
                Ordering::Greater => {
                    loop {
                        let entry = Self::unwrap_occupied(window.entry(nums[Self::fetch_add(&mut min_start)]));

                        if entry.get().0 == 1 {
                            entry.remove();

                            break;
                        }

                        entry.into_mut().0 -= 1;
                    }

                    loop {
                        match window.entry(nums[max_start]) {
                            Entry::Occupied(entry) => {
                                if entry.get().1 == 1 {
                                    break;
                                }

                                entry.into_mut().1 -= 1;
                                max_start += 1;
                            }
                            Entry::Vacant(_) => max_start += 1,
                        }
                    }

                    result += max_start - min_start + 1;
                }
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
- 题目来源：[力扣中文 #992](https://leetcode.cn/problems/subarrays-with-k-different-integers/description/) · [LeetCode #992](https://leetcode.com/problems/subarrays-with-k-different-integers/description/)。
