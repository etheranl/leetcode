# [155. 最小栈 (Min Stack)](https://leetcode.cn/problems/min-stack/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`设计`
>
> [力扣中文题面](https://leetcode.cn/problems/min-stack/description/) · [LeetCode 英文题面](https://leetcode.com/problems/min-stack/description/) | 源码：[JavaScript](./155%20Min%20Stack.js) · [Go](./155%20Min%20Stack.go) · [Rust](./155%20Min%20Stack.rs)

## 题目描述

<p>设计一个支持 <code>push</code> ，<code>pop</code> ，<code>top</code> 操作，并能在常数时间内检索到最小元素的栈。</p>

<p>实现 <code>MinStack</code> 类:</p>

<ul>
	<li><code>MinStack()</code> 初始化堆栈对象。</li>
	<li><code>void push(int value)</code> 将元素 <code>value</code> 推入堆栈。</li>
	<li><code>void pop()</code> 删除堆栈顶部的元素。</li>
	<li><code>int top()</code> 获取堆栈顶部的元素。</li>
	<li><code>int getMin()</code> 获取堆栈中的最小元素。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
["MinStack","push","push","push","getMin","pop","top","getMin"]
[[],[-2],[0],[-3],[],[],[],[]]

<strong>输出：</strong>
[null,null,null,null,-3,null,0,-2]

<strong>解释：</strong>
MinStack minStack = new MinStack();
minStack.push(-2);
minStack.push(0);
minStack.push(-3);
minStack.getMin();   --&gt; 返回 -3.
minStack.pop();
minStack.top();      --&gt; 返回 0.
minStack.getMin();   --&gt; 返回 -2.
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-2<sup>31</sup>&nbsp;&lt;= val &lt;= 2<sup>31</sup>&nbsp;- 1</code></li>
	<li><code>pop</code>、<code>top</code> 和 <code>getMin</code> 操作总是在 <strong>非空栈</strong> 上调用</li>
	<li><code>push</code>,&nbsp;<code>pop</code>,&nbsp;<code>top</code>, and&nbsp;<code>getMin</code>最多被调用&nbsp;<code>3 * 10<sup>4</sup></code>&nbsp;次</li>
</ul>

## 解题思路（中文）

### 方法一：双栈

> **思考**
>
> 栈的 $\textit{getMin}$ 要与 $\textit{push}/\textit{pop}$ 一样 $O(1)$。每次扫描栈底是线性的，调用可达 $3\times 10^4$。最小值只在入栈更小元素或弹出当前最小时变化，因此再维护一个同步的最小栈：每次压入 $\min(x, \text{当前最小})$，弹出时两栈一起弹。

我们用两个栈来实现，其中 `stk1` 用来存储数据，`stk2` 用来存储当前栈中的最小值。初始时，`stk2` 中存储一个极大值。

- 当我们向栈中压入一个元素 $x$ 时，我们将 $x$ 压入 `stk1`，并将 `min(x, stk2[-1])` 压入 `stk2`。
- 当我们从栈中弹出一个元素时，我们将 `stk1` 和 `stk2` 的栈顶元素都弹出。
- 当我们要获取当前栈中的栈顶元素时，我们只需要返回 `stk1` 的栈顶元素即可。
- 当我们要获取当前栈中的最小值时，我们只需要返回 `stk2` 的栈顶元素即可。

每个操作的时间复杂度为 $O(1)$。整体的空间复杂度为 $O(n)$，其中 $n$ 为栈中元素的个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $\textit{getMin}$ must be $O(1)$ like $\textit{push}/\textit{pop}$. Scanning the stack is linear, and there are up to $3\times 10^4$ calls. The minimum changes only when a smaller value is pushed or the current min is popped. A parallel min-stack stores $\min(x,$ current min $)$ on each push and pops in lockstep.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["接收最小栈操作"]) --> A{"当前调用类型?"}
    A -->|"push(val)"| B["val 入数据栈, min(val, mins栈顶) 入最小栈"]
    A -->|"pop()"| C["数据栈与最小栈同步弹出栈顶"]
    A -->|"top()"| D(["返回数据栈顶元素"])
    A -->|"getMin()"| E(["返回最小栈顶即为当前最小值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[155 Min Stack.js](./155%20Min%20Stack.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/min-stack/description/
 */

var MinStack = function () {
  this.values = [];
  this.mins = [];
};

/** 
 * @param {number} value
 * @return {void}
 */
MinStack.prototype.push = function (val) {
  this.values.push(val);
  this.mins.push(this.mins.length ? Math.min(val, this.mins[this.mins.length - 1]) : val);
};

/**
 * @return {void}
 */
MinStack.prototype.pop = function () {
  this.values.pop();
  this.mins.pop();
};

/**
 * @return {number}
 */
MinStack.prototype.top = function () {
  return this.values[this.values.length - 1];
};

/**
 * @return {number}
 */
MinStack.prototype.getMin = function () {
  return this.mins[this.mins.length - 1];
};
```

### Go

> 源码：[155 Min Stack.go](./155%20Min%20Stack.go)

```go
// @desc see:https://leetcode.com/problems/min-stack/description/

type MinStack struct {
	stk1 []int
	stk2 []int
}

func Constructor() MinStack {
	return MinStack{[]int{}, []int{math.MaxInt32}}
}

func (this *MinStack) Push(val int) {
	this.stk1 = append(this.stk1, val)
	this.stk2 = append(this.stk2, min(val, this.stk2[len(this.stk2)-1]))
}

func (this *MinStack) Pop() {
	this.stk1 = this.stk1[:len(this.stk1)-1]
	this.stk2 = this.stk2[:len(this.stk2)-1]
}

func (this *MinStack) Top() int {
	return this.stk1[len(this.stk1)-1]
}

func (this *MinStack) GetMin() int {
	return this.stk2[len(this.stk2)-1]
}

/**
 * Your MinStack object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Push(val);
 * obj.Pop();
 * param_3 := obj.Top();
 * param_4 := obj.GetMin();
 */
```

### Rust

> 源码：[155 Min Stack.rs](./155%20Min%20Stack.rs)

```rust
// @desc see:https://leetcode.com/problems/min-stack/description/

use std::collections::VecDeque;
struct MinStack {
    stk1: VecDeque<i32>,
    stk2: VecDeque<i32>,
}

/**
 * `&self` means the method takes an immutable reference.
 * If you need a mutable reference, change it to `&mut self` instead.
 */
impl MinStack {
    fn new() -> Self {
        Self {
            stk1: VecDeque::new(),
            stk2: VecDeque::new(),
        }
    }

    fn push(&mut self, x: i32) {
        self.stk1.push_back(x);
        if self.stk2.is_empty() || *self.stk2.back().unwrap() >= x {
            self.stk2.push_back(x);
        }
    }

    fn pop(&mut self) {
        let val = self.stk1.pop_back().unwrap();
        if *self.stk2.back().unwrap() == val {
            self.stk2.pop_back();
        }
    }

    fn top(&self) -> i32 {
        *self.stk1.back().unwrap()
    }

    fn get_min(&self) -> i32 {
        *self.stk2.back().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #155](https://leetcode.cn/problems/min-stack/description/) · [LeetCode #155](https://leetcode.com/problems/min-stack/description/)。
