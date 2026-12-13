# [1756. 设计最近使用（MRU）队列 (Design Most Recently Used Queue) 🔒](https://leetcode.cn/problems/design-most-recently-used-queue/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`链表`、`分治`、`双向链表`、`树堆`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/design-most-recently-used-queue/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-most-recently-used-queue/description/) | 源码：[JavaScript](./1756%20Design%20Most%20Recently%20Used%20Queue.js) · [Go](./1756%20Design%20Most%20Recently%20Used%20Queue.go) · [Rust](./1756%20Design%20Most%20Recently%20Used%20Queue.rs)

## 题目描述

<p>设计一种类似队列的数据结构，该数据结构将最近使用的元素移到队列尾部。</p>

<p>实现 <code>MRUQueue</code> 类：</p>

<ul>
	<li><code>MRUQueue(int n)</code>  使用 <code>n</code> 个元素： <code>[1,2,3,...,n]</code> 构造 <code>MRUQueue</code> 。</li>
	<li><code>fetch(int k)</code> 将第 <code>k</code> 个元素<strong>（从 1 开始索引）</strong>移到队尾，并返回该元素。</li>
</ul>

<p> </p>

<p><b>示例 1：</b></p>

<pre>
<strong>输入：</strong>
["MRUQueue", "fetch", "fetch", "fetch", "fetch"]
[[8], [3], [5], [2], [8]]
<strong>输出：</strong>
[null, 3, 6, 2, 2]

<strong>解释：</strong>
MRUQueue mRUQueue = new MRUQueue(8); // 初始化队列为 [1,2,3,4,5,6,7,8]。
mRUQueue.fetch(3); // 将第 3 个元素 (3) 移到队尾，使队列变为 [1,2,4,5,6,7,8,3] 并返回该元素。
mRUQueue.fetch(5); // 将第 5 个元素 (6) 移到队尾，使队列变为 [1,2,4,5,7,8,3,6] 并返回该元素。
mRUQueue.fetch(2); // 将第 2 个元素 (2) 移到队尾，使队列变为 [1,4,5,7,8,3,6,2] 并返回该元素。
mRUQueue.fetch(8); // 第 8 个元素 (2) 已经在队列尾部了，所以直接返回该元素即可。
</pre>

<p> </p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 <= n <= 2000</code></li>
	<li><code>1 <= k <= n</code></li>
	<li>最多调用 <code>2000</code> 次 <code>fetch</code></li>
</ul>

<p> </p>
<b>进阶：</b>找到每次 <code>fetch</code> 的复杂度为 <code>O(n)</code> 的算法比较简单。你可以找到每次 <code>fetch</code> 的复杂度更佳的算法吗？

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 每次把第 $k$ 个元素移到队尾。 $n$ 与操作次数不大时，用数组删除再追加即可模拟。
>
> $\textit{fetch}(k)$ 取出下标 $k-1$，从原处删掉并接到末尾。

用一个数组维护当前队列。每次 $\textit{fetch}(k)$ 时，取出第 $k$ 个元素，将其从原位置删除并追加到队尾，然后返回该元素。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为队列的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Each fetch moves the $k$-th element to the back. When $n$ and the query count are modest, a list deletion plus append is enough.
>
> $\textit{fetch}(k)$ takes index $k-1$, removes it, and appends it.

