# [232. 用栈实现队列 (Implement Queue using Stacks)](https://leetcode.cn/problems/implement-queue-using-stacks/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`栈`、`设计`、`队列`
>
> [力扣中文题面](https://leetcode.cn/problems/implement-queue-using-stacks/description/) · [LeetCode 英文题面](https://leetcode.com/problems/implement-queue-using-stacks/description/) | 源码：[JavaScript](./232%20Implement%20Queue%20using%20Stacks.js) · [Go](./232%20Implement%20Queue%20using%20Stacks.go) · [Rust](./232%20Implement%20Queue%20using%20Stacks.rs)

## 题目描述

<p>请你仅使用两个栈实现先入先出队列。队列应当支持一般队列支持的所有操作（<code>push</code>、<code>pop</code>、<code>peek</code>、<code>empty</code>）：</p>

<p>实现 <code>MyQueue</code> 类：</p>

<ul>
	<li><code>void push(int x)</code> 将元素 x 推到队列的末尾</li>
	<li><code>int pop()</code> 从队列的开头移除并返回元素</li>
	<li><code>int peek()</code> 返回队列开头的元素</li>
	<li><code>boolean empty()</code> 如果队列为空，返回 <code>true</code> ；否则，返回 <code>false</code></li>
</ul>

<p><strong>说明：</strong></p>

<ul>
	<li>你 <strong>只能</strong> 使用标准的栈操作 —— 也就是只有&nbsp;<code>push to top</code>,&nbsp;<code>peek/pop from top</code>,&nbsp;<code>size</code>, 和&nbsp;<code>is empty</code>&nbsp;操作是合法的。</li>
	<li>你所使用的语言也许不支持栈。你可以使用 list 或者 deque（双端队列）来模拟一个栈，只要是标准的栈操作即可。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["MyQueue", "push", "push", "peek", "pop", "empty"]
[[], [1], [2], [], [], []]
<strong>输出：</strong>
[null, null, null, 1, 1, false]

<strong>解释：</strong>
MyQueue myQueue = new MyQueue();
myQueue.push(1); // queue is: [1]
myQueue.push(2); // queue is: [1, 2] (leftmost is front of the queue)
myQueue.peek(); // return 1
myQueue.pop(); // return 1, queue is [2]
myQueue.empty(); // return false
</pre>

<ul>
</ul>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= x &lt;= 9</code></li>
	<li>最多调用 <code>100</code> 次 <code>push</code>、<code>pop</code>、<code>peek</code> 和 <code>empty</code></li>
	<li>假设所有操作都是有效的 （例如，一个空的队列不会调用 <code>pop</code> 或者 <code>peek</code> 操作）</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<ul>
	<li>你能否实现每个操作均摊时间复杂度为 <code>O(1)</code> 的队列？换句话说，执行 <code>n</code> 个操作的总时间复杂度为 <code>O(n)</code> ，即使其中一个操作可能花费较长时间。</li>
</ul>

## 解题思路（中文）

### 方法一：双栈

> **思考**
>
> 栈是后入先出，队列要先入先出，单个栈无法同时满足两端。用两个栈：入队只进 $\textit{stk1}$，出队从 $\textit{stk2}$ 取。
>
> $\textit{stk2}$ 为空时把 $\textit{stk1}$ 全部倒过去，顺序即变为队头在顶。每个元素至多搬运一次，出队均摊常数。

我们使用两个栈，其中栈 $\textit{stk1}$用于入队，另一个栈 $\textit{stk2}$ 用于出队。

入队时，直接将元素入栈 $\textit{stk1}$。时间复杂度 $O(1)$。

出队时，先判断栈 $\textit{stk2}$ 是否为空，如果为空，则将栈 $\textit{stk1}$ 中的元素全部出栈并入栈 $\textit{stk2}$，然后再从栈 $\textit{stk2}$ 中出栈一个元素。如果栈 $\textit{stk2}$ 不为空，则直接从栈 $\textit{stk2}$ 中出栈一个元素。均摊时间复杂度 $O(1)$。

获取队首元素时，先判断栈 $\textit{stk2}$ 是否为空，如果为空，则将栈 $\textit{stk1}$ 中的元素全部出栈并入栈 $\textit{stk2}$，然后再从栈 $\textit{stk2}$ 中获取栈顶元素。如果栈 $\textit{stk2}$ 不为空，则直接从栈 $\textit{stk2}$ 中获取栈顶元素。均摊时间复杂度 $O(1)$。

判断队列是否为空时，只要判断两个栈是否都为空即可。时间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1: Double Stack

> **Thinking**
>
> A stack is LIFO and a queue is FIFO, so one stack cannot serve both ends. Push into $\textit{stk1}$ and pop from $\textit{stk2}$.
>
> When $\textit{stk2}$ is empty, pour $\textit{stk1}$ into it so the oldest value sits on top. Each element moves at most once, and dequeue is amortized constant.

We use two stacks, where $\textit{stk1}$ is used for enqueue, and another stack $\textit{stk2}$ is used for dequeue.

When enqueueing, we directly push the element into $\textit{stk1}$. The time complexity is $O(1)$.

When dequeueing, we first check whether $\textit{stk2}$ is empty. If it is empty, we pop all elements from $\textit{stk1}$ and push them into $\textit{stk2}$, and then pop an element from $\textit{stk2}$. If $\textit{stk2}$ is not empty, we directly pop an element from $\textit{stk2}$. The amortized time complexity is $O(1)$.

When getting the front element, we first check whether $\textit{stk2}$ is empty. If it is empty, we pop all elements from $\textit{stk1}$ and push them into $\textit{stk2}$, and then get the top element from $\textit{stk2}$. If $\textit{stk2}$ is not empty, we directly get the top element from $\textit{stk2}$. The amortized time complexity is $O(1)$.

When checking whether the queue is empty, we only need to check whether both stacks are empty. The time complexity is $O(1)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["双栈实现队列操作"]) --> A{"执行哪项操作?"}
    A -->|"push(x)"| B(["直接压入输入栈 stk1"])
    A -->|"pop / peek"| C{"输出栈 stk2 为空?"}
    C -->|"是"| D["将 stk1 全部弹出并依次压入 stk2"]
    C -->|"否"| E(["从 stk2 栈顶弹出或读取元素"])
    D --> E
    A -->|"empty"| Z(["判断 stk1 与 stk2 是否均空"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[232 Implement Queue using Stacks.js](./232%20Implement%20Queue%20using%20Stacks.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/implement-queue-using-stacks/description/
 */

var MyQueue = function () {
  this.input = [];
  this.output = [];
};

/** 
 * @param {number} x
 * @return {void}
 */
MyQueue.prototype.push = function (x) {
  this.input.push(x);
};

/**
 * @return {number}
 */
MyQueue.prototype.pop = function () {
  this.peek();
  return this.output.pop();
};

/**
 * @return {number}
 */
MyQueue.prototype.peek = function () {
  if (!this.output.length) while (this.input.length) this.output.push(this.input.pop());
  return this.output[this.output.length - 1];
};

/**
 * @return {boolean}
 */
MyQueue.prototype.empty = function () {
  return !this.input.length && !this.output.length;
};
```

### Go

> 源码：[232 Implement Queue using Stacks.go](./232%20Implement%20Queue%20using%20Stacks.go)

```go
// @desc see:https://leetcode.com/problems/implement-queue-using-stacks/description/

type MyQueue struct {
	stk1 []int
	stk2 []int
}

func Constructor() MyQueue {
	return MyQueue{[]int{}, []int{}}
}

func (this *MyQueue) Push(x int) {
	this.stk1 = append(this.stk1, x)
}

func (this *MyQueue) Pop() int {
	this.move()
	ans := this.stk2[len(this.stk2)-1]
	this.stk2 = this.stk2[:len(this.stk2)-1]
	return ans
}

func (this *MyQueue) Peek() int {
	this.move()
	return this.stk2[len(this.stk2)-1]
}

func (this *MyQueue) Empty() bool {
	return len(this.stk1) == 0 && len(this.stk2) == 0
}

func (this *MyQueue) move() {
	if len(this.stk2) == 0 {
		for len(this.stk1) > 0 {
			this.stk2 = append(this.stk2, this.stk1[len(this.stk1)-1])
			this.stk1 = this.stk1[:len(this.stk1)-1]
		}
	}
}

/**
 * Your MyQueue object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Push(x);
 * param_2 := obj.Pop();
 * param_3 := obj.Peek();
 * param_4 := obj.Empty();
 */
```

### Rust

> 源码：[232 Implement Queue using Stacks.rs](./232%20Implement%20Queue%20using%20Stacks.rs)

```rust
// @desc see:https://leetcode.com/problems/implement-queue-using-stacks/description/

use std::collections::VecDeque;

struct MyQueue {
    stk1: Vec<i32>,
    stk2: Vec<i32>,
}

impl MyQueue {
    fn new() -> Self {
        MyQueue {
            stk1: Vec::new(),
            stk2: Vec::new(),
        }
    }

    fn push(&mut self, x: i32) {
        self.stk1.push(x);
    }

    fn pop(&mut self) -> i32 {
        self.move_elements();
        self.stk2.pop().unwrap()
    }

    fn peek(&mut self) -> i32 {
        self.move_elements();
        *self.stk2.last().unwrap()
    }

    fn empty(&self) -> bool {
        self.stk1.is_empty() && self.stk2.is_empty()
    }

    fn move_elements(&mut self) {
        if self.stk2.is_empty() {
            while let Some(element) = self.stk1.pop() {
                self.stk2.push(element);
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #232](https://leetcode.cn/problems/implement-queue-using-stacks/description/) · [LeetCode #232](https://leetcode.com/problems/implement-queue-using-stacks/description/)。
