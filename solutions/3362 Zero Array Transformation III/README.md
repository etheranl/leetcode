# [3362. 零数组变换 III (Zero Array Transformation III)](https://leetcode.cn/problems/zero-array-transformation-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`前缀和`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/zero-array-transformation-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/zero-array-transformation-iii/description/) | 源码：[JavaScript](./3362%20Zero%20Array%20Transformation%20III.js) · [Go](./3362%20Zero%20Array%20Transformation%20III.go) · [Rust](./3362%20Zero%20Array%20Transformation%20III.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>nums</code>&nbsp;和一个二维数组&nbsp;<code>queries</code>&nbsp;，其中&nbsp;<code>queries[i] = [l<sub>i</sub>, r<sub>i</sub>]</code>&nbsp;。</p>

<p>每一个&nbsp;<code>queries[i]</code>&nbsp;表示对于 <code>nums</code>&nbsp;的以下操作：</p>

<ul>
	<li>将 <code>nums</code>&nbsp;中下标在范围&nbsp;<code>[l<sub>i</sub>, r<sub>i</sub>]</code>&nbsp;之间的每一个元素 <strong>最多</strong> 减少<strong>&nbsp;</strong>1 。</li>
	<li>坐标范围内每一个元素减少的值相互 <strong>独立</strong>&nbsp;。</li>
</ul>

<p><strong>零数组</strong>&nbsp;指的是一个数组里所有元素都等于 0 。</p>

<p>请你返回 <strong>最多</strong> 可以从 <code>queries</code>&nbsp;中删除多少个元素，使得&nbsp;<code>queries</code>&nbsp;中剩下的元素仍然能将&nbsp;<code>nums</code>&nbsp;变为一个 <strong>零数组</strong>&nbsp;。如果无法将 <code>nums</code>&nbsp;变为一个 <strong>零数组</strong>&nbsp;，返回 -1 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,0,2], queries = [[0,2],[0,2],[1,1]]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><b>解释：</b></p>

<p>删除&nbsp;<code>queries[2]</code>&nbsp;后，<code>nums</code>&nbsp;仍然可以变为零数组。</p>

<ul>
	<li>对于&nbsp;<code>queries[0]</code>&nbsp;，将&nbsp;<code>nums[0]</code> 和&nbsp;<code>nums[2]</code>&nbsp;减少 1 ，将&nbsp;<code>nums[1]</code> 减少 0 。</li>
	<li>对于&nbsp;<code>queries[1]</code>&nbsp;，将&nbsp;<code>nums[0]</code> 和&nbsp;<code>nums[2]</code>&nbsp;减少&nbsp;1 ，将&nbsp;<code>nums[1]</code>&nbsp;减少&nbsp;0 。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,1,1,1], queries = [[1,3],[0,2],[1,3],[1,2]]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><b>解释：</b></p>

<p>可以删除&nbsp;<code>queries[2]</code> 和&nbsp;<code>queries[3]</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3,4], queries = [[0,3]]</span></p>

<p><span class="example-io"><b>输出：</b>-1</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code>&nbsp;无法通过 <code>queries</code>&nbsp;变成零数组。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length == 2</code></li>
	<li><code>0 &lt;= l<sub>i</sub> &lt;= r<sub>i</sub> &lt; nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 差分数组 + 优先队列

> **思考**
>
> 与前两题不同，询问可任选子集，目标是尽量少用（即多剩）。每位 $i$ 需要至少 $\textit{nums}[i]$ 次覆盖，否则无解。
>
> 按左端排序后扫描 $i$：把已开始的区间右端丢进最大堆。仅当当前覆盖不足时，才取出仍覆盖 $i$ 的最晚结束区间。
>
> 最晚结束的区间对后续更有用，因此贪心保留它们到不得不取之时。差分数组在 $r+1$ 处回退覆盖。堆中剩余即为未使用的询问数。

我们希望尽可能多地「移除」区间查询，但又要保证对每个位置 $i$ 来说，被选中、覆盖到它的查询次数 $s(i)$ 至少达到原数组值 $\textit{nums}[i]$，这样才能把该位置的值“减”到 0 或以下。如果对于某个位置 $i$ 无法满足 $s(i)\ge\textit{nums}[i]$，就说明再多选任何查询都不可能让该位置归零，返回 $-1$。

为了做到这一点，我们按查询区间的左端点从小到大遍历，并维护：

1. **差分数组** `d`：用于记录当前已应用的查询在何处分界——当我们在区间 $[l,r]$ 上“应用”一次查询时，立刻在差分数组位置 `d[l] += 1`，并在 `d[r+1] -= 1`，这样在遍历到下标 $i$ 时累加前缀和就能知道有多少次查询覆盖了 $i$。
2. **最大堆** `pq`：存放当前「候选」区间查询的右端点（取负数以便 Python 最小堆模拟最大堆）。为什么选「最晚结束」的区间？因为它能覆盖更远的位置，我们的贪心策略是：**在每个 $i$ 处，只在必要时才摘取堆顶最长的区间来增加一次覆盖**，这样能为后续位置保留更多可用的区间。

