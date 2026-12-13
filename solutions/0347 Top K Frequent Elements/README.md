# [347. 前 K 个高频元素 (Top K Frequent Elements)](https://leetcode.cn/problems/top-k-frequent-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`分治`、`桶排序`、`计数`、`快速选择`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/top-k-frequent-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/top-k-frequent-elements/description/) | 源码：[JavaScript](./347%20Top%20K%20Frequent%20Elements.js) · [Go](./347%20Top%20K%20Frequent%20Elements.go) · [Rust](./347%20Top%20K%20Frequent%20Elements.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code> ，请你返回其中出现频率前 <code>k</code> 高的元素。你可以按 <strong>任意顺序</strong> 返回答案。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,1,1,2,2,3], k = 2</span></p>

<p><strong>输出：</strong><span class="example-io">[1,2]</span></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>[1]</span></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,1,2,1,2,3,1,3,2], k = 2</span></p>

<p><strong>输出：</strong><span class="example-io">[1,2]</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>4</sup>&nbsp;&lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>k</code> 的取值范围是 <code>[1, 数组中不相同的元素的个数]</code></li>
	<li>题目数据保证答案唯一，换句话说，数组中前 <code>k</code> 个高频元素的集合是唯一的</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你所设计算法的时间复杂度 <strong>必须</strong> 优于 <code>O(n log n)</code> ，其中 <code>n</code><em>&nbsp;</em>是数组大小。</p>

## 解题思路（中文）

### 方法一：哈希表 + 优先队列（小根堆）

> **思考**
>
> 前 $k$ 个高频元素。全排序为 $O(n \log n)$。只需前 $k$，用频次堆或选择即可。
>
> 先计数，再取频次最高的 $k$ 个。Python 中 `Counter.most_common(k)` 即小根堆/堆选择，时间 $O(n \log k)$。

我们可以使用一个哈希表 $\textit{cnt}$ 统计每个元素出现的次数，然后使用一个小根堆（优先队列）来保存前 $k$ 个高频元素。

我们首先遍历一遍数组，统计每个元素出现的次数，然后遍历哈希表，将元素和出现次数存入小根堆中。如果小根堆的大小超过了 $k$，我们就将堆顶元素弹出，保证堆的大小始终为 $k$。

最后，我们将小根堆中的元素依次弹出，放入结果数组中即可。

时间复杂度 $O(n \log k)$，空间复杂度 $O(k)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Priority Queue (Min Heap)

> **Thinking**
>
> The $k$ most frequent values. Full sort is $O(n \log n)$. Only the top $k$ frequencies matter.
>
> Count, then select the $k$ largest frequencies. `Counter.most_common(k)` is a heap selection in $O(n \log k)$.

We can use a hash table $\textit{cnt}$ to count the occurrence of each element, and then use a min heap (priority queue) to store the top $k$ frequent elements.

First, we traverse the array once to count the occurrence of each element. Then, we iterate through the hash table, storing each element and its count into the min heap. If the size of the min heap exceeds $k$, we pop the top element of the heap to ensure the heap size is always $k$.

Finally, we pop the elements from the min heap one by one and place them into the result array.

The time complexity is $O(n \log k)$, and the space complexity is $O(k)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与 k"]) --> A["用哈希表 count 统计每个数字的出现频次"]
    A --> B["建立长度为 n+1 的频次桶 buckets"]
    B --> C["将每个数字放入对应下标 buckets[freq] 中"]
    C --> D["从高频桶向低频桶倒序扫描收集数字"]
    D --> E{"结果数达到 k?"}
    E -->|"否"| D
    E -->|"是"| Z(["返回前 k 个高频元素"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[347 Top K Frequent Elements.js](./347%20Top%20K%20Frequent%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/top-k-frequent-elements/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var topKFrequent = function (nums, k) {
  const count = new Map();
  for (const num of nums) count.set(num, (count.get(num) || 0) + 1);
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [num, freq] of count) buckets[freq].push(num);
  const result = [];
  for (let freq = buckets.length - 1; freq > 0 && result.length < k; freq--) result.push(...buckets[freq]);
  return result.slice(0, k);
};
```

### Go

> 源码：[347 Top K Frequent Elements.go](./347%20Top%20K%20Frequent%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/top-k-frequent-elements/description/

func topKFrequent(nums []int, k int) []int {
	cnt := map[int]int{}
	for _, x := range nums {
		cnt[x]++
	}
	pq := hp{}
	for x, c := range cnt {
		heap.Push(&pq, pair{x, c})
		if pq.Len() > k {
			heap.Pop(&pq)
		}
	}
	ans := make([]int, k)
	for i := 0; i < k; i++ {
		ans[i] = heap.Pop(&pq).(pair).v
	}
	return ans
}

type pair struct{ v, cnt int }
type hp []pair

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].cnt < h[j].cnt }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(pair)) }
func (h *hp) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[347 Top K Frequent Elements.rs](./347%20Top%20K%20Frequent%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/top-k-frequent-elements/description/

use std::cmp::Reverse;
use std::collections::{BinaryHeap, HashMap};

impl Solution {
    pub fn top_k_frequent(nums: Vec<i32>, k: i32) -> Vec<i32> {
        let mut cnt = HashMap::new();
        for x in nums {
            *cnt.entry(x).or_insert(0) += 1;
        }
        let mut pq = BinaryHeap::with_capacity(k as usize);
        for (&x, &c) in cnt.iter() {
            pq.push(Reverse((c, x)));
            if pq.len() > k as usize {
                pq.pop();
            }
        }
        pq.into_iter().map(|Reverse((_, x))| x).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #347](https://leetcode.cn/problems/top-k-frequent-elements/description/) · [LeetCode #347](https://leetcode.com/problems/top-k-frequent-elements/description/)。
