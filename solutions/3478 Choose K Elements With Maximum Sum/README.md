# [3478. 选出和最大的 K 个元素 (Choose K Elements With Maximum Sum)](https://leetcode.cn/problems/choose-k-elements-with-maximum-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/choose-k-elements-with-maximum-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/choose-k-elements-with-maximum-sum/description/) | 源码：[JavaScript](./3478%20Choose%20K%20Elements%20With%20Maximum%20Sum.js) · [Go](./3478%20Choose%20K%20Elements%20With%20Maximum%20Sum.go) · [Rust](./3478%20Choose%20K%20Elements%20With%20Maximum%20Sum.rs)

## 题目描述

<p>给你两个整数数组，<code>nums1</code> 和 <code>nums2</code>，长度均为 <code>n</code>，以及一个正整数 <code>k</code> 。</p>

<p>对从 <code>0</code> 到 <code>n - 1</code> 每个下标 <code>i</code> ，执行下述操作：</p>

<ul>
	<li>找出所有满足 <code>nums1[j]</code> 小于 <code>nums1[i]</code> 的下标 <code>j</code> 。</li>
	<li>从这些下标对应的 <code>nums2[j]</code> 中选出 <strong>至多</strong> <code>k</code> 个，并 <strong>最大化</strong> 这些值的总和作为结果。</li>
</ul>

<p>返回一个长度为 <code>n</code> 的数组 <code>answer</code> ，其中 <code>answer[i]</code> 表示对应下标 <code>i</code> 的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums1 = [4,2,1,5,3], nums2 = [10,20,30,40,50], k = 2</span></p>

<p><strong>输出：</strong><span class="example-io">[80,30,0,80,50]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>对于 <code>i = 0</code> ：满足 <code>nums1[j] &lt; nums1[0]</code> 的下标为 <code>[1, 2, 4]</code> ，选出其中值最大的两个，结果为 <code>50 + 30 = 80</code> 。</li>
	<li>对于 <code>i = 1</code> ：满足 <code>nums1[j] &lt; nums1[1]</code> 的下标为 <code>[2]</code> ，只能选择这个值，结果为 <code>30</code> 。</li>
	<li>对于 <code>i = 2</code> ：不存在满足 <code>nums1[j] &lt; nums1[2]</code> 的下标，结果为 <code>0</code> 。</li>
	<li>对于 <code>i = 3</code> ：满足 <code>nums1[j] &lt; nums1[3]</code> 的下标为 <code>[0, 1, 2, 4]</code> ，选出其中值最大的两个，结果为 <code>50 + 30 = 80</code> 。</li>
	<li>对于 <code>i = 4</code> ：满足 <code>nums1[j] &lt; nums1[4]</code> 的下标为 <code>[1, 2]</code> ，选出其中值最大的两个，结果为 <code>30 + 20 = 50</code> 。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums1 = [2,2,2,2], nums2 = [3,1,2,3], k = 1</span></p>

<p><strong>输出：</strong><span class="example-io">[0,0,0,0]</span></p>

<p><strong>解释：</strong>由于 <code>nums1</code> 中的所有元素相等，不存在满足条件 <code>nums1[j] &lt; nums1[i]</code>，所有位置的结果都是 0 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums1.length == nums2.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums1[i], nums2[i] &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 优先队列（小根堆）

> **思考**
>
> 对每个下标 $i$，在 $\textit{nums1}[j]<\textit{nums1}[i]$ 的下标中选至多 $k$ 个 $\textit{nums2}[j]$ 求最大和。 $n\le 10^5$，不能对每个 $i$ 单独筛选。
>
> 按 $\textit{nums1}$ 排序后，可用的 $j$ 只增不减，适合用大小为 $k$ 的小根堆维护当前最大 $k$ 元之和。
>
> 指针 $j$ 把所有严格更小的 $\textit{nums1}$ 对应的 $\textit{nums2}$ 入堆，堆溢出则减去堆顶。当前堆和写入该 $i$ 的答案。

我们可以将数组 $\textit{nums1}$ 转换成一个数组 $\textit{arr}$，其中每个元素是一个二元组 $(x, i)$，表示 $\textit{nums1}[i]$ 的值为 $x$。然后对数组 $\textit{arr}$ 按照 $x$ 进行升序排序。

我们使用一个小根堆 $pq$ 来维护数组 $\textit{nums2}$ 中的元素，初始时 $pq$ 为空。用一个变量 $s$ 来记录 $pq$ 中的元素之和。另外，我们用一个指针 $j$ 来维护当前需要添加到 $pq$ 中的元素在数组 $\textit{arr}$ 中的位置。

我们遍历数组 $\textit{arr}$，对于第 $h$ 个元素 $(x, i)$，我们将所有满足 $j < h$ 并且 $\textit{arr}[j][0] < x$ 的元素 $\textit{nums2}[\textit{arr}[j][1]]$ 添加到 $pq$ 中，并将这些元素的和加到 $s$ 中。如果 $pq$ 的大小超过了 $k$，我们将 $pq$ 中的最小元素弹出，并将其从 $s$ 中减去。然后，我们更新 $\textit{ans}[i]$ 的值为 $s$。

遍历结束后，返回答案数组 $\textit{ans}$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Sorting + Priority Queue (Min-Heap)