具体步骤如下：

1. 先对 `queries` 按左端点 `l` 升序排序；
2. 初始化差分数组 `d` 长度为 `n+1`（用来处理 `r+1` 处的减操作），以及当前覆盖次数 `s=0`、堆指针 `j=0`；
3. 从 $i=0$ 遍历到 $n-1$：
    - 先把 `d[i]` 累加到 `s`，即时更新已有的覆盖次数；
    - 将所有左端点 $\le i$ 的查询 $[l,r]$ 压入最大堆 `pq`（存 `-r`），并推进 `j`；
    - 当当前覆盖次数 `s` 小于所需值 `nums[i]`，且堆不空且堆顶区间仍能覆盖 $i$（即 $-pq[0]\ge i$）时：
        1. 弹出堆顶（最长的区间），等价于“应用”这次查询；
        2. 令 `s += 1` 并在 `d[r+1] -= 1`（使得在跨过 `r` 后覆盖次数自动回退）；

    - 重复上述步骤，直到 $s\ge\textit{nums}[i]$ 或无法再选区间；
    - 若此时 `s<nums[i]`，说明无法将位置 $i$ 归零，直接返回 $-1$。

4. 全部遍历完毕后，剩在堆里的区间都是「未被弹出」的，也就是真正被**保留**（即未被用来完成“归零”任务）的查询。堆大小即为答案。

时间复杂度 $O(n + m \log m)$，空间复杂度 $O(n + m)$。其中 $n$ 是数组的长度，而 $m$ 是查询的个数。

## Solution Explanation (English)

### Solution 1: Greedy + Difference Array + Priority Queue

> **Thinking**
>
> Unlike the first two problems, we may pick any subset of queries and want as many unused as possible. Index $i$ needs at least $\textit{nums}[i]$ coverings.
>
> Sort by left end and scan $i$, pushing started right ends into a max-heap. Only when coverage is short do we take the latest-ending interval that still covers $i$.
>
> Late endings help later indices, so we keep them until they are necessary. A difference array drops coverage at $r+1$. Whatever remains in the heap is unused.

We want to "remove" as many interval queries as possible, while ensuring that for each position $i$, the number of selected queries covering it, $s(i)$, is at least the original array value $\textit{nums}[i]$, so that the value at that position can be reduced to 0 or below. If for some position $i$ we cannot satisfy $s(i) \ge \textit{nums}[i]$, it means that no matter how many more queries we select, it is impossible to make that position zero, so we return $-1$.

To achieve this, we traverse the queries in order of their left endpoints and maintain:

