# [3763. 带阈值约束的最大总和 (Maximum Total Sum with Threshold Constraints) 🔒](https://leetcode.cn/problems/maximum-total-sum-with-threshold-constraints/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-total-sum-with-threshold-constraints/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-total-sum-with-threshold-constraints/description/) | 源码：[JavaScript](./3763%20Maximum%20Total%20Sum%20with%20Threshold%20Constraints.js) · [Go](./3763%20Maximum%20Total%20Sum%20with%20Threshold%20Constraints.go) · [Rust](./3763%20Maximum%20Total%20Sum%20with%20Threshold%20Constraints.rs)

## 题目描述

<p>给定两个整数数组&nbsp;<code>nums</code> 和&nbsp;<code>threshold</code>，长度都是&nbsp;<code>n</code>。</p>

<p>从&nbsp;<code>step = 1</code>&nbsp;开始，重复执行下面操作：</p>

<ul>
	<li>找到一个 <strong>未使用</strong>&nbsp;的下标&nbsp;<code>i</code> 使得&nbsp;<code>threshold[i] &lt;= step</code>。
    <ul>
    	<li>如果没有这样的下标存在，流程结束。</li>
    </ul>
    </li>
    <li>将 <code>nums[i]</code> 加到你的累计总和中。</li>
    <li>将索引 <code>i</code> 标记为已使用，并将&nbsp;<code>step</code> 增加 1。</li>

</ul>

<p>返回通过选择索引来获得的 <strong>最大总和</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,10,4,2,1,6], threshold = [5,1,5,5,2,2]</span></p>

<p><span class="example-io"><b>输出：</b>17</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>在&nbsp;<code>step = 1</code>，由于&nbsp;<code>threshold[1] &lt;= step</code>，选择&nbsp;<code>i = 1</code>。总和变为 10。标记下标 1。</li>
	<li>在&nbsp;<code>step = 2</code>，由于&nbsp;<code>threshold[4] &lt;= step</code>，选择&nbsp;<code>i = 4</code>。总和变为 11。标记下标 4。</li>
	<li>在&nbsp;<code>step = 3</code>，由于&nbsp;<code>threshold[5] &lt;= step</code>，选择&nbsp;<code>i = 5</code>。总和变为 17。标记下标 5。</li>
	<li>在&nbsp;<code>step = 4</code>，我们不能选择下标 0，2 或 3 因为它们的阈值&nbsp;<code>&gt; 4</code>，所以我们结束流程。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [4,1,5,2,3], threshold = [3,3,2,3,3]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p>在&nbsp;<code>step = 1</code>&nbsp;时没有下标&nbsp;<code>i</code> 使得&nbsp;<code>threshold[i] &lt;= 1</code>，所以流程立刻结束。因此，总和为 0。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [2,6,10,13], threshold = [2,1,1,1]</span></p>

<p><span class="example-io"><b>输出：</b>31</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>在&nbsp;<code>step = 1</code>，由于&nbsp;<code>threshold[3] &lt;= step</code>，选择&nbsp;<code>i = 3</code>。总和变为 13。标记下标 3。</li>
	<li>在&nbsp;<code>step = 2</code>，由于&nbsp;<code>threshold[2] &lt;= step</code>，选择&nbsp;<code>i = 2</code>。总和变为 23。标记下标 2。</li>
	<li>在&nbsp;<code>step = 3</code>，由于&nbsp;<code>threshold[1] &lt;= step</code>，选择&nbsp;<code>i = 1</code>。总和变为 29。标记下标 1。</li>
	<li>在&nbsp;<code>step = 4</code>，由于&nbsp;<code>threshold[0] &lt;= step</code>，选择&nbsp;<code>i = 0</code>。总和变为 31。标记下标 0。</li>
	<li>在&nbsp;<code>step = 4</code>&nbsp;后所有下标都已经被选择，所以流程结束。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length == threshold.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= threshold[i] &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 每一步只能选阈值不超过当前步数的未使用下标，且希望选到的 $\textit{nums}[i]$ 尽量大。把下标按阈值排序，步数增加时把新解锁的数放入有序集合，每次取当前最大者；集合空则停止。

我们注意到，在每一个步骤中，我们都希望选择一个满足条件的数中最大的数加入总和中。因此，我们可以使用贪心的方法来解决这个问题。

我们首先将长度为 $n$ 的下标数组 $\textit{idx}$ 按照对应的阈值从小到大进行排序。然后，我们使用有序集合或优先队列（最大堆）来维护当前满足条件的数。在每一个步骤中，我们将所有阈值小于等于当前步骤数的数加入有序集合或优先队列中，然后选择其中最大的数加入总和中。如果此时有序集合或优先队列为空，说明没有满足条件的数，我们就结束过程。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Sorting

