# [225. 用队列实现栈 (Implement Stack using Queues)](https://leetcode.cn/problems/implement-stack-using-queues/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`栈`、`设计`、`队列`
>
> [力扣中文题面](https://leetcode.cn/problems/implement-stack-using-queues/description/) · [LeetCode 英文题面](https://leetcode.com/problems/implement-stack-using-queues/description/) | 源码：[JavaScript](./225%20Implement%20Stack%20using%20Queues.js) · [Go](./225%20Implement%20Stack%20using%20Queues.go) · [Rust](./225%20Implement%20Stack%20using%20Queues.rs)

## 题目描述

<p>请你仅使用两个队列实现一个后入先出（LIFO）的栈，并支持普通栈的全部四种操作（<code>push</code>、<code>top</code>、<code>pop</code> 和 <code>empty</code>）。</p>

<p>实现 <code>MyStack</code> 类：</p>

<ul>
	<li><code>void push(int x)</code> 将元素 x 压入栈顶。</li>
	<li><code>int pop()</code> 移除并返回栈顶元素。</li>
	<li><code>int top()</code> 返回栈顶元素。</li>
	<li><code>boolean empty()</code> 如果栈是空的，返回 <code>true</code> ；否则，返回 <code>false</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>注意：</strong></p>

<ul>
	<li>你只能使用队列的标准操作 —— 也就是&nbsp;<code>push to back</code>、<code>peek/pop from front</code>、<code>size</code> 和&nbsp;<code>is empty</code>&nbsp;这些操作。</li>
	<li>你所使用的语言也许不支持队列。&nbsp;你可以使用 list （列表）或者 deque（双端队列）来模拟一个队列&nbsp;, 只要是标准的队列操作即可。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
["MyStack", "push", "push", "top", "pop", "empty"]
[[], [1], [2], [], [], []]
<strong>输出：</strong>
[null, null, null, 2, 2, false]

<strong>解释：</strong>
MyStack myStack = new MyStack();
myStack.push(1);
myStack.push(2);
myStack.top(); // 返回 2
myStack.pop(); // 返回 2
myStack.empty(); // 返回 False
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= x &lt;= 9</code></li>
	<li>最多调用<code>100</code> 次 <code>push</code>、<code>pop</code>、<code>top</code> 和 <code>empty</code></li>
	<li>每次调用 <code>pop</code> 和 <code>top</code> 都保证栈不为空</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你能否仅用一个队列来实现栈。</p>

## 解题思路（中文）

### 方法一：两个队列

> **思考**
>
> 队列只能在队尾入、队头出，栈却要后入先出。若在入栈时就把新元素转到队头，则出栈与读顶都可直接取队首。
>
> 为此用 $q_2$ 先收下新元素，再把 $q_1$ 全部接到其后并交换，使 $q_1$ 队首始终为栈顶。

我们使用两个队列 $q_1$ 和 $q_2$，其中 $q_1$ 用于存储栈中的元素，而 $q_2$ 用于辅助实现栈的操作。

- $\textit{push}$ 操作：将元素压入 $q_2$，然后将 $q_1$ 中的元素依次弹出并压入 $q_2$，最后交换 $q_1$ 和 $q_2$ 的引用。时间复杂度 $O(n)$。
- $\textit{pop}$ 操作：直接弹出 $q_1$ 的队首元素。时间复杂度 $O(1)$。
- $\textit{top}$ 操作：直接返回 $q_1$ 的队首元素。时间复杂度 $O(1)$。
- $\textit{empty}$ 操作：判断 $q_1$ 是否为空。时间复杂度 $O(1)$。

空间复杂度 $O(n)$。其中 $n$ 是栈中元素的个数。

## Solution Explanation (English)

### Solution 1: Two Queues

> **Thinking**
>
> A queue inserts at the back and removes from the front, while a stack is LIFO. If each push rotates the new value to the front, pop and top become a dequeue.
>
> We enqueue $x$ into $q_2$, move everything from $q_1$ behind it, and swap, so the front of $q_1$ is always the stack top.

We use two queues $q_1$ and $q_2$, where $q_1$ is used to store the elements in the stack, and $q_2$ is used to assist in implementing the stack operations.

- $\textit{push}$ operation: Push the element into $q_2$, then pop the elements in $q_1$ one by one and push them into $q_2$, finally swap the references of $q_1$ and $q_2$. The time complexity is $O(n)$.
- $\textit{pop}$ operation: Directly pop the front element of $q_1$. The time complexity is $O(1)$.
- $\textit{top}$ operation: Directly return the front element of $q_1$. The time complexity is $O(1)$.
- $\textit{empty}$ operation: Check whether $q_1$ is empty. The time complexity is $O(1)$.

The space complexity is $O(n)$, where $n$ is the number of elements in the stack.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["操作队列实现栈"]) --> A{"调用哪项操作?"}
    A -->|"push(x)"| B["先将 x 放入辅助队列 q2"]
    B --> C["将 q1 全部元素依次出队并压入 q2"]
    C --> D["交换 q1 与 q2, 使队首恒为栈顶"]
    A -->|"pop / top"| E(["直接从 q1 队首出队或读取"])
    A -->|"empty"| Z(["判断 q1 是否为空"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[225 Implement Stack using Queues.js](./225%20Implement%20Stack%20using%20Queues.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/implement-stack-using-queues/description/
 */

var MyStack = function () {
  this.queue = [];
};

/** 
 * @param {number} x
 * @return {void}
 */
MyStack.prototype.push = function (x) {
  this.queue.push(x);
  for (let i = 1; i < this.queue.length; i++) this.queue.push(this.queue.shift());
};

/**
 * @return {number}
 */
MyStack.prototype.pop = function () {
  return this.queue.shift();
};

/**
 * @return {number}
 */
MyStack.prototype.top = function () {
  return this.queue[0];
};

/**
 * @return {boolean}
 */
MyStack.prototype.empty = function () {
  return this.queue.length === 0;
};
```

### Go

> 源码：[225 Implement Stack using Queues.go](./225%20Implement%20Stack%20using%20Queues.go)

```go
// @desc see:https://leetcode.com/problems/implement-stack-using-queues/description/

type MyStack struct {
	q1 []int
	q2 []int
}

func Constructor() MyStack {
	return MyStack{}
}

func (this *MyStack) Push(x int) {
	this.q2 = append(this.q2, x)
	for len(this.q1) > 0 {
		this.q2 = append(this.q2, this.q1[0])
		this.q1 = this.q1[1:]
	}
	this.q1, this.q2 = this.q2, this.q1
}

func (this *MyStack) Pop() int {
	x := this.q1[0]
	this.q1 = this.q1[1:]
	return x
}

func (this *MyStack) Top() int {
	return this.q1[0]
}

func (this *MyStack) Empty() bool {
	return len(this.q1) == 0
}

/**
 * Your MyStack object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Push(x);
 * param_2 := obj.Pop();
 * param_3 := obj.Top();
 * param_4 := obj.Empty();
 */
```

### Rust

> 源码：[225 Implement Stack using Queues.rs](./225%20Implement%20Stack%20using%20Queues.rs)

```rust
// @desc see:https://leetcode.com/problems/implement-stack-using-queues/description/

use std::collections::VecDeque;

struct MyStack {
    /// There could only be two status at all time
    /// 1. One contains N elements, the other is empty
    /// 2. One contains N - 1 elements, the other contains exactly 1 element
    q_1: VecDeque<i32>,
    q_2: VecDeque<i32>,
    // Either 1 or 2, originally begins from 1
    index: i32,
}

impl MyStack {
    fn new() -> Self {
        Self {
            q_1: VecDeque::new(),
            q_2: VecDeque::new(),
            index: 1,
        }
    }

    fn move_data(&mut self) {
        // Always move from q1 to q2
        assert!(self.q_2.len() == 1);
        while !self.q_1.is_empty() {
            self.q_2.push_back(self.q_1.pop_front().unwrap());
        }
        let tmp = self.q_1.clone();
        self.q_1 = self.q_2.clone();
        self.q_2 = tmp;
    }

    fn push(&mut self, x: i32) {
        self.q_2.push_back(x);
        self.move_data();
    }

    fn pop(&mut self) -> i32 {
        self.q_1.pop_front().unwrap()
    }

    fn top(&mut self) -> i32 {
        *self.q_1.front().unwrap()
    }

    fn empty(&self) -> bool {
        self.q_1.is_empty()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #225](https://leetcode.cn/problems/implement-stack-using-queues/description/) · [LeetCode #225](https://leetcode.com/problems/implement-stack-using-queues/description/)。
