# [3092. 最高频率的 ID (Most Frequent IDs)](https://leetcode.cn/problems/most-frequent-ids/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`有序集合`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/most-frequent-ids/description/) · [LeetCode 英文题面](https://leetcode.com/problems/most-frequent-ids/description/) | 源码：[JavaScript](./3092%20Most%20Frequent%20IDs.js) · [Go](./3092%20Most%20Frequent%20IDs.go) · [Rust](./3092%20Most%20Frequent%20IDs.rs)

## 题目描述

<p>你需要在一个集合里动态记录 ID 的出现频率。给你两个长度都为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code> 和&nbsp;<code>freq</code>&nbsp;，<code>nums</code>&nbsp;中每一个元素表示一个 ID ，对应的 <code>freq</code>&nbsp;中的元素表示这个 ID 在集合中此次操作后需要增加或者减少的数目。</p>

<ul>
	<li><strong>增加 ID 的数目：</strong>如果&nbsp;<code>freq[i]</code>&nbsp;是正数，那么&nbsp;<code>freq[i]</code>&nbsp;个 ID 为&nbsp;<code>nums[i]</code>&nbsp;的元素在第 <code>i</code>&nbsp;步操作后会添加到集合中。</li>
	<li><strong>减少 ID 的数目：</strong>如果&nbsp;<code>freq[i]</code>&nbsp;是负数，那么&nbsp;<code>-freq[i]</code>&nbsp;个 ID 为&nbsp;<code>nums[i]</code>&nbsp;的元素在第 <code>i</code>&nbsp;步操作后会从集合中删除。</li>
</ul>

<p>请你返回一个长度为 <code>n</code>&nbsp;的数组 <code>ans</code>&nbsp;，其中&nbsp;<code>ans[i]</code>&nbsp;表示第 <code>i</code>&nbsp;步操作后出现频率最高的 ID <strong>数目</strong>&nbsp;，如果在某次操作后集合为空，那么 <code>ans[i]</code>&nbsp;为 0 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,3,2,1], freq = [3,2,-3,1]</span></p>

<p><span class="example-io"><b>输出：</b>[3,3,2,2]</span></p>

<p><strong>解释：</strong></p>

<p>第 0 步操作后，有 3 个 ID 为 2 的元素，所以&nbsp;<code>ans[0] = 3</code>&nbsp;。<br />
第 1 步操作后，有 3 个 ID 为 2 的元素和 2 个 ID 为 3 的元素，所以&nbsp;<code>ans[1] = 3</code>&nbsp;。<br />
第 2 步操作后，有 2 个 ID 为 3 的元素，所以&nbsp;<code>ans[2] = 2</code>&nbsp;。<br />
第 3 步操作后，有 2 个 ID 为 3 的元素和 1 个 ID 为 1 的元素，所以&nbsp;<code>ans[3] = 2</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [5,5,3], freq = [2,-2,1]</span></p>

<p><span class="example-io"><b>输出：</b>[2,0,1]</span></p>

<p><strong>解释：</strong></p>

