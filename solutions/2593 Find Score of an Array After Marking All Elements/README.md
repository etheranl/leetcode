# [2593. 标记所有元素后数组的分数 (Find Score of an Array After Marking All Elements)](https://leetcode.cn/problems/find-score-of-an-array-after-marking-all-elements/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`、`模拟`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/find-score-of-an-array-after-marking-all-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-score-of-an-array-after-marking-all-elements/description/) | 源码：[JavaScript](./2593%20Find%20Score%20of%20an%20Array%20After%20Marking%20All%20Elements.js) · [Go](./2593%20Find%20Score%20of%20an%20Array%20After%20Marking%20All%20Elements.go) · [Rust](./2593%20Find%20Score%20of%20an%20Array%20After%20Marking%20All%20Elements.rs)

## 题目描述

<p>给你一个数组&nbsp;<code>nums</code>&nbsp;，它包含若干正整数。</p>

<p>一开始分数&nbsp;<code>score = 0</code>&nbsp;，请你按照下面算法求出最后分数：</p>

<ul>
	<li>从数组中选择最小且没有被标记的整数。如果有相等元素，选择下标最小的一个。</li>
	<li>将选中的整数加到&nbsp;<code>score</code>&nbsp;中。</li>
	<li>标记 <strong>被选中元素</strong>，如果有相邻元素，则同时标记&nbsp;<strong>与它相邻的两个元素</strong>&nbsp;。</li>
	<li>重复此过程直到数组中所有元素都被标记。</li>
</ul>

<p>请你返回执行上述算法后最后的分数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [2,1,3,4,5,2]
<b>输出：</b>7
<b>解释：</b>我们按照如下步骤标记元素：
- 1 是最小未标记元素，所以标记它和相邻两个元素：[<u><em><strong>2</strong></em></u>,<u><em><strong>1</strong></em></u>,<u><em><strong>3</strong></em></u>,4,5,2] 。
- 2 是最小未标记元素，所以标记它和左边相邻元素：[<u><em><strong>2</strong></em></u>,<u><em><strong>1</strong></em></u>,<u><em><strong>3</strong></em></u>,4,<u><em><strong>5</strong></em></u>,<u><em><strong>2</strong></em></u>] 。
- 4 是仅剩唯一未标记的元素，所以我们标记它：[<u><em><strong>2</strong></em></u>,<u><em><strong>1</strong></em></u>,<u><em><strong>3</strong></em></u>,<u><em><strong>4</strong></em></u>,<u><em><strong>5</strong></em></u>,<u><em><strong>2</strong></em></u>] 。
总得分为 1 + 2 + 4 = 7 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [2,3,5,1,3,2]
<b>输出：</b>5
<b>解释：</b>我们按照如下步骤标记元素：
- 1 是最小未标记元素，所以标记它和相邻两个元素：[2,3,<u><em><strong>5</strong></em></u>,<u><em><strong>1</strong></em></u>,<u><em><strong>3</strong></em></u>,2] 。
- 2 是最小未标记元素，由于有两个 2 ，我们选择最左边的一个 2 ，也就是下标为 0 处的 2 ，以及它右边相邻的元素：[<u><em><strong>2</strong></em></u>,<u><em><strong>3</strong></em></u>,<u><em><strong>5</strong></em></u>,<u><em><strong>1</strong></em></u>,<u><em><strong>3</strong></em></u>,2] 。
- 2 是仅剩唯一未标记的元素，所以我们标记它：[<u><em><strong>2</strong></em></u>,<u><em><strong>3</strong></em></u>,<u><em><strong>5</strong></em></u>,<u><em><strong>1</strong></em></u>,<u><em><strong>3</strong></em></u>,<u><em><strong>2</strong></em></u>] 。
总得分为 1 + 2 + 2 = 5 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（小根堆）

> **思考**
>
> 反复选出未标记的最小元素（并列取最左）加入分数，并标记它与左右邻居，直至全部标记。每次线性找最小是平方级。
>
> 小根堆按 $(\text{值},\text{下标})$ 弹出全局最小未标记者。标记其邻域后，堆顶若已标记则继续弹出。每个元素至多入堆一次。

我们用一个优先队列维护数组中未被标记的元素，队列中每一项为一个二元组 $(x, i)$，其中 $x$ 和 $i$ 分别表示数组中的元素值和下标，用一个数组 $\textit{vis}$ 记录数组中的元素是否被标记。

每次从队列中取出最小的元素 $(x, i)$，我们将 $x$ 加入答案，然后标记 $i$ 位置的元素，以及 $i$ 位置的左右相邻元素，即 $i - 1$ 和 $i + 1$ 位置的元素。接下来判断堆顶元素是否被标记，如果被标记则弹出堆顶元素，直到堆顶元素未被标记，或者堆为空。

