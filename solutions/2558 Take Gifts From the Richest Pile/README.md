# [2558. 从数量最多的堆取走礼物 (Take Gifts From the Richest Pile)](https://leetcode.cn/problems/take-gifts-from-the-richest-pile/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/take-gifts-from-the-richest-pile/description/) · [LeetCode 英文题面](https://leetcode.com/problems/take-gifts-from-the-richest-pile/description/) | 源码：[JavaScript](./2558%20Take%20Gifts%20From%20the%20Richest%20Pile.js) · [Go](./2558%20Take%20Gifts%20From%20the%20Richest%20Pile.go) · [Rust](./2558%20Take%20Gifts%20From%20the%20Richest%20Pile.rs)

## 题目描述

<p>给你一个整数数组 <code>gifts</code> ，表示各堆礼物的数量。每一秒，你需要执行以下操作：</p>

<ul>
	<li>选择礼物数量最多的那一堆。</li>
	<li>如果不止一堆都符合礼物数量最多，从中选择任一堆即可。</li>
	<li>将堆中的礼物数量减少到堆中原来礼物数量的平方根，向下取整。</li>
</ul>

<p>返回在 <code>k</code> 秒后剩下的礼物数量<em>。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>gifts = [25,64,9,4,100], k = 4
<strong>输出：</strong>29
<strong>解释：</strong> 
按下述方式取走礼物：
- 在第一秒，选中最后一堆，剩下 10 个礼物。
- 接着第二秒选中第二堆礼物，剩下 8 个礼物。
- 然后选中第一堆礼物，剩下 5 个礼物。
- 最后，再次选中最后一堆礼物，剩下 3 个礼物。
最后剩下的礼物数量分别是 [5,8,9,4,3] ，所以，剩下礼物的总数量是 29 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>gifts = [1,1,1,1], k = 4
<strong>输出：</strong>4
<strong>解释：</strong>
在本例中，不管选中哪一堆礼物，都必须剩下 1 个礼物。 
也就是说，你无法获取任一堆中的礼物。 
所以，剩下礼物的总数量是 4 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= gifts.length &lt;= 10<sup>3</sup></code></li>
	<li><code>1 &lt;= gifts[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>3</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：优先队列（大根堆）

> **思考**
>
> 每次把当前最多的一堆礼物改成 $\lfloor\sqrt{\,\cdot\,}\rfloor$，共 $k$ 次，求剩余总和。每次扫描找最大堆， $k,n\le 10^3$ 尚可，但堆能直接给出当前最大。
>
> 大根堆弹出堆顶、压回其平方根（向下取整），重复 $k$ 次后再求和。Python 用相反数模拟。

我们将数组 $\textit{gifts}$ 转存到大根堆中，然后循环 $k$ 次，每次取出堆顶元素，将堆顶元素开根号的结果再放入堆中。

最后累加堆中所有元素之和作为答案。

时间复杂度 $O(n + k \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{gifts}$ 的长度。

## Solution Explanation (English)

### Solution 1: Priority Queue (Max Heap)

> **Thinking**
>
> Each step replaces the richest pile with $\lfloor\sqrt{\,\cdot\,}\rfloor$, $k$ times, then sums what remains. Scanning for the max each time works for the limits, but a heap yields it directly.
>
> A max-heap pops the top and pushes its integer square root, $k$ times, then sums the heap. Python stores negations.

We can store the array $\textit{gifts}$ in a max heap, and then loop $k$ times, each time taking out the top element of the heap, taking the square root of it, and putting the result back into the heap.

Finally, we add up all the elements in the heap as the answer.

The time complexity is $O(n + k \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{gifts}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入礼物堆数组 gifts 与秒数 k"]) --> A["将各堆礼物数量建入大根堆"]
    A --> B{"剩余操作秒数 k 大于 0?"}
    B -->|"是"| C["弹出堆顶最大值 v 并求 floor(sqrt(v))"]
    C --> D["将剩余礼物压回大根堆，k 减 1"]
    D --> B
    B -->|"否"| E["弹出并累加堆中所有剩余礼物"]
    E --> Z(["返回 k 秒后剩余礼物总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2558 Take Gifts From the Richest Pile.js](./2558%20Take%20Gifts%20From%20the%20Richest%20Pile.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/take-gifts-from-the-richest-pile/description/
 */

/**
 * @param {number[]} gifts
 * @param {number} k
 * @return {number}
 */
function pickGifts(gifts, k) {
    const pq = new _PQ((a, b) => b - a);
    gifts.forEach((v)=>pq.enqueue(v));
    while(k--){
        let v = pq.dequeue();
        v = Math.floor(Math.sqrt(v));
        pq.enqueue(v);
    }
    let ans = 0;
    while(!pq.isEmpty()){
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

> 源码：[2558 Take Gifts From the Richest Pile.go](./2558%20Take%20Gifts%20From%20the%20Richest%20Pile.go)

```go
// @desc see:https://leetcode.com/problems/take-gifts-from-the-richest-pile/description/

func pickGifts(gifts []int, k int) (ans int64) {
	h := &hp{gifts}
	heap.Init(h)
	for ; k > 0; k-- {
		gifts[0] = int(math.Sqrt(float64(gifts[0])))
		heap.Fix(h, 0)
	}
	for _, x := range gifts {
		ans += int64(x)
	}
	return
}

type hp struct{ sort.IntSlice }

func (h hp) Less(i, j int) bool { return h.IntSlice[i] > h.IntSlice[j] }
func (hp) Pop() (_ any)         { return }
func (hp) Push(any)             {}
```

### Rust

> 源码：[2558 Take Gifts From the Richest Pile.rs](./2558%20Take%20Gifts%20From%20the%20Richest%20Pile.rs)

```rust
// @desc see:https://leetcode.com/problems/take-gifts-from-the-richest-pile/description/

impl Solution {
    pub fn pick_gifts(gifts: Vec<i32>, k: i32) -> i64 {
        let mut h = std::collections::BinaryHeap::from(gifts);
        let mut ans = 0;

        for _ in 0..k {
            if let Some(mut max_gift) = h.pop() {
                max_gift = (max_gift as f64).sqrt().floor() as i32;
                h.push(max_gift);
            }
        }

        for x in h {
            ans += x as i64;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2558](https://leetcode.cn/problems/take-gifts-from-the-richest-pile/description/) · [LeetCode #2558](https://leetcode.com/problems/take-gifts-from-the-richest-pile/description/)。