1. **Difference array** `d`: Used to record where the currently applied queries take effect—when we "apply" a query on the interval $[l, r]$, we immediately do `d[l] += 1` and `d[r+1] -= 1`. This way, when traversing to index $i$, the prefix sum tells us how many queries cover $i$.
2. **Max heap** `pq`: Stores the right endpoints of the current "candidate" interval queries (store as negative numbers to simulate a max heap in Python's min heap). Why choose the "latest ending" interval? Because it can cover farther positions. Our greedy strategy is: **at each $i$, only pick the longest interval from the heap when necessary to increase coverage**, so that more intervals are available for subsequent positions.

The specific steps are as follows:

1. Sort `queries` by the left endpoint `l` in ascending order;
2. Initialize the difference array `d` with length `n+1` (to handle the decrement at `r+1`), and set the current coverage count `s=0`, heap pointer `j=0`;
3. For $i=0$ to $n-1$:
    - First, add `d[i]` to `s` to update the current coverage count;
    - Push all queries $[l, r]$ with left endpoint $\le i$ into the max heap `pq` (store `-r`), and advance `j`;
    - While the current coverage `s` is less than the required value `nums[i]`, and the heap is not empty, and the top interval in the heap still covers $i$ (i.e., $-pq[0] \ge i$):
        1. Pop the top of the heap (the longest interval), which is equivalent to "applying" this query;
        2. Increment `s` by 1 and do `d[r+1] -= 1` (so that after passing $r$, the coverage count automatically decreases);

    - Repeat the above steps until $s \ge \textit{nums}[i]$ or no more intervals can be selected;
    - If at this point `s < nums[i]`, it means it is impossible to make position $i$ zero, so return $-1$.

4. After traversing all positions, the intervals remaining in the heap are those that were **not popped**, i.e., the queries that are truly **retained** (not used for the "zeroing" task). The heap size is the answer.

The time complexity is $O(n + m \log m)$, and the space complexity is $O(n + m)$, where $n$ is the length of the array and $m$ is the number of queries.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 queries"]) --> A["询问按左端点升序排序，初始化差分 d"]
    A --> B["遍历位置 i，累加差分得到当前覆盖 s"]
    B --> C["将左端 ≤ i 的询问右端入最大堆"]
    C --> D{"s 小于 nums[i]?"}
    D -->|"是"| E["弹出最大堆顶 r 并在 d[r+1] 减 1"]
    E --> F{"堆空或 r 小于 i?"}
    F -->|"是"| G(["无解返回 -1"])
    F -->|"否"| D
    D -->|"否"| Z(["返回堆中剩余可用询问数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3362 Zero Array Transformation III.js](./3362%20Zero%20Array%20Transformation%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/zero-array-transformation-iii/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number}
 */
function maxRemoval(nums, queries) {
    queries.sort((a, b)=>a[0] - b[0]);
    const pq = new _PQ((a, b) => b - a);
    const n = nums.length;
    const d = Array(n + 1).fill(0);
    let [s, j] = [
        0,
        0
    ];
    for(let i = 0; i < n; i++){
        s += d[i];
        while(j < queries.length && queries[j][0] <= i){
            pq.enqueue(queries[j][1]);
            j++;
        }
        while(s < nums[i] && !pq.isEmpty() && pq.front() >= i){
            s++;
            d[pq.dequeue() + 1]--;
        }
        if (s < nums[i]) {
            return -1;
        }
    }
    return pq.size();
}

class _PQ {
  constructor(cmp) {
    this._h = [];
    this._c = typeof cmp === 'function' ? cmp : (cmp && cmp.compare) ? cmp.compare : (a, b) => a - b;
  }
  size() { return this._h.length; }
  isEmpty() { return this._h.length === 0; }
  front() { return this._h[0]; }
  back() { return this._h[this._h.length - 1]; }
  clear() { this._h.length = 0; }
  toArray() { return this._h.slice(); }
  push(v) { return this.enqueue(v); }
  pop() { return this.dequeue(); }
  enqueue(v) {
    const h = this._h, c = this._c;
    let i = h.push(v) - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (c(h[i], h[p]) >= 0) break;
      [h[i], h[p]] = [h[p], h[i]];
      i = p;
    }
    return this;
  }
  dequeue() {
    const h = this._h, c = this._c;
    if (!h.length) return undefined;
    const top = h[0], last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = i * 2 + 1, r = l + 1;
        let b = i;
        if (l < h.length && c(h[l], h[b]) < 0) b = l;
        if (r < h.length && c(h[r], h[b]) < 0) b = r;
        if (b === i) break;
        [h[i], h[b]] = [h[b], h[i]];
        i = b;
      }
    }
    return top;
  }
}
```

### Go

> 源码：[3362 Zero Array Transformation III.go](./3362%20Zero%20Array%20Transformation%20III.go)

```go
// @desc see:https://leetcode.com/problems/zero-array-transformation-iii/description/

func maxRemoval(nums []int, queries [][]int) int {
	sort.Slice(queries, func(i, j int) bool {
		return queries[i][0] < queries[j][0]
	})

	var h hp
	heap.Init(&h)

	n := len(nums)
	d := make([]int, n+1)
	s, j := 0, 0

	for i := 0; i < n; i++ {
		s += d[i]
		for j < len(queries) && queries[j][0] <= i {
			heap.Push(&h, queries[j][1])
			j++
		}
		for s < nums[i] && h.Len() > 0 && h.IntSlice[0] >= i {
			s++
			end := heap.Pop(&h).(int)
			if end+1 < len(d) {
				d[end+1]--
			}
		}
		if s < nums[i] {
			return -1
		}
	}

	return h.Len()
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

> 源码：[3362 Zero Array Transformation III.rs](./3362%20Zero%20Array%20Transformation%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/zero-array-transformation-iii/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn max_removal(nums: Vec<i32>, mut queries: Vec<Vec<i32>>) -> i32 {
        queries.sort_unstable_by_key(|q| q[0]);
        let mut heap = BinaryHeap::new();
        let n = nums.len();
        let mut d = vec![0i32; n + 1];
        let mut s = 0i32;
        let mut j = 0usize;

        for i in 0..n {
            s += d[i];
            while j < queries.len() && queries[j][0] as usize <= i {
                heap.push(queries[j][1]);
                j += 1;
            }
            while s < nums[i] && heap.peek().is_some_and(|&end| end >= i as i32) {
                s += 1;
                let end = heap.pop().unwrap() as usize;
                if end + 1 < d.len() {
                    d[end + 1] -= 1;
                }
            }
            if s < nums[i] {
                return -1;
            }
        }
        heap.len() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3362](https://leetcode.cn/problems/zero-array-transformation-iii/description/) · [LeetCode #3362](https://leetcode.com/problems/zero-array-transformation-iii/description/)。
