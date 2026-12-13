# [3934. 最短唯一子数组 (Smallest Unique Subarray)](https://leetcode.cn/problems/smallest-unique-subarray/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`二分查找`、`后缀数组`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-unique-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-unique-subarray/description/) | 源码：[JavaScript](./3934%20Smallest%20Unique%20Subarray.js) · [Go](./3934%20Smallest%20Unique%20Subarray.go) · [Rust](./3934%20Smallest%20Unique%20Subarray.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 。</p>

<p>找出 <code>nums</code> 中与其他任何 <strong>子数组</strong> 均 <strong>不</strong> <strong>相同</strong> 的 <strong>子数组</strong> 的 <strong>最小 </strong>长度。</p>

<p>返回一个整数，表示此类 <strong>子数组</strong> 的 <strong>最小可能长度</strong> 。</p>

<p><strong>子数组</strong> 是数组中的一个连续的非空元素序列。</p>

<p>如果两个 <strong>子数组</strong> 具有相同的长度，并且对应位置的元素也相同，则认为这两个 <strong>子数组</strong> 是相同的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,3,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>长度为 1 的子数组：<code>[3]</code> → 出现 3 次</li>
	<li>长度为 2 的子数组：<code>[3, 3]</code> → 出现 2 次</li>
	<li>长度为 3 的子数组：<code>[3, 3, 3]</code> → 出现 1 次</li>
</ul>

<p>子数组 <code>[3, 3, 3]</code> 是唯一的，因此最小唯一子数组的长度为 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,1,2,3,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>长度为 1 的子数组：</p>

<ul>
	<li><code>[2]</code> → 出现 2 次</li>
	<li><code>[1]</code> → 出现 1 次</li>
	<li><code>[3]</code> → 出现 2 次</li>
</ul>
子数组 <code>[1]</code> 是唯一的，因此最小唯一子数组的长度为 1。</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,2,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>长度为 1 的子数组：</p>

<ul>
	<li><code>[1]</code> → 出现 3 次</li>
	<li><code>[2]</code> → 出现 2 次</li>
</ul>

<p>长度为 2 的子数组：</p>

<ul>
	<li><code>[1, 1]</code> → 出现 1 次</li>
	<li><code>[1, 2]</code> → 出现 1 次</li>
	<li><code>[2, 2]</code> → 出现 1 次</li>
	<li><code>[2, 1]</code> → 出现 1 次</li>
</ul>
至少有一个长度为 2 的子数组是唯一的，因此最小唯一子数组的长度为 2。</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：滚动哈希 + 二分查找

> **思考**
>
> 若存在长度为 $L$ 的唯一子数组，则更长的子数组必然也存在唯一者（把它扩一格仍只出现一次的那个核）。因此最短唯一长度对 $L$ 单调，可以二分。
>
> 判定「是否存在长度为 $\textit{mid}$ 且全局只出现一次的子数组」时，枚举所有窗口并用哈希计数即可。滚动哈希把窗口比较降为 $O(1)$ 滑动，整次判定 $O(n)$。
>
> 二分 $O(\log n)$ 次判定，总时间 $O(n \log n)$。

在 $\textit{mid}_\textit{len} = \frac{\min_\textit{len} + \max_\textit{len}}{2}$ 下，对于每个候选子数组长度 $\textit{mid}_\textit{len}$，

用滚动哈希遍历所有长度为 $\textit{mid}_\textit{len}$ 的子数组，记录每个哈希值出现的次数。

若存在某个哈希值恰好出现一次，则说明该长度存在唯一子数组，能因此尝试把 $\max_\textit{len}$ 缩小到 $\textit{mid}_\textit{len} - 1$；

否则说明该长度不存在唯一子数组，必须让 $\min_\textit{len}$ 上升到 $\textit{mid}_\textit{len} + 1$。

这是因为一旦长度为 $l$ 的子数组做到了唯一性，长度 $> l$ 的子数组也必然有唯一性。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

原因是做了 $O(\log n)$ 次的二分查找，每次滚动哈希需要 $O(n)$ 的时间。

## Solution Explanation (English)

### Solution 1: Rolling Hash + Binary Search

> **Thinking**
>
> If some unique subarray of length $L$ exists, a unique subarray of every larger length exists as well (extend that core). The minimal unique length is therefore monotone in $L$ and can be binary-searched.
>
> To test a candidate $\textit{mid}$, slide every window of that length and count hashes. Rolling hashes make each slide $O(1)$, so one test is $O(n)$.
>
> $O(\log n)$ tests give $O(n \log n)$ overall.

At $\textit{mid}_\textit{len} = \frac{\min_\textit{len} + \max_\textit{len}}{2}$, for each candidate
subarray length $\textit{mid}_\textit{len}$, we slide a rolling hash window along all subarrays
of such a length, recording how many times each hash value shows up.

If any hash value appears exactly once, a unique subarray of length $\textit{mid}_\textit{len}$ is found.
We can thereby try to shrink $\max_\textit{len}$ to $\textit{mid}_\textit{len} - 1$.

