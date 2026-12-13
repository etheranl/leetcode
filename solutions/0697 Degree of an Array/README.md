# [697. 数组的度 (Degree of an Array)](https://leetcode.cn/problems/degree-of-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/degree-of-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/degree-of-an-array/description/) | 源码：[JavaScript](./697%20Degree%20of%20an%20Array.js) · [Go](./697%20Degree%20of%20an%20Array.go) · [Rust](./697%20Degree%20of%20an%20Array.rs)

## 题目描述

<p>给定一个非空且只包含非负数的整数数组&nbsp;<code>nums</code>，数组的 <strong>度</strong> 的定义是指数组里任一元素出现频数的最大值。</p>

<p>你的任务是在 <code>nums</code> 中找到与&nbsp;<code>nums</code>&nbsp;拥有相同大小的度的最短连续子数组，返回其长度。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,2,3,1]
<strong>输出：</strong>2
<strong>解释：</strong>
输入数组的度是 2 ，因为元素 1 和 2 的出现频数最大，均为 2 。
连续子数组里面拥有相同度的有如下所示：
[1, 2, 2, 3, 1], [1, 2, 2, 3], [2, 2, 3, 1], [1, 2, 2], [2, 2, 3], [2, 2]
最短连续子数组 [2, 2] 的长度为 2 ，所以返回 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,2,3,1,4,2]
<strong>输出：</strong>6
<strong>解释：</strong>
数组的度是 3 ，因为元素 2 重复出现 3 次。
所以 [2,2,3,1,4,2] 是最短子数组，因此返回 6 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>nums.length</code>&nbsp;在 <code>1</code> 到 <code>50,000</code> 范围内。</li>
	<li><code>nums[i]</code>&nbsp;是一个在 <code>0</code> 到 <code>49,999</code> 范围内的整数。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 数组的度是众数出现次数，要最短子数组保持同一度。该子数组必须覆盖某个众数的首次与末次出现。
>
> 计数得度，再记每个值的左右端点。只对达到度的值算 $\textit{right}-\textit{left}+1$，取最小。

遍历数组，用哈希表记录数组每个元素出现的次数，以及首次、末次出现的位置。然后遍历哈希表，获取元素出现次数最多（可能有多个）且首末位置差最小的数。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The degree is the maximum frequency. A shortest subarray with the same degree must cover the first and last occurrence of some mode.
>
> Count frequencies and record endpoints. For values that attain the degree, take the minimum $\textit{right}-\textit{left}+1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非空数组 nums"]) --> A["遍历数组，用哈希表记录各值次数与首末下标"]
    A --> B["扫描哈希表获取最大频次（数组的度）maxCnt"]
    B --> C{"当前元素 count == maxCnt?"}
    C -->|"是"| D["用 end - start + 1 更新最短子数组长度 minLen"]
    C -->|"否"| E["跳过非众数"]
    D --> Z(["扫描完毕返回 minLen"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[697 Degree of an Array.js](./697%20Degree%20of%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/degree-of-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findShortestSubArray = function(nums) {
  const map = new Map();

  nums.forEach((key, index) => {
    if (!map.has(key)) {
      map.set(key, { start: index, end: index, count: 1 });
    }
    const { start, end, count } = map.get(key);
    map.set(key, { start, end: index, count: count + 1 });
  });

  let max = 0;
  let result = Infinity;
  Array.from(map).forEach(([_, { start, end, count }]) => {
    const min = (end - start) + 1;
    if (count > max || (min < result && count === max)) {
      result = min;
      max = count;
    }
  });

  return result;
};
```

### Go

> 源码：[697 Degree of an Array.go](./697%20Degree%20of%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/degree-of-an-array/description/

func findShortestSubArray(nums []int) int {
	cnt := map[int]int{}
	left := map[int]int{}
	right := map[int]int{}
	var degree int
	for i, v := range nums {
		cnt[v]++
		if degree < cnt[v] {
			degree = cnt[v]
		}
		if _, ok := left[v]; !ok {
			left[v] = i
		}
		right[v] = i
	}
	ans := 100000
	for v, c := range cnt {
		if c == degree {
			t := right[v] - left[v] + 1
			if ans > t {
				ans = t
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[697 Degree of an Array.rs](./697%20Degree%20of%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/degree-of-an-array/description/

use std::cmp::Ordering;
use std::collections::HashMap;

impl Solution {
    pub fn find_shortest_sub_array(nums: Vec<i32>) -> i32 {
        let mut range = HashMap::with_capacity(nums.len());
        let mut max_frequency = 0;
        let mut min_range = 0;

        for (i, num) in (0..).zip(nums) {
            let (first, last, count) = *range
                .entry(num)
                .and_modify(|(_, last, count)| {
                    *last = i;
                    *count += 1;
                })
                .or_insert((i, i, 1));

            match count.cmp(&max_frequency) {
                Ordering::Less => {}
                Ordering::Equal => min_range = min_range.min(last - first + 1),
                Ordering::Greater => {
                    max_frequency = count;
                    min_range = last - first + 1;
                }
            }
        }

        min_range
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #697](https://leetcode.cn/problems/degree-of-an-array/description/) · [LeetCode #697](https://leetcode.com/problems/degree-of-an-array/description/)。