<p>第 0 步操作后，有 2 个 ID 为 5 的元素，所以&nbsp;<code>ans[0] = 2</code>&nbsp;。<br />
第 1 步操作后，集合中没有任何元素，所以&nbsp;<code>ans[1] = 0</code>&nbsp;。<br />
第 2 步操作后，有 1 个 ID 为 3 的元素，所以&nbsp;<code>ans[2] = 1</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length == freq.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= freq[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>freq[i] != 0</code></li>
	<li>输入保证任何操作后，集合中的元素出现次数不会为负数。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 优先队列（大根堆）

> **思考**
>
> 动态维护每个 ID 的次数，每次操作后输出当前最大次数。 $n \le 10^5$，不能每次扫描。
>
> 次数可增可减，堆无法直接改旧值。把过期次数记入懒删除表，堆顶若已过期则弹出。
>
> 哈希表存真实次数，另一表记某次次数被作废的个数；每次把新次数压入大根堆并清理堆顶。

我们用一个哈希表 $\textit{cnt}$ 来记录每个 ID 的出现次数，用一个哈希表 $\textit{lazy}$ 来记录每个次数需要被删除的个数。用一个优先队列 $pq$ 来维护出现次数的最大值。

每一次操作 $(x, f)$，我们需要更新 $x$ 的出现次数 $\textit{cnt}[x]$，这意味着 $\textit{cnt}[x]$ 在 $\textit{lazy}$ 中的值需要增加 $1$，表示该次数需要删除的个数增加 $1$。然后我们更新 $\textit{cnt}[x]$ 的值，将 $\textit{cnt}[x]$ 加上 $f$。然后我们更新后的 $\textit{cnt}[x]$ 的值加入优先队列 $pq$ 中。然后我们检查优先队列 $pq$ 的堆顶元素，如果 $\textit{lazy}$ 中对应的次数需要删除的个数大于 $0$，我们就将堆顶元素弹出。最后，我们判断优先队列是否为空，如果不为空，堆顶元素就是出现次数的最大值，我们将其加入答案数组中。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Priority Queue (Max Heap)

> **Thinking**
>
> Frequencies of IDs change online and we report the current maximum after each update. $n \le 10^5$, so a full scan each time is too slow.
>
> Counts both grow and shrink, so a heap cannot edit old entries. Stale counts go into a lazy-deletion map and are popped when they reach the top.
>
> One hash map stores live frequencies, another stores how often a count was retired; we push the new count onto a max-heap and clean the top.

We use a hash table $\textit{cnt}$ to record the occurrence times of each ID, a hash table $\textit{lazy}$ to record the number of times each occurrence needs to be deleted, and a priority queue $pq$ to maintain the maximum occurrence times.

For each operation $(x, f)$, we need to update the occurrence times $\textit{cnt}[x]$ of $x$, which means the value of $\textit{cnt}[x]$ in $\textit{lazy}$ needs to increase by $1$, indicating that the number of times this occurrence needs to be deleted increases by $1$. Then we update the value of $\textit{cnt}[x]$, adding $f$ to $\textit{cnt}[x]$. Then we add the updated value of $\textit{cnt}[x]$ to the priority queue $pq$. Then we check the top element of the priority queue $pq$. If the number of times the corresponding occurrence needs to be deleted in $\textit{lazy}$ is greater than $0$, we pop the top element. Finally, we judge whether the priority queue is empty. If it is not empty, the top element is the maximum occurrence times, and we add it to the answer array.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 freq 操作序列"]) --> A["初始化真实计数 cnt, 懒删除表 lazy 与大根堆"]
    A --> B["更新当前 ID 旧频次入 lazy 并更新 cnt[id]"]
    B --> C["将新频次压入大根堆 pq"]
    C --> D{"堆顶频次在 lazy 中?"}
    D -->|"是"| E["弹出堆顶并将 lazy 对应计数减 1"]
    E --> D
    D -->|"否"| F["记录当前堆顶为最大频率"]
    F --> Z(["返回每步最大频率数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3092 Most Frequent IDs.js](./3092%20Most%20Frequent%20IDs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/most-frequent-ids/description/
 */

class Heap {
  constructor(compare) {
    this.items = [];
    this.compare = compare;
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const items = this.items;
    let i = items.push(value) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(items[i], items[parent]) >= 0) break;
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }

  pop() {
    const items = this.items, top = items[0], last = items.pop();
    if (items.length) {
      items[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1, r = l + 1;
        let best = i;
        if (l < items.length && this.compare(items[l], items[best]) < 0) best = l;
        if (r < items.length && this.compare(items[r], items[best]) < 0) best = r;
        if (best === i) break;
        [items[i], items[best]] = [items[best], items[i]];
        i = best;
      }
    }
    return top;
  }
}
/**
 * @param {number[]} nums
 * @param {number[]} freq
 * @return {number[]}
 */
var mostFrequentIDs = function(nums, freq) {
  const n = nums.length;
  const cnt = new Map();
  const heap = new Heap((a, b) => b[0] - a[0]);
  const ans = new Array(n);

  for (let i = 0; i < n; i++) {
    const id = nums[i];
    const next = (cnt.get(id) || 0) + freq[i];
    cnt.set(id, next);
    if (next > 0) heap.push([next, id]);
    while (heap.size && cnt.get(heap.peek()[1]) !== heap.peek()[0]) {
      heap.pop();
    }
    ans[i] = heap.size ? heap.peek()[0] : 0;
  }
  return ans;
};
```

### Go

> 源码：[3092 Most Frequent IDs.go](./3092%20Most%20Frequent%20IDs.go)

```go
// @desc see:https://leetcode.com/problems/most-frequent-ids/description/

func mostFrequentIDs(nums []int, freq []int) []int64 {
	n := len(nums)
	cnt := map[int]int{}
	lazy := map[int]int{}
	ans := make([]int64, n)
	pq := hp{}
	heap.Init(&pq)
	for i, x := range nums {
		f := freq[i]
		lazy[cnt[x]]++
		cnt[x] += f
		heap.Push(&pq, cnt[x])
		for pq.Len() > 0 && lazy[pq.IntSlice[0]] > 0 {
			lazy[pq.IntSlice[0]]--
			heap.Pop(&pq)
		}
		if pq.Len() > 0 {
			ans[i] = int64(pq.IntSlice[0])
		}
	}
	return ans
}

type hp struct{ sort.IntSlice }

func (h hp) Less(i, j int) bool { return h.IntSlice[i] > h.IntSlice[j] }
func (h *hp) Push(v any)        { h.IntSlice = append(h.IntSlice, v.(int)) }
func (h *hp) Pop() any {
	a := h.IntSlice
	v := a[len(a)-1]
	h.IntSlice = a[:len(a)-1]
	return v
}
```

### Rust

> 源码：[3092 Most Frequent IDs.rs](./3092%20Most%20Frequent%20IDs.rs)

```rust
// @desc see:https://leetcode.com/problems/most-frequent-ids/description/

use std::collections::{BinaryHeap, HashMap};

impl Solution {
    pub fn most_frequent_i_ds(nums: Vec<i32>, freq: Vec<i32>) -> Vec<i64> {
        let n = nums.len();
        let mut cnt: HashMap<i32, i64> = HashMap::with_capacity(n);
        let mut pq: BinaryHeap<(i64, i32)> = BinaryHeap::new();
        let mut ans = vec![0i64; n];

        for (i, (&x, &f)) in nums.iter().zip(freq.iter()).enumerate() {
            let new_cnt = {
                let entry = cnt.entry(x).or_insert(0);
                *entry += f as i64;
                *entry
            };
            pq.push((new_cnt, x));
            while let Some(&(c, id)) = pq.peek() {
                if cnt.get(&id).copied().unwrap_or(0) != c {
                    pq.pop();
                } else {
                    ans[i] = c;
                    break;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3092](https://leetcode.cn/problems/most-frequent-ids/description/) · [LeetCode #3092](https://leetcode.com/problems/most-frequent-ids/description/)。