> **Thinking**
>
> For each $i$ we pick at most $k$ values $\textit{nums2}[j]$ among indices with $\textit{nums1}[j]<\textit{nums1}[i]$. $n\le 10^5$ forbids a fresh filter per $i$.
>
> After sorting by $\textit{nums1}$, the eligible $j$ only grow, so a min-heap of size $k$ can keep the current top-$k$ sum.
>
> Pointer $j$ pushes $\textit{nums2}$ of strictly smaller $\textit{nums1}$ keys; overflow pops the heap minimum. The heap sum is the answer at that $i$.

We can convert the array $\textit{nums1}$ into an array $\textit{arr}$, where each element is a tuple $(x, i)$, representing the value $x$ at index $i$ in $\textit{nums1}$. Then, we sort the array $\textit{arr}$ in ascending order by $x$.

We use a min-heap $pq$ to maintain the elements from the array $\textit{nums2}$. Initially, $pq$ is empty. We use a variable $s$ to record the sum of the elements in $pq$. Additionally, we use a pointer $j$ to maintain the current position in the array $\textit{arr}$ that needs to be added to $pq$.

We traverse the array $\textit{arr}$. For the $h$-th element $(x, i)$, we add all elements $\textit{nums2}[\textit{arr}[j][1]]$ to $pq$ that satisfy $j < h$ and $\textit{arr}[j][0] < x$, and add these elements to $s$. If the size of $pq$ exceeds $k$, we pop the smallest element from $pq$ and subtract it from $s$. Then, we update the value of $\textit{ans}[i]$ to $s$.

After traversing, we return the answer array $\textit{ans}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1、nums2 与 k"]) --> A["按 nums1 升序排序并保留原下标，建小根堆"]
    A --> B["指针 j 将所有 nums1[j] 小于 nums1[i] 的 nums2[j] 入堆"]
    B --> C{"堆大小 大于 k?"}
    C -->|"是"| D["弹出堆顶并从堆和 s 中减去"]
    C -->|"否"| E["将当前堆和 s 写入对应原下标答案"]
    D --> C
    E --> B
    B -->|"处理完成"| Z(["返回结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3478 Choose K Elements With Maximum Sum.js](./3478%20Choose%20K%20Elements%20With%20Maximum%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/choose-k-elements-with-maximum-sum/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number[]}
 */
function findMaxSum(nums1, nums2, k) {
    const n = nums1.length;
    const arr = nums1.map((x, i)=>[
            x,
            i
        ]).sort((a, b)=>a[0] - b[0]);
    const pq = new _PQ((a, b) => a - b);
    let [s, j] = [
        0,
        0
    ];
    const ans = Array(k).fill(0);
    for(let h = 0; h < n; ++h){
        const [x, i] = arr[h];
        while(j < h && arr[j][0] < x){
            const y = nums2[arr[j++][1]];
            pq.enqueue(y);
            s += y;
            if (pq.size() > k) {
                s -= pq.dequeue();
            }
        }
        ans[i] = s;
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

> 源码：[3478 Choose K Elements With Maximum Sum.go](./3478%20Choose%20K%20Elements%20With%20Maximum%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/choose-k-elements-with-maximum-sum/description/

func findMaxSum(nums1 []int, nums2 []int, k int) []int64 {
	n := len(nums1)
	arr := make([][2]int, n)
	for i, x := range nums1 {
		arr[i] = [2]int{x, i}
	}
	ans := make([]int64, n)
	sort.Slice(arr, func(i, j int) bool { return arr[i][0] < arr[j][0] })
	pq := hp{}
	var s int64
	j := 0
	for h, e := range arr {
		x, i := e[0], e[1]
		for j < h && arr[j][0] < x {
			y := nums2[arr[j][1]]
			heap.Push(&pq, y)
			s += int64(y)
			if pq.Len() > k {
				s -= int64(heap.Pop(&pq).(int))
			}
			j++
		}
		ans[i] = s
	}
	return ans
}

type hp struct{ sort.IntSlice }

func (h hp) Less(i, j int) bool { return h.IntSlice[i] < h.IntSlice[j] }
func (h *hp) Push(v any)        { h.IntSlice = append(h.IntSlice, v.(int)) }
func (h *hp) Pop() any {
	a := h.IntSlice
	v := a[len(a)-1]
	h.IntSlice = a[:len(a)-1]
	return v
}
```

### Rust

> 源码：[3478 Choose K Elements With Maximum Sum.rs](./3478%20Choose%20K%20Elements%20With%20Maximum%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/choose-k-elements-with-maximum-sum/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;

impl Solution {
    pub fn find_max_sum(nums1: Vec<i32>, nums2: Vec<i32>, k: i32) -> Vec<i64> {
        let n = nums1.len();
        let k = k as usize;
        let mut arr: Vec<(i32, usize)> = nums1.iter().enumerate().map(|(i, &x)| (x, i)).collect();
        arr.sort_unstable_by_key(|&(x, _)| x);

        let mut ans = vec![0i64; n];
        let mut pq: BinaryHeap<Reverse<i32>> = BinaryHeap::new();
        let mut s = 0i64;
        let mut j = 0usize;

        for (h, &(x, i)) in arr.iter().enumerate() {
            while j < h && arr[j].0 < x {
                let y = nums2[arr[j].1];
                pq.push(Reverse(y));
                s += y as i64;
                if pq.len() > k {
                    s -= pq.pop().unwrap().0 as i64;
                }
                j += 1;
            }
            ans[i] = s;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3478](https://leetcode.cn/problems/choose-k-elements-with-maximum-sum/description/) · [LeetCode #3478](https://leetcode.com/problems/choose-k-elements-with-maximum-sum/description/)。
