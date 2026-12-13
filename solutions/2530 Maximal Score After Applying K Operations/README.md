# [2530. 执行 K 次操作后的最大分数 (Maximal Score After Applying K Operations)](https://leetcode.cn/problems/maximal-score-after-applying-k-operations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximal-score-after-applying-k-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximal-score-after-applying-k-operations/description/) | 源码：[JavaScript](./2530%20Maximal%20Score%20After%20Applying%20K%20Operations.js) · [Go](./2530%20Maximal%20Score%20After%20Applying%20K%20Operations.go) · [Rust](./2530%20Maximal%20Score%20After%20Applying%20K%20Operations.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 和一个整数 <code>k</code> 。你的 <strong>起始分数</strong> 为 <code>0</code> 。</p>

<p>在一步 <strong>操作</strong> 中：</p>

<ol>
	<li>选出一个满足 <code>0 &lt;= i &lt; nums.length</code> 的下标 <code>i</code> ，</li>
	<li>将你的 <strong>分数</strong> 增加 <code>nums[i]</code> ，并且</li>
	<li>将 <code>nums[i]</code> 替换为 <code>ceil(nums[i] / 3)</code> 。</li>
</ol>

<p>返回在 <strong>恰好</strong> 执行 <code>k</code> 次操作后，你可能获得的最大分数。</p>

<p>向上取整函数 <code>ceil(val)</code> 的结果是大于或等于 <code>val</code> 的最小整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [10,10,10,10,10], k = 5
<strong>输出：</strong>50
<strong>解释：</strong>对数组中每个元素执行一次操作。最后分数是 10 + 10 + 10 + 10 + 10 = 50 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,10,3,3,3], k = 3
<strong>输出：</strong>17
<strong>解释：</strong>可以执行下述操作：
第 1 步操作：选中 i = 1 ，nums 变为 [1,<em><strong>4</strong></em>,3,3,3] 。分数增加 10 。
第 2 步操作：选中 i = 1 ，nums 变为 [1,<em><strong>2</strong></em>,3,3,3] 。分数增加 4 。
第 3 步操作：选中 i = 2 ，nums 变为 [1,2,<em><strong>1</strong></em>,3,3] 。分数增加 3 。
最后分数是 10 + 4 + 3 = 17 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length, k &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（大根堆）

> **思考**
>
> 每次把当前最大值 $v$ 加入分数并改成 $\lceil v/3\rceil$，重复 $k$ 次。若每次扫描数组找最大， $k$ 与 $n$ 达 $10^5$ 时为平方级。
>
> 大根堆始终给出当前最大者：弹出 $v$，累加后再把 $\lceil v/3\rceil$ 压回。Python 用相反数模拟大根堆，共 $k$ 次对数操作。

要使得分数最大化，我们需要在每一步操作中，选择元素值最大的元素进行操作。因此，我们可以使用优先队列（大根堆）来维护当前元素值最大的元素。

每次从优先队列中取出元素值最大的元素 $v$，将答案加上 $v$，并将 $v$ 替换为 $\lceil \frac{v}{3} \rceil$，加入优先队列。重复 $k$ 次后，将答案返回即可。

时间复杂度 $O(n + k \log n)$，空间复杂度 $O(n)$ 或 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Priority Queue (Max Heap)

> **Thinking**
>
> Each step adds the current maximum $v$ to the score and replaces it with $\lceil v/3\rceil$, for $k$ steps. Scanning for the max each time is quadratic when $k$ and $n$ reach $10^5$.
>
> A max-heap always yields the current largest: pop $v$, add it, and push $\lceil v/3\rceil$. Python stores negations. The loop is $k$ logarithmic operations.

To maximize the sum of scores, we need to select the element with the maximum value at each step. Therefore, we can use a priority queue (max heap) to maintain the element with the maximum value.

At each step, we take out the element with the maximum value $v$ from the priority queue, add $v$ to the answer, and replace $v$ with $\lceil \frac{v}{3} \rceil$, and then add it to the priority queue. After repeating this process $k$ times, we return the answer.

The time complexity is $O(n + k \log n)$, and the space complexity is $O(n)$ or $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与操作次数 k"]) --> A["将 nums 全部元素放入大根堆"]
    A --> B{"剩余操作次数 k 大于 0?"}
    B -->|"是"| C["弹出堆顶最大值 v 并累加至分数 ans"]
    C --> D["将 ceil(v / 3) 压回大根堆，k 减 1"]
    D --> B
    B -->|"否"| Z(["返回 K 次操作最大分数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2530 Maximal Score After Applying K Operations.js](./2530%20Maximal%20Score%20After%20Applying%20K%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximal-score-after-applying-k-operations/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maxKelements(nums, k) {
    const pq = new _PQ((a, b) => b - a);
    nums.forEach((num)=>pq.enqueue(num));
    let ans = 0;
    while(k > 0){
        const v = pq.dequeue();
        ans += v;
        pq.enqueue(Math.floor((v + 2) / 3));
        k--;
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

> 源码：[2530 Maximal Score After Applying K Operations.go](./2530%20Maximal%20Score%20After%20Applying%20K%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/maximal-score-after-applying-k-operations/description/

func maxKelements(nums []int, k int) (ans int64) {
	h := hp{nums}
	heap.Init(&h)
	for ; k > 0; k-- {
		ans += int64(h.IntSlice[0])
		h.IntSlice[0] = (h.IntSlice[0] + 2) / 3
		heap.Fix(&h, 0)
	}
	return
}

type hp struct{ sort.IntSlice }

func (h hp) Less(i, j int) bool { return h.IntSlice[i] > h.IntSlice[j] }
func (hp) Push(any)             {}
func (hp) Pop() (_ any)         { return }
```

### Rust

> 源码：[2530 Maximal Score After Applying K Operations.rs](./2530%20Maximal%20Score%20After%20Applying%20K%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/maximal-score-after-applying-k-operations/description/

use std::collections::BinaryHeap;

impl Solution {
    pub fn max_kelements(nums: Vec<i32>, k: i32) -> i64 {
        let mut pq = BinaryHeap::from(nums);
        let mut ans = 0;
        let mut k = k;
        while k > 0 {
            if let Some(v) = pq.pop() {
                ans += v as i64;
                pq.push((v + 2) / 3);
                k -= 1;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2530](https://leetcode.cn/problems/maximal-score-after-applying-k-operations/description/) · [LeetCode #2530](https://leetcode.com/problems/maximal-score-after-applying-k-operations/description/)。
