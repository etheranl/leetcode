# [1054. 距离相等的条形码 (Distant Barcodes)](https://leetcode.cn/problems/distant-barcodes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`计数`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/distant-barcodes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/distant-barcodes/description/) | 源码：[JavaScript](./1054%20Distant%20Barcodes.js) · [Go](./1054%20Distant%20Barcodes.go) · [Rust](./1054%20Distant%20Barcodes.rs)

## 题目描述

<p>在一个仓库里，有一排条形码，其中第 <code>i</code> 个条形码为&nbsp;<code>barcodes[i]</code>。</p>

<p>请你重新排列这些条形码，使其中任意两个相邻的条形码不能相等。 你可以返回任何满足该要求的答案，此题保证存在答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>barcodes = [1,1,1,2,2,2]
<strong>输出：</strong>[2,1,2,1,2,1]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>barcodes = [1,1,1,1,2,2,3,3]
<strong>输出：</strong>[1,3,1,3,2,1,2,1]</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= barcodes.length &lt;= 10000</code></li>
	<li><code>1 &lt;= barcodes[i] &lt;= 10000</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 排序

> **思考**
>
> 相邻不能相同，出现次数最多的值不超过 $\lceil n/2\rceil$ 时一定有解。把高频值尽量隔开放，先铺偶数下标再铺奇数下标即可错开。
>
> 按频次降序、值升序排列，使相同数相邻且高频在前，再把前一半写入偶数位、后一半写入奇数位。
>
> 这样最频繁的值优先占据相隔的偶数槽，不会与自己相邻。

我们先用哈希表或数组 $\textit{cnt}$ 统计数组 $\textit{barcodes}$ 中各个数出现的次数，然后将 $\textit{barcodes}$ 中的数按照它们在 $\textit{cnt}$ 中出现的次数从大到小排序，如果出现次数相同，那么就按照数的大小从小到大排序（确保相同的数相邻）。

接下来，我们创建一个长度为 $n$ 的答案数组 $\textit{ans}$，然后遍历排好序的 $\textit{barcodes}$，将元素依次填入答案数组的 $0, 2, 4, \cdots$ 等偶数下标位置，然后将剩余元素依次填入答案数组的 $1, 3, 5, \cdots$ 等奇数下标位置即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(M)$。其中 $n$ 和 $M$ 分别是数组 $\textit{barcodes}$ 的长度以及数组 $\textit{barcodes}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Counting + Sorting

> **Thinking**
>
> Adjacent values must differ. When the mode appears at most $\lceil n/2\rceil$ times a layout exists. Spreading high-frequency values onto even indices, then filling odd indices, keeps them apart.
>
> Sort by frequency descending and value ascending so equal numbers stay together and frequent ones come first. Write the first half to even slots and the rest to odd slots.
>
> The mode occupies every other even index and never sits next to itself.

First, we use a hash table or array $\textit{cnt}$ to count the number of occurrences of each number in the array $\textit{barcodes}$. Then, we sort the numbers in $\textit{barcodes}$ according to their occurrence times in $\textit{cnt}$ from large to small. If the occurrence times are the same, we sort them from small to large (to ensure the same numbers are adjacent).

Next, we create an answer array $\textit{ans}$ of length $n$. We traverse the sorted $\textit{barcodes}$, and sequentially fill the elements into the even index positions $0, 2, 4, \cdots$ of the answer array. Then, we fill the remaining elements into the odd index positions $1, 3, 5, \cdots$ of the answer array.

The time complexity is $O(n \log n)$, and the space complexity is $O(M)$, where $n$ and $M$ are the length of the array $\textit{barcodes}$ and the maximum value in the array $\textit{barcodes}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 barcodes"]) --> A["统计各条形码出现频次 cnt[x]"]
    A --> B["按频次降序、数值升序重排元素"]
    B --> C["将前半部分高频元素依次填入偶数下标"]
    C --> D["将后半部分元素依次填入奇数下标"]
    D --> Z(["返回结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1054 Distant Barcodes.js](./1054%20Distant%20Barcodes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/distant-barcodes/description/
 */

/**
 * @param {number[]} barcodes
 * @return {number[]}
 */
function rearrangeBarcodes(barcodes) {
    const mx = Math.max(...barcodes);
    const cnt = Array(mx + 1).fill(0);
    for (const x of barcodes){
        ++cnt[x];
    }
    barcodes.sort((a, b)=>cnt[a] === cnt[b] ? a - b : cnt[b] - cnt[a]);
    const n = barcodes.length;
    const ans = Array(n);
    for(let k = 0, j = 0; k < 2; ++k){
        for(let i = k; i < n; i += 2, ++j){
            ans[i] = barcodes[j];
        }
    }
    return ans;
}
```

### Go

> 源码：[1054 Distant Barcodes.go](./1054%20Distant%20Barcodes.go)

```go
// @desc see:https://leetcode.com/problems/distant-barcodes/description/

func rearrangeBarcodes(barcodes []int) []int {
	mx := slices.Max(barcodes)
	cnt := make([]int, mx+1)
	for _, x := range barcodes {
		cnt[x]++
	}
	sort.Slice(barcodes, func(i, j int) bool {
		a, b := barcodes[i], barcodes[j]
		if cnt[a] == cnt[b] {
			return a < b
		}
		return cnt[a] > cnt[b]
	})
	n := len(barcodes)
	ans := make([]int, n)
	for k, j := 0, 0; k < 2; k++ {
		for i := k; i < n; i, j = i+2, j+1 {
			ans[i] = barcodes[j]
		}
	}
	return ans
}
```

### Rust

> 源码：[1054 Distant Barcodes.rs](./1054%20Distant%20Barcodes.rs)

```rust
// @desc see:https://leetcode.com/problems/distant-barcodes/description/

use std::collections::HashMap;

impl Solution {
    pub fn rearrange_barcodes(arr: Vec<i32>) -> Vec<i32> {
        let mut counts = HashMap::new();

        for &num in &arr {
            counts.entry(num).and_modify(|count| *count += 1).or_insert(1_u32);
        }

        let mut counts = counts.into_iter().collect::<Vec<_>>();

        let i = counts
            .iter()
            .enumerate()
            .max_by_key(|(_, (_, count))| *count)
            .unwrap()
            .0;

        counts.swap(0, i);

        let mut iter = counts
            .into_iter()
            .flat_map(|(value, count)| (0..count).map(move |_| value));

        let mut arr = arr;

        for target in arr.iter_mut().step_by(2) {
            *target = iter.next().unwrap();
        }

        for target in arr[1..].iter_mut().step_by(2) {
            *target = iter.next().unwrap();
        }

        arr
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1054](https://leetcode.cn/problems/distant-barcodes/description/) · [LeetCode #1054](https://leetcode.com/problems/distant-barcodes/description/)。
