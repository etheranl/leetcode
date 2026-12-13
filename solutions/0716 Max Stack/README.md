# [716. 最大栈 (Max Stack) 🔒](https://leetcode.cn/problems/max-stack/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`设计`、`链表`、`双向链表`、`有序集合`
>
> [力扣中文题面](https://leetcode.cn/problems/max-stack/description/) · [LeetCode 英文题面](https://leetcode.com/problems/max-stack/description/) | 源码：[JavaScript](./716%20Max%20Stack.js) · [Go](./716%20Max%20Stack.go) · [Rust](./716%20Max%20Stack.rs)

## 题目描述

<p>设计一个最大栈数据结构，既支持栈操作，又支持查找栈中最大元素。</p>

<p>实现 <code>MaxStack</code> 类：</p>

<ul>
	<li><code>MaxStack()</code> 初始化栈对象</li>
	<li><code>void push(int x)</code> 将元素 x 压入栈中。</li>
	<li><code>int pop()</code> 移除栈顶元素并返回这个元素。</li>
	<li><code>int top()</code> 返回栈顶元素，无需移除。</li>
	<li><code>int peekMax()</code> 检索并返回栈中最大元素，无需移除。</li>
	<li><code>int popMax()</code> 检索并返回栈中最大元素，并将其移除。如果有多个最大元素，只要移除 <strong>最靠近栈顶</strong> 的那个。</li>
</ul>

<p> </p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入</strong>
["MaxStack", "push", "push", "push", "top", "popMax", "top", "peekMax", "pop", "top"]
[[], [5], [1], [5], [], [], [], [], [], []]
<strong>输出</strong>
[null, null, null, null, 5, 5, 1, 5, 1, 5]

<strong>解释</strong>
MaxStack stk = new MaxStack();
stk.push(5);   // [<strong>5</strong>] - 5 既是栈顶元素，也是最大元素
stk.push(1);   // [<strong>5</strong>, <strong>1</strong>] - 栈顶元素是 1，最大元素是 5
stk.push(5);   // [5, 1, <strong>5</strong>] - 5 既是栈顶元素，也是最大元素
stk.top();     // 返回 5，[5, 1, <strong>5</strong>] - 栈没有改变
stk.popMax();  // 返回 5，[<strong>5</strong>, <strong>1</strong>] - 栈发生改变，栈顶元素不再是最大元素
stk.top();     // 返回 1，[<strong>5</strong>, <strong>1</strong>] - 栈没有改变
stk.peekMax(); // 返回 5，[<strong>5</strong>, <strong>1</strong>] - 栈没有改变
stk.pop();     // 返回 1，[<strong>5</strong>] - 此操作后，5 既是栈顶元素，也是最大元素
stk.top();     // 返回 5，[<strong>5</strong>] - 栈没有改变
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-10<sup>7</sup> <= x <= 10<sup>7</sup></code></li>
	<li>最多调用 <code>10<sup>4</sup></code> 次 <code>push</code>、<code>pop</code>、<code>top</code>、<code>peekMax</code> 和 <code>popMax</code></li>
	<li>调用 <code>pop</code>、<code>top</code>、<code>peekMax</code> 或 <code>popMax</code> 时，栈中 <strong>至少存在一个元素</strong></li>
</ul>

<p> </p>

<p><b>进阶：</b> </p>

<ul>
	<li>试着设计解决方案：调用 <code>top</code> 方法的时间复杂度为 <code>O(1)</code> ，调用其他方法的时间复杂度为 <code>O(logn)</code> 。 </li>
</ul>

## 解题思路（中文）

### 方法一：双向链表 + 有序集合

> **思考**
>
> 除普通栈的入出栈与读顶外，还要 $O(1)$ 或接近对数地读最大、并删除最近的那个最大值。仅用一个栈无法在中间删元；两个栈能取最大，却不能按节点摘除。
>
> 双向链表保持入栈顺序，任意节点都可以 $O(1)$ 拆掉；再把节点放进按值排序的有序集合，即可在对数时间内找到当前最大。二者指向同一批节点，删除时两边同时更新。
>
> $\textit{push}$ 链尾追加并插入有序集合； $\textit{pop}$ 删链尾； $\textit{popMax}$ 取有序集合末元并从链表摘除。各写操作 $O(\log n)$。

使用双向链表存储栈中的元素，使用有序集合存储栈中的元素，有序集合中的元素按照从小到大的顺序存储，每个元素都对应着双向链表中的一个节点。

- 调用 `push(x)` 方法时，将元素 $x$ 插入到双向链表的末尾，同时将元素 $x$ 对应的节点插入到有序集合中。时间复杂度 $O(\log n)$。
- 调用 `pop()` 方法时，将双向链表的末尾节点删除，同时将有序集合中的对应节点删除。时间复杂度 $O(\log n)$。
- 调用 `top()` 方法时，返回双向链表的末尾节点的值。时间复杂度 $O(1)$。
- 调用 `peekMax()` 方法时，返回有序集合中的最后一个元素对应的节点的值。时间复杂度 $O(\log n)$。
- 调用 `popMax()` 方法时，将有序集合中的最后一个元素删除，同时将对应的节点从双向链表中删除。时间复杂度 $O(\log n)$。

空间复杂度 $O(n)$。其中 $n$ 为栈中的元素个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Besides a normal stack we must peek the maximum and pop the most recent occurrence of it. One stack cannot delete in the middle; dual stacks find the max but cannot unlink an arbitrary node.
>
> A doubly linked list preserves push order and unlinks in $O(1)$. An ordered set of those nodes, keyed by value, finds the current max in logarithmic time. Both structures share nodes, so every delete updates both.
>
> $\textit{push}$ appends and inserts; $\textit{pop}$ removes the tail; $\textit{popMax}$ takes the last ordered node and unlinks it. Writes are $O(\log n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化双向链表与大根堆/有序集合"]) --> A{"接收栈操作?"}
    A -->|"push(x)"| B["追加节点到链表尾部并插入有序集合"]
    A -->|"pop / top"| C["读取或摘除链表尾部节点并同步集合"]
    A -->|"popMax / peekMax"| D["从有序集合取最大节点并在链表摘除"]
    B --> Z(["操作完成"])
    C --> Z
    D --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[716 Max Stack.js](./716%20Max%20Stack.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/max-stack/description/
 */

var MaxStack = function() {
  this.stack = [];
  this.maxHeap = new _PQ((a, b) => a.val === b.val ? b.id - a.id : b.val - a.val);
  this.nodeId = 0;
  this.deleted = new Set();
};

/**
* @param {number} x
* @return {void}
*/
MaxStack.prototype.push = function(x) {
  const id = this.nodeId++;
  const node = { val: x, id };
  this.stack.push(node);
  this.maxHeap.enqueue(node);
};

/**
* @return {number}
*/
MaxStack.prototype.pop = function() {
  this.cleanStack();
  const node = this.stack.pop();
  this.deleted.add(node.id);
  return node.val;
};

/**
* @return {number}
*/
MaxStack.prototype.top = function() {
  this.cleanStack();
  return this.stack[this.stack.length - 1].val;
};

/**
* @return {number}
*/
MaxStack.prototype.peekMax = function() {
  this.cleanMaxHeap();
  return this.maxHeap.front().val;
};

/**
* @return {number}
*/
MaxStack.prototype.popMax = function() {
  this.cleanMaxHeap();
  const maxNode = this.maxHeap.dequeue();
  this.deleted.add(maxNode.id);
  return maxNode.val;
};

/**
* @return {void}
*/
MaxStack.prototype.cleanStack = function() {
  while (this.stack.length && this.deleted.has(this.stack[this.stack.length - 1].id)) {
    this.stack.pop();
  }
};

/**
* @return {void}
*/
MaxStack.prototype.cleanMaxHeap = function() {
  while (this.maxHeap.size() && this.deleted.has(this.maxHeap.front().id)) {
    this.maxHeap.dequeue();
  }
};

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

> 源码：[716 Max Stack.go](./716%20Max%20Stack.go)

```go
// @desc see:https://leetcode.com/problems/max-stack/description/

import "container/heap"

type maxStackNode struct {
	val int
	id  int
}

type maxStackHeap []maxStackNode

func (h maxStackHeap) Len() int { return len(h) }
func (h maxStackHeap) Less(i, j int) bool {
	if h[i].val != h[j].val {
		return h[i].val > h[j].val
	}
	return h[i].id > h[j].id
}
func (h maxStackHeap) Swap(i, j int)       { h[i], h[j] = h[j], h[i] }
func (h *maxStackHeap) Push(x interface{}) { *h = append(*h, x.(maxStackNode)) }
func (h *maxStackHeap) Pop() interface{} {
	old := *h
	n := len(old)
	item := old[n-1]
	*h = old[:n-1]
	return item
}

type MaxStack struct {
	stack   []maxStackNode
	maxHeap maxStackHeap
	nodeId  int
	deleted map[int]bool
}

func Constructor() MaxStack {
	return MaxStack{
		deleted: make(map[int]bool),
	}
}

func (this *MaxStack) cleanStack() {
	for len(this.stack) > 0 && this.deleted[this.stack[len(this.stack)-1].id] {
		this.stack = this.stack[:len(this.stack)-1]
	}
}

func (this *MaxStack) cleanMaxHeap() {
	for len(this.maxHeap) > 0 && this.deleted[this.maxHeap[0].id] {
		heap.Pop(&this.maxHeap)
	}
}

func (this *MaxStack) Push(x int) {
	node := maxStackNode{val: x, id: this.nodeId}
	this.nodeId++
	this.stack = append(this.stack, node)
	heap.Push(&this.maxHeap, node)
}

func (this *MaxStack) Pop() int {
	this.cleanStack()
	node := this.stack[len(this.stack)-1]
	this.stack = this.stack[:len(this.stack)-1]
	this.deleted[node.id] = true
	return node.val
}

func (this *MaxStack) Top() int {
	this.cleanStack()
	return this.stack[len(this.stack)-1].val
}

func (this *MaxStack) PeekMax() int {
	this.cleanMaxHeap()
	return this.maxHeap[0].val
}

func (this *MaxStack) PopMax() int {
	this.cleanMaxHeap()
	node := heap.Pop(&this.maxHeap).(maxStackNode)
	this.deleted[node.id] = true
	return node.val
}
```

### Rust

> 源码：[716 Max Stack.rs](./716%20Max%20Stack.rs)

```rust
// @desc see:https://leetcode.com/problems/max-stack/description/

use std::i32;

#[derive(Default)]
struct MaxStack {
    vec: Vec<i32>,
}

impl MaxStack {
    fn new() -> Self {
        MaxStack { vec: vec![] }
    }

    fn push(&mut self, x: i32) {
        self.vec.push(x);
    }

    fn pop(&mut self) -> i32 {
        self.vec.pop().unwrap()
    }

    fn top(&self) -> i32 {
        *self.vec.last().unwrap()
    }

    fn peek_max(&self) -> i32 {
        let mut max = self.top();
        for &x in &self.vec {
            max = i32::max(max, x);
        }
        max
    }

    fn pop_max(&mut self) -> i32 {
        let mut index = self.vec.len() - 1;
        let mut max = self.top();
        let n = self.vec.len();
        for i in 0..n {
            let j = n - 1 - i;
            let x = self.vec[j];
            if x > max {
                max = x;
                index = j;
            }
        }
        self.vec.remove(index);
        max
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #716](https://leetcode.cn/problems/max-stack/description/) · [LeetCode #716](https://leetcode.com/problems/max-stack/description/)。