Use an array to maintain the current queue. For each $\textit{fetch}(k)$, take the $k$-th element, delete it from its current position, append it to the tail, and return it.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the queue.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化队列 q = [1..n]"]) --> A["接收操作 fetch(k)"]
    A --> B["取出下标 k - 1 处的元素 x"]
    B --> C["从原位置删除该元素"]
    C --> D["将 x 追加到队列 q 末尾"]
    D --> Z(["返回元素 x"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1756 Design Most Recently Used Queue.js](./1756%20Design%20Most%20Recently%20Used%20Queue.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-most-recently-used-queue/description/
 */

class BinaryIndexedTree {
    n;
    c;
    constructor(n){
        this.n = n;
        this.c = new Array(n + 1).fill(0);
    }
    update(x, v) {
        while(x <= this.n){
            this.c[x] += v;
            x += x & -x;
        }
    }
    query(x) {
        let s = 0;
        while(x > 0){
            s += this.c[x];
            x -= x & -x;
        }
        return s;
    }
}
class MRUQueue {
    q;
    tree;
    constructor(n){
        this.q = new Array(n + 1);
        for(let i = 1; i <= n; ++i){
            this.q[i] = i;
        }
        this.tree = new BinaryIndexedTree(n + 2010);
    }
    fetch(k) {
        let l = 1;
        let r = this.q.length;
        while(l < r){
            const mid = l + r >> 1;
            if (mid - this.tree.query(mid) >= k) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        const x = this.q[l];
        this.q.push(x);
        this.tree.update(l, 1);
        return x;
    }
}
```

### Go

> 源码：[1756 Design Most Recently Used Queue.go](./1756%20Design%20Most%20Recently%20Used%20Queue.go)

```go
// @desc see:https://leetcode.com/problems/design-most-recently-used-queue/description/

type BinaryIndexedTree struct {
	n int
	c []int
}

func newBinaryIndexedTree(n int) *BinaryIndexedTree {
	c := make([]int, n+1)
	return &BinaryIndexedTree{n, c}
}

func (this *BinaryIndexedTree) update(x, delta int) {
	for x <= this.n {
		this.c[x] += delta
		x += x & -x
	}
}

func (this *BinaryIndexedTree) query(x int) int {
	s := 0
	for x > 0 {
		s += this.c[x]
		x -= x & -x
	}
	return s
}

type MRUQueue struct {
	q    []int
	tree *BinaryIndexedTree
}

func Constructor(n int) MRUQueue {
	q := make([]int, n+1)
	for i := 1; i <= n; i++ {
		q[i] = i
	}
	return MRUQueue{q, newBinaryIndexedTree(n + 2010)}
}

func (this *MRUQueue) Fetch(k int) int {
	l, r := 1, len(this.q)
	for l < r {
		mid := (l + r) >> 1
		if mid-this.tree.query(mid) >= k {
			r = mid
		} else {
			l = mid + 1
		}
	}
	x := this.q[l]
	this.q = append(this.q, x)
	this.tree.update(l, 1)
	return x
}

/**
 * Your MRUQueue object will be instantiated and called as such:
 * obj := Constructor(n);
 * param_1 := obj.Fetch(k);
 */
```

### Rust

> 源码：[1756 Design Most Recently Used Queue.rs](./1756%20Design%20Most%20Recently%20Used%20Queue.rs)

```rust
// @desc see:https://leetcode.com/problems/design-most-recently-used-queue/description/

struct BinaryIndexedTree {
    n: usize,
    c: Vec<i32>,
}

impl BinaryIndexedTree {
    fn new(n: usize) -> Self {
        Self {
            n,
            c: vec![0; n + 1],
        }
    }

    fn update(&mut self, mut x: usize, delta: i32) {
        while x <= self.n {
            self.c[x] += delta;
            x += x & x.wrapping_neg();
        }
    }

    fn query(&self, mut x: usize) -> i32 {
        let mut s = 0;
        while x > 0 {
            s += self.c[x];
            x -= x & x.wrapping_neg();
        }
        s
    }
}

pub struct MRUQueue {
    q: Vec<i32>,
    tree: BinaryIndexedTree,
}

impl MRUQueue {
    pub fn new(n: i32) -> Self {
        let n = n as usize;
        let mut q = vec![0; n + 1];
        for i in 1..=n {
            q[i] = i as i32;
        }
        Self {
            q,
            tree: BinaryIndexedTree::new(n + 2010),
        }
    }

    pub fn fetch(&mut self, k: i32) -> i32 {
        let mut l = 1usize;
        let mut r = self.q.len();
        while l < r {
            let mid = l + (r - l) / 2;
            if (mid as i32) - self.tree.query(mid) >= k {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        let x = self.q[l];
        self.q.push(x);
        self.tree.update(l, 1);
        x
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1756](https://leetcode.cn/problems/design-most-recently-used-queue/description/) · [LeetCode #1756](https://leetcode.com/problems/design-most-recently-used-queue/description/)。