最后返回答案即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Priority Queue (Min Heap)

> **Thinking**
>
> Repeatedly add the unmarked minimum (leftmost on ties) to the score and mark it with its neighbours. Scanning for the minimum each time is quadratic.
>
> A min-heap of $(\textit{value},\textit{index})$ pops the next unmarked global minimum. After marking the neighbourhood, discard heap tops that are already marked. Each element is pushed once.

We use a priority queue to maintain the unmarked elements in the array, and each item in the queue is a tuple $(x, i)$, where $x$ and $i$ represent the element value and index of the array respectively. An array $\textit{vis}$ is used to record whether the element in the array is marked.

Each time we take out the smallest element $(x, i)$ from the queue, we add $x$ to the answer, and then mark the element at the $i$ position, and the left and right adjacent elements at the $i$ position, that is, the elements at the $i-1$ and $i+1$ positions. Then we determine whether the top element of the heap is marked. If it is marked, pop the top element of the heap until the top element is unmarked or the heap is empty.

Finally, return the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化小根堆存入 (nums[i], i) 与标记数组 vis"]
    A --> B{"堆是否非空?"}
    B -->|"否"| Z(["返回总分数 ans"])
    B -->|"是"| C["弹出堆顶最小元素 (x, i)"]
    C --> D{"vis[i] 已标记?"}
    D -->|"是"| B
    D -->|"否"| E["ans += x 并标记 i 与左右邻居"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2593 Find Score of an Array After Marking All Elements.js](./2593%20Find%20Score%20of%20an%20Array%20After%20Marking%20All%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-score-of-an-array-after-marking-all-elements/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function findScore(nums) {
    const q = new _PQ({
        compare: (a, b)=>a.x === b.x ? a.i - b.i : a.x - b.x
    });
    const n = nums.length;
    const vis = new Array(n).fill(false);
    for(let i = 0; i < n; ++i){
        q.enqueue({
            x: nums[i],
            i
        });
    }
    let ans = 0;
    while(!q.isEmpty()){
        const { x, i } = q.dequeue();
        if (vis[i]) {
            continue;
        }
        ans += x;
        vis[i] = true;
        if (i - 1 >= 0) {
            vis[i - 1] = true;
        }
        if (i + 1 < n) {
            vis[i + 1] = true;
        }
        while(!q.isEmpty() && vis[q.front().i]){
            q.dequeue();
        }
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

> 源码：[2593 Find Score of an Array After Marking All Elements.go](./2593%20Find%20Score%20of%20an%20Array%20After%20Marking%20All%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/find-score-of-an-array-after-marking-all-elements/description/

func findScore(nums []int) (ans int64) {
	h := hp{}
	for i, x := range nums {
		heap.Push(&h, pair{x, i})
	}
	n := len(nums)
	vis := make([]bool, n)
	for len(h) > 0 {
		p := heap.Pop(&h).(pair)
		x, i := p.x, p.i
		ans += int64(x)
		vis[i] = true
		for _, j := range []int{i - 1, i + 1} {
			if j >= 0 && j < n {
				vis[j] = true
			}
		}
		for len(h) > 0 && vis[h[0].i] {
			heap.Pop(&h)
		}
	}
	return
}

type pair struct{ x, i int }
type hp []pair

func (h hp) Len() int           { return len(h) }
func (h hp) Less(i, j int) bool { return h[i].x < h[j].x || (h[i].x == h[j].x && h[i].i < h[j].i) }
func (h hp) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)        { *h = append(*h, v.(pair)) }
func (h *hp) Pop() any          { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }
```

### Rust

> 源码：[2593 Find Score of an Array After Marking All Elements.rs](./2593%20Find%20Score%20of%20an%20Array%20After%20Marking%20All%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/find-score-of-an-array-after-marking-all-elements/description/

use std::mem;

impl Solution {
    pub fn find_score(nums: Vec<i32>) -> i64 {
        let mut nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut indices = (0..nums.len() as u32).collect::<Vec<_>>();

        indices.sort_unstable_by_key(|&index| (nums[index as usize], index));

        let mut result = 0;

        for index in indices {
            let index = index as usize;
            let num = mem::take(&mut nums[index]);

            if num != 0 {
                result += u64::from(num);

                if let Some(left) = nums.get_mut(index.wrapping_sub(1)) {
                    *left = 0;
                }

                if let Some(right) = nums.get_mut(index + 1) {
                    *right = 0;
                }
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2593](https://leetcode.cn/problems/find-score-of-an-array-after-marking-all-elements/description/) · [LeetCode #2593](https://leetcode.com/problems/find-score-of-an-array-after-marking-all-elements/description/)。
