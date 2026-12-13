# [2150. 找出数组中的所有孤独数字 (Find All Lonely Numbers in the Array)](https://leetcode.cn/problems/find-all-lonely-numbers-in-the-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/find-all-lonely-numbers-in-the-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-all-lonely-numbers-in-the-array/description/) | 源码：[JavaScript](./2150%20Find%20All%20Lonely%20Numbers%20in%20the%20Array.js) · [Go](./2150%20Find%20All%20Lonely%20Numbers%20in%20the%20Array.go) · [Rust](./2150%20Find%20All%20Lonely%20Numbers%20in%20the%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 。如果数字 <code>x</code> 在数组中仅出现 <strong>一次</strong> ，且没有 <strong>相邻</strong> 数字（即，<code>x + 1</code> 和 <code>x - 1</code>）出现在数组中，则认为数字 <code>x</code> 是 <strong>孤独数字</strong> 。</p>

<p>返回<em> </em><code>nums</code> 中的 <strong>所有</strong> 孤独数字。你可以按 <strong>任何顺序</strong> 返回答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [10,6,5,8]
<strong>输出：</strong>[10,8]
<strong>解释：</strong>
- 10 是一个孤独数字，因为它只出现一次，并且 9 和 11 没有在 nums 中出现。
- 8 是一个孤独数字，因为它只出现一次，并且 7 和 9 没有在 nums 中出现。
- 5 不是一个孤独数字，因为 6 出现在 nums 中，反之亦然。
因此，nums 中的孤独数字是 [10, 8] 。
注意，也可以返回 [8, 10] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [1,3,5,3]
<strong>输出：</strong>[1,5]
<strong>解释：</strong>
- 1 是一个孤独数字，因为它只出现一次，并且 0 和 2 没有在 nums 中出现。
- 5 是一个孤独数字，因为它只出现一次，并且 4 和 6 没有在 nums 中出现。
- 3 不是一个孤独数字，因为它出现两次。
因此，nums 中的孤独数字是 [1, 5] 。
注意，也可以返回 [5, 1] 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 孤独数字出现恰好一次，且相邻整数都不在数组中。排序后看左右邻居需要处理重复与边界，哈希计数可一次完成三项条件。
>
> 先统计频次，再筛选 $v=1$ 且 $x-1$、 $x+1$ 均未出现的键。
>
> 时间和空间均为 $O(n)$。

我们用一个哈希表 $\textit{cnt}$ 记录每个数字出现的次数，然后遍历哈希表，对于每个数字及其出现次数 $(x, v)$，如果 $v = 1$ 且 $\textit{cnt}[x - 1] = 0$ 且 $\textit{cnt}[x + 1] = 0$，则 $x$ 是一个孤独数字，将其加入答案数组中。

遍历结束后，返回答案数组即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> A lonely number occurs once and neither neighbor value appears. Sorting and inspecting adjacent entries must handle ties; a frequency map checks all three conditions at once.
>
> Count occurrences, then keep keys with $v=1$ and no $x-1$ or $x+1$.
>
> Time and extra memory are $O(n)$.

We use a hash table $\textit{cnt}$ to record the occurrence count of each number. Then, we iterate through the hash table. For each number and its occurrence count $(x, v)$, if $v = 1$ and $\textit{cnt}[x - 1] = 0$ and $\textit{cnt}[x + 1] = 0$, then $x$ is a lonely number, and we add it to the answer array.

After finishing the iteration, we return the answer array.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums, 初始化哈希表 cnt"]) --> A["遍历 nums 统计每个数字的出现次数 cnt[x]"]
    A --> B["遍历哈希表中的每一对 (x, v)"]
    B --> C{"v 等于 1 且 x-1、x+1 均不在 cnt 中?"}
    C -->|"是"| D["将 x 收集进结果列表 ans"]
    C -->|"否"| E["跳过非孤独数字"]
    D --> Z(["遍历完成, 返回所有孤独数字 ans"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2150 Find All Lonely Numbers in the Array.js](./2150%20Find%20All%20Lonely%20Numbers%20in%20the%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-all-lonely-numbers-in-the-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function findLonely(nums) {
    const cnt = new Map();
    for (const x of nums){
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    const ans = [];
    for (const [x, v] of cnt){
        if (v === 1 && !cnt.has(x - 1) && !cnt.has(x + 1)) {
            ans.push(x);
        }
    }
    return ans;
}
```

### Go

> 源码：[2150 Find All Lonely Numbers in the Array.go](./2150%20Find%20All%20Lonely%20Numbers%20in%20the%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-all-lonely-numbers-in-the-array/description/

func findLonely(nums []int) (ans []int) {
	cnt := map[int]int{}
	for _, x := range nums {
		cnt[x]++
	}
	for x, v := range cnt {
		if v == 1 && cnt[x-1] == 0 && cnt[x+1] == 0 {
			ans = append(ans, x)
		}
	}
	return
}
```

### Rust

> 源码：[2150 Find All Lonely Numbers in the Array.rs](./2150%20Find%20All%20Lonely%20Numbers%20in%20the%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-all-lonely-numbers-in-the-array/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

impl Solution {
    pub fn find_lonely(nums: Vec<i32>) -> Vec<i32> {
        let mut counts = HashMap::new();

        for num in nums {
            match counts.entry(num) {
                Entry::Occupied(entry) => *entry.into_mut() = true,
                Entry::Vacant(entry) => {
                    entry.insert(false);
                }
            }
        }

        counts
            .iter()
            .filter_map(|(&k, &v)| {
                if v || counts.contains_key(&(k - 1)) || counts.contains_key(&(k + 1)) {
                    None
                } else {
                    Some(k)
                }
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2150](https://leetcode.cn/problems/find-all-lonely-numbers-in-the-array/description/) · [LeetCode #2150](https://leetcode.com/problems/find-all-lonely-numbers-in-the-array/description/)。