> **Thinking**
>
> At step $t$ we may pick an unused index whose threshold is at most $t$, and we want the largest $\textit{nums}[i]$. Sorting indices by threshold, we insert newly unlocked values into an ordered set as $t$ grows and always take the current maximum; an empty set ends the process.

We observe that at each step, we want to select the largest number among those that satisfy the condition to add to the total sum. Therefore, we can use a greedy approach to solve this problem.

We first sort an index array $\textit{idx}$ of length $n$ in ascending order by their corresponding thresholds. Then, we use a sorted set or priority queue (max heap) to maintain the numbers that currently satisfy the condition. At each step, we add all numbers whose thresholds are less than or equal to the current step number into the sorted set or priority queue, and then select the largest number among them to add to the total sum. If the sorted set or priority queue is empty at this point, it means there are no numbers that satisfy the condition, and we end the process.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 threshold"]) --> A["下标按 threshold 升序排序，建最大堆 pq"]
    A --> B["初始化步数 step=1 与指针 i=0"]
    B --> C["将 threshold[idx[i]] ≤ step 的元素全部入堆"]
    C --> D{"最大堆 pq 是否为空?"}
    D -->|"是"| Z(["返回累计最大总和 ans"])
    D -->|"否"| E["弹出堆顶最大值加入 ans，step 加 1"]
    E --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3763 Maximum Total Sum with Threshold Constraints.js](./3763%20Maximum%20Total%20Sum%20with%20Threshold%20Constraints.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-total-sum-with-threshold-constraints/description/
 */

function maxSum(nums, threshold) {
    const n = nums.length;
    const idx = Array.from({
        length: n
    }, (_, i)=>i).sort((a, b)=>threshold[a] - threshold[b]);
    const pq = new _PQ((a, b) => b - a);
    let ans = 0;
    for(let i = 0, step = 1;; ++step){
        while(i < n && threshold[idx[i]] <= step){
            pq.enqueue(nums[idx[i]]);
            ++i;
        }
        if (pq.isEmpty()) {
            break;
        }
        ans += pq.dequeue();
    }
    return ans;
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

> 源码：[3763 Maximum Total Sum with Threshold Constraints.go](./3763%20Maximum%20Total%20Sum%20with%20Threshold%20Constraints.go)

```go
// @desc see:https://leetcode.com/problems/maximum-total-sum-with-threshold-constraints/description/

func maxSum(nums []int, threshold []int) int64 {
	n := len(nums)
	idx := make([]int, n)
	for i := 0; i < n; i++ {
		idx[i] = i
	}
	sort.Slice(idx, func(a, b int) bool {
		return threshold[idx[a]] < threshold[idx[b]]
	})

	tree := redblacktree.NewWithIntComparator()
	var ans int64
	i := 0

	for step := 1; ; step++ {
		for i < n && threshold[idx[i]] <= step {
			val := nums[idx[i]]
			if cnt, found := tree.Get(val); found {
				tree.Put(val, cnt.(int)+1)
			} else {
				tree.Put(val, 1)
			}
			i++
		}
		if tree.Empty() {
			break
		}

		node := tree.Right()
		key := node.Key.(int)
		cnt := node.Value.(int)

		ans += int64(key)
		if cnt == 1 {
			tree.Remove(key)
		} else {
			tree.Put(key, cnt-1)
		}
	}

	return ans
}
```

### Rust

> 源码：[3763 Maximum Total Sum with Threshold Constraints.rs](./3763%20Maximum%20Total%20Sum%20with%20Threshold%20Constraints.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-total-sum-with-threshold-constraints/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn max_sum(nums: Vec<i32>, threshold: Vec<i32>) -> i64 {
        let n = nums.len();
        let mut idx: Vec<usize> = (0..n).collect();
        idx.sort_by_key(|&i| threshold[i]);

        let mut pq = BinaryHeap::new();
        let mut ans: i64 = 0;
        let mut i = 0;
        let mut step = 1;

        loop {
            while i < n && threshold[idx[i]] <= step {
                pq.push(nums[idx[i]]);
                i += 1;
            }
            match pq.pop() {
                Some(x) => {
                    ans += x as i64;
                    step += 1;
                }
                None => break,
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3763](https://leetcode.cn/problems/maximum-total-sum-with-threshold-constraints/description/) · [LeetCode #3763](https://leetcode.com/problems/maximum-total-sum-with-threshold-constraints/description/)。