Otherwise, it means that no unique subarray of that length exists, so we must raise
$\min_\textit{len}$ to $\textit{mid}_\textit{len} + 1$.

This approach works because once a unique subarray exists at length $l$,
any subarray with length $> l$ is also guaranteed to exist.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is original array length.

We have a total of $O(\log n)$ binary searches, each costing $O(n)$ rolling hash time.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["二分答案子数组长度 mid"]
    A --> B["用滚动哈希遍历所有长度为 mid 的窗口"]
    B --> C["哈希表统计各窗口哈希出现频次"]
    C --> D{"存在频次等于 1 的窗口?"}
    D -->|"是"| E["记录可行并尝试缩小长度上界"]
    D -->|"否"| F["增大长度下界"]
    E --> A
    F --> A
    A -->|"二分收敛"| Z(["返回最短唯一子数组长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3934 Smallest Unique Subarray.js](./3934%20Smallest%20Unique%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-unique-subarray/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var smallestUniqueSubarray = function (nums) {
    const n = nums.length;
    const key = (a, b) => a * 2 ** 17 + b; // a pair of names as one exact number: every name is below 2^17
    const names = [nums]; // names[k][i] is equal for equal windows of length 2^k starting at i
    for (let half = 1; 2 * half <= n; half *= 2) {
        // blocks of 2, 4, 8, ... while they fit
        const ids = new Map(); // pair of halves -> number of the whole window
        const block = names.at(-1),
            whole = [];
        for (let i = half; i < block.length; i++) {
            const pair = key(block[i - half], block[i]);
            if (!ids.has(pair)) ids.set(pair, ids.size);
            whole.push(ids.get(pair));
        }
        names.push(whole);
    }

    const found = length => {
        // is some window of this length unique?
        const k = 31 - Math.clz32(length); // its first 2^k elements and its last 2^k cover it
        const block = names[k],
            shift = length - 2 ** k,
            count = new Map();
        for (let i = shift; i < block.length; i++) {
            const pair = key(block[i - shift], block[i]);
            count.set(pair, (count.get(pair) ?? 0) + 1);
        }
        return [...count.values()].includes(1);
    };

    let lo = 1,
        hi = n; // the first length that works is in lo..hi
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (found(mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
};
```

### Go

> 源码：[3934 Smallest Unique Subarray.go](./3934%20Smallest%20Unique%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/smallest-unique-subarray/description/

func smallestUniqueSubarray(nums []int) int {
	n := len(nums)
	names := [][]int{nums}                  // names[k][i] is equal for equal windows of length 2^k starting at i
	for half := 1; 2*half <= n; half *= 2 { // blocks of 2, 4, 8, ... while they fit
		ids := map[[2]int]int{} // pair of halves -> number of the whole window
		block := names[len(names)-1]
		whole := make([]int, len(block)-half)
		for i := half; i < len(block); i++ {
			pair := [2]int{block[i-half], block[i]}
			if _, seen := ids[pair]; !seen {
				ids[pair] = len(ids)
			}
			whole[i-half] = ids[pair]
		}
		names = append(names, whole)
	}

	found := func(length int) bool { // is some window of this length unique?
		k := bits.Len(uint(length)) - 1 // its first 2^k elements and its last 2^k cover it
		block, shift := names[k], length-(1<<k)
		count := map[[2]int]int{}
		for i := shift; i < len(block); i++ {
			count[[2]int{block[i-shift], block[i]}]++
		}
		for _, c := range count {
			if c == 1 {
				return true
			}
		}
		return false
	}

	return 1 + sort.Search(n-1, func(i int) bool { return found(i + 1) })
}
```

### Rust

> 源码：[3934 Smallest Unique Subarray.rs](./3934%20Smallest%20Unique%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-unique-subarray/description/

use std::collections::HashMap;

impl Solution {
    pub fn smallest_unique_subarray(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut names = vec![nums];
        let mut half = 1usize;
        while 2 * half <= n {
            let mut ids: HashMap<(i32, i32), i32> = HashMap::new();
            let block = names.last().unwrap();
            let mut whole = Vec::with_capacity(block.len() - half);
            for i in half..block.len() {
                let pair = (block[i - half], block[i]);
                let next_id = ids.len() as i32;
                let id = *ids.entry(pair).or_insert(next_id);
                whole.push(id);
            }
            names.push(whole);
            half *= 2;
        }

        let found = |length: usize| -> bool {
            let k = (usize::BITS - length.leading_zeros() - 1) as usize;
            let block = &names[k];
            let shift = length - (1usize << k);
            let mut count: HashMap<(i32, i32), i32> = HashMap::new();
            for i in shift..block.len() {
                *count.entry((block[i - shift], block[i])).or_insert(0) += 1;
            }
            count.values().any(|&c| c == 1)
        };

        let mut lo = 1usize;
        let mut hi = n;
        while lo < hi {
            let mid = lo + (hi - lo) / 2;
            if found(mid) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        lo as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3934](https://leetcode.cn/problems/smallest-unique-subarray/description/) · [LeetCode #3934](https://leetcode.com/problems/smallest-unique-subarray/description/)。
