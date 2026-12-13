# [1481. 不同整数的最少数目 (Least Number of Unique Integers after K Removals)](https://leetcode.cn/problems/least-number-of-unique-integers-after-k-removals/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/least-number-of-unique-integers-after-k-removals/description/) · [LeetCode 英文题面](https://leetcode.com/problems/least-number-of-unique-integers-after-k-removals/description/) | 源码：[JavaScript](./1481%20Least%20Number%20of%20Unique%20Integers%20after%20K%20Removals.js) · [Go](./1481%20Least%20Number%20of%20Unique%20Integers%20after%20K%20Removals.go) · [Rust](./1481%20Least%20Number%20of%20Unique%20Integers%20after%20K%20Removals.rs)

## 题目描述

<p>给你一个整数数组 <code>arr</code> 和一个整数 <code>k</code> 。现需要从数组中恰好移除 <code>k</code> 个元素，请找出移除后数组中不同整数的最少数目。</p>

<ol>
</ol>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>arr = [5,5,4], k = 1
<strong>输出：</strong>1
<strong>解释：</strong>移除 1 个 4 ，数组中只剩下 5 一种整数。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>arr = [4,3,1,1,3,3,2], k = 3
<strong>输出：</strong>2
<strong>解释：</strong>先移除 4、2 ，然后再移除两个 1 中的任意 1 个或者三个 3 中的任意 1 个，最后剩下 1 和 3 两种整数。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length&nbsp;&lt;= 10^5</code></li>
	<li><code>1 &lt;= arr[i] &lt;= 10^9</code></li>
	<li><code>0 &lt;= k&nbsp;&lt;= arr.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 排序

> **思考**
>
> 去掉 $k$ 个数后希望剩下的不同整数尽量少，应优先删出现次数少的。计数后把频次升序，依次用 $k$ 抵消，无法抵消时剩余种类数为尚未删完的个数。

我们用哈希表 $\textit{cnt}$ 统计数组 $\textit{arr}$ 中每个整数出现的次数，然后将 $\textit{cnt}$ 中的值按照从小到大的顺序排序，记录在数组 $\textit{nums}$ 中。

接下来，我们遍历数组 $\textit{nums}$，对于当前遍历到的每个值 $\textit{nums}[i]$，我们将 $k$ 减去 $\textit{nums}[i]$，如果 $k \lt 0$，则说明我们已经移除了 $k$ 个元素，此时数组中不同整数的最少数目为 $\textit{nums}$ 的长度减去当前遍历到的下标 $i$，直接返回即可。

若遍历结束，说明我们移除了所有的元素，此时数组中不同整数的最少数目为 $0$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Sorting

> **Thinking**
>
> After $k$ deletions we want as few distinct values as possible, so delete the rarest first. Sort frequencies and spend $k$ on them; when $k$ runs out, the leftover distinct count is the answer.

We use the hash table $\textit{cnt}$ to count the number of times each integer in the array $\textit{arr}$ appears, and then sort the values in $\textit{cnt}$ in ascending order, and record them in the array $\textit{nums}$.

Next, we traverse the array $\textit{nums}$. For the current value that we traverse to $\textit{nums}[i]$, we subtract $k$ by $\textit{nums}[i]$. If $k \lt 0$, it means that we have removed $k$ elements, and the minimum number of different integers in the array is the length of $\textit{nums}$ minus the index $i$ that we traverse to at the current time. Return directly.

If we traverse to the end, it means that we have removed all the elements, and the minimum number of different integers in the array is $0$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arr 与 k"]) --> A["哈希表统计各整数频次并升序排列频次"]
    A --> B["顺序遍历频次 nums[i]"]
    B --> C["令 k -= nums[i]"]
    C --> D{"k 小于 0?"}
    D -->|"是"| Z(["返回剩余不同整数数目 len - i"])
    D -->|"否"| E{"是否已遍历完?"}
    E -->|"否"| B
    E -->|"是"| F(["返回 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1481 Least Number of Unique Integers after K Removals.js](./1481%20Least%20Number%20of%20Unique%20Integers%20after%20K%20Removals.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/least-number-of-unique-integers-after-k-removals/description/
 */

/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
function findLeastNumOfUniqueInts(arr, k) {
    const cnt = new Map();
    for (const x of arr){
        cnt.set(x, (cnt.get(x) ?? 0) + 1);
    }
    const nums = [
        ...cnt.values()
    ].sort((a, b)=>a - b);
    for(let i = 0; i < nums.length; ++i){
        k -= nums[i];
        if (k < 0) {
            return nums.length - i;
        }
    }
    return 0;
}
```

### Go

> 源码：[1481 Least Number of Unique Integers after K Removals.go](./1481%20Least%20Number%20of%20Unique%20Integers%20after%20K%20Removals.go)

```go
// @desc see:https://leetcode.com/problems/least-number-of-unique-integers-after-k-removals/description/

func findLeastNumOfUniqueInts(arr []int, k int) int {
	cnt := map[int]int{}
	for _, x := range arr {
		cnt[x]++
	}
	nums := make([]int, 0, len(cnt))
	for _, v := range cnt {
		nums = append(nums, v)
	}
	sort.Ints(nums)
	for i, v := range nums {
		k -= v
		if k < 0 {
			return len(nums) - i
		}
	}
	return 0
}
```

### Rust

> 源码：[1481 Least Number of Unique Integers after K Removals.rs](./1481%20Least%20Number%20of%20Unique%20Integers%20after%20K%20Removals.rs)

```rust
// @desc see:https://leetcode.com/problems/least-number-of-unique-integers-after-k-removals/description/

use std::cmp::Reverse;
use std::collections::binary_heap::PeekMut;
use std::collections::{BinaryHeap, HashMap};

impl Solution {
    pub fn find_least_num_of_unique_ints(arr: Vec<i32>, k: i32) -> i32 {
        let mut k = k.cast_unsigned();
        let mut counts = HashMap::new();

        for value in arr {
            counts
                .entry(value)
                .and_modify(|count: &mut u32| *count += 1)
                .or_insert(1);
        }

        let mut queue = counts.into_values().map(Reverse).collect::<BinaryHeap<_>>();

        while k != 0 {
            let top = queue.peek_mut().unwrap();

            if let Some(new_k) = k.checked_sub(top.0) {
                PeekMut::pop(top);
                k = new_k;
            } else {
                break;
            }
        }

        queue.len() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1481](https://leetcode.cn/problems/least-number-of-unique-integers-after-k-removals/description/) · [LeetCode #1481](https://leetcode.com/problems/least-number-of-unique-integers-after-k-removals/description/)。
