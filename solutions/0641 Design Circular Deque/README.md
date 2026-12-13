# [641. 设计循环双端队列 (Design Circular Deque)](https://leetcode.cn/problems/design-circular-deque/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`队列`、`数组`、`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/design-circular-deque/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-circular-deque/description/) | 源码：[JavaScript](./641%20Design%20Circular%20Deque.js) · [Go](./641%20Design%20Circular%20Deque.go) · [Rust](./641%20Design%20Circular%20Deque.rs)

## 题目描述

<p>设计实现双端队列。</p>

<p>实现 <code>MyCircularDeque</code> 类:</p>

<ul>
	<li><code>MyCircularDeque(int k)</code>&nbsp;：构造函数,双端队列最大为 <code>k</code> 。</li>
	<li><code>boolean insertFront()</code>：将一个元素添加到双端队列头部。 如果操作成功返回 <code>true</code>&nbsp;，否则返回 <code>false</code> 。</li>
	<li><code>boolean insertLast()</code>&nbsp;：将一个元素添加到双端队列尾部。如果操作成功返回 <code>true</code>&nbsp;，否则返回 <code>false</code> 。</li>
	<li><code>boolean deleteFront()</code>&nbsp;：从双端队列头部删除一个元素。 如果操作成功返回 <code>true</code>&nbsp;，否则返回 <code>false</code> 。</li>
	<li><code>boolean deleteLast()</code>&nbsp;：从双端队列尾部删除一个元素。如果操作成功返回 <code>true</code>&nbsp;，否则返回 <code>false</code> 。</li>
	<li><code>int getFront()</code>&nbsp;)：从双端队列头部获得一个元素。如果双端队列为空，返回 <code>-1</code>&nbsp;。</li>
	<li><code>int getRear()</code>&nbsp;：获得双端队列的最后一个元素。&nbsp;如果双端队列为空，返回 <code>-1</code> 。</li>
	<li><code>boolean isEmpty()</code>&nbsp;：若双端队列为空，则返回&nbsp;<code>true</code>&nbsp;，否则返回 <code>false</code> &nbsp;。</li>
	<li><code>boolean isFull()</code>&nbsp;：若双端队列满了，则返回&nbsp;<code>true</code>&nbsp;，否则返回 <code>false</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入</strong>
["MyCircularDeque", "insertLast", "insertLast", "insertFront", "insertFront", "getRear", "isFull", "deleteLast", "insertFront", "getFront"]
[[3], [1], [2], [3], [4], [], [], [], [4], []]
<strong>输出</strong>
[null, true, true, true, false, 2, true, true, true, 4]

<strong>解释</strong>
MyCircularDeque circularDeque = new MycircularDeque(3); // 设置容量大小为3
circularDeque.insertLast(1);			        // 返回 true
circularDeque.insertLast(2);			        // 返回 true
circularDeque.insertFront(3);			        // 返回 true
circularDeque.insertFront(4);			        // 已经满了，返回 false
circularDeque.getRear();  				// 返回 2
circularDeque.isFull();				        // 返回 true
circularDeque.deleteLast();			        // 返回 true
circularDeque.insertFront(4);			        // 返回 true
circularDeque.getFront();				// 返回 4
&nbsp;</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= 1000</code></li>
	<li><code>0 &lt;= value &lt;= 1000</code></li>
	<li><code>insertFront</code>,&nbsp;<code>insertLast</code>,&nbsp;<code>deleteFront</code>,&nbsp;<code>deleteLast</code>,&nbsp;<code>getFront</code>,&nbsp;<code>getRear</code>,&nbsp;<code>isEmpty</code>,&nbsp;<code>isFull</code>&nbsp; 调用次数不大于&nbsp;<code>2000</code>&nbsp;次</li>
</ul>

## 解题思路（中文）

### 方法一：数组

> **思考**
>
> 定长循环双端队列要在两端 $O(1)$ 插入删除，并区分空满。链表能做但浪费指针。
>
> 与循环队列相同，用数组加 $\textit{front}$ 与 $\textit{size}$：头插时 $\textit{front}$ 前移一格，尾插写在 $(\textit{front}+\textit{size})\bmod k$。空满仍看 $\textit{size}$。

我们可以使用一个数组来实现循环双端队列。我们维护一个指向队头的指针 $\textit{front}$ 和一个表示队列中元素个数的变量 $\textit{size}$，以及一个表示队列容量的变量 $\textit{capacity}$。我们使用一个数组 $q$ 来存储队列中的元素。

调用 $\textit{insertFront}$ 时，首先检查队列是否已满，如果已满则返回 $\textit{false}$。如果队列不为空，则将 $\textit{front}$ 向前移动一个位置（使用模运算实现循环），然后将新元素插入到 $\textit{front}$ 位置，并将 $\textit{size}$ 加 1。

调用 $\textit{insertLast}$ 时，首先检查队列是否已满，如果已满则返回 $\textit{false}$。如果队列不为空，则计算新元素应该插入的位置（使用 $\textit{front}$ 和 $\textit{size}$ 计算），将新元素插入到该位置，并将 $\textit{size}$ 加 1。

调用 $\textit{deleteFront}$ 时，首先检查队列是否为空，如果为空则返回 $\textit{false}$。如果队列不为空，则将 $\textit{front}$ 向后移动一个位置（使用模运算实现循环），并将 $\textit{size}$ 减 1。

调用 $\textit{deleteLast}$ 时，首先检查队列是否为空，如果为空则返回 $\textit{false}$。如果队列不为空，则将 $\textit{size}$ 减 1。

调用 $\textit{getFront}$ 时，首先检查队列是否为空，如果为空则返回 $-1$。如果队列不为空，则返回 $q[\textit{front}]$。

调用 $\textit{getRear}$ 时，首先检查队列是否为空，如果为空则返回 $-1$。如果队列不为空，则计算队尾元素的位置（使用 $\textit{front}$ 和 $\textit{size}$ 计算），并返回该位置的元素。

调用 $\textit{isEmpty}$ 时，检查 $\textit{size}$ 是否为 $0$。

调用 $\textit{isFull}$ 时，检查 $\textit{size}$ 是否等于 $\textit{capacity}$。

以上操作的时间复杂度均为 $O(1)$，空间复杂度 $O(k)$。其中 $k$ 是队列的容量。

## Solution Explanation (English)

### Solution 1: Array

> **Thinking**
>
> A bounded deque needs $O(1)$ inserts and deletes at both ends and a clear empty/full test. A linked list wastes pointers.
>
> Reuse a ring buffer with $\textit{front}$ and $\textit{size}$: insert-front steps $\textit{front}$ backward, insert-last writes at $(\textit{front}+\textit{size})\bmod k$.

We can use an array to implement the circular deque. We maintain a pointer $\textit{front}$ pointing to the front of the queue, a variable $\textit{size}$ representing the number of elements in the queue, and a variable $\textit{capacity}$ representing the queue's capacity. We use an array $q$ to store the elements.

When $\textit{insertFront}$ is called, we first check if the queue is full; if so, return $\textit{false}$. Otherwise, we move $\textit{front}$ one position forward (using modular arithmetic for circular wrapping), insert the new element at $\textit{front}$, and increment $\textit{size}$ by 1.

When $\textit{insertLast}$ is called, we first check if the queue is full; if so, return $\textit{false}$. Otherwise, we compute the insertion position (using $\textit{front}$ and $\textit{size}$), insert the new element there, and increment $\textit{size}$ by 1.

When $\textit{deleteFront}$ is called, we first check if the queue is empty; if so, return $\textit{false}$. Otherwise, we move $\textit{front}$ one position backward (using modular arithmetic for circular wrapping) and decrement $\textit{size}$ by 1.

When $\textit{deleteLast}$ is called, we first check if the queue is empty; if so, return $\textit{false}$. Otherwise, we decrement $\textit{size}$ by 1.

When $\textit{getFront}$ is called, we first check if the queue is empty; if so, return $-1$. Otherwise, we return $q[\textit{front}]$.

When $\textit{getRear}$ is called, we first check if the queue is empty; if so, return $-1$. Otherwise, we compute the position of the rear element (using $\textit{front}$ and $\textit{size}$) and return the element at that position.

When $\textit{isEmpty}$ is called, we check whether $\textit{size}$ equals $0$.

When $\textit{isFull}$ is called, we check whether $\textit{size}$ equals $\textit{capacity}$.

All operations above have a time complexity of $O(1)$ and a space complexity of $O(k)$, where $k$ is the capacity of the deque.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用双端队列操作"]) --> A{"操作类型?"}
    A -->|"insertFront / Last"| B{"队列是否已满?"}
    B -->|"是"| F(["返回 false"])
    B -->|"否"| C["按头前移或尾算下标写入数组，size 加 1"]
    A -->|"deleteFront / Last"| D{"队列是否为空?"}
    D -->|"是"| F
    D -->|"否"| E["更新头或尾下标，size 减 1"]
    C --> T(["返回 true"])
    E --> T
```

## 代码实现 / Implementation

### JavaScript

> 源码：[641 Design Circular Deque.js](./641%20Design%20Circular%20Deque.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-circular-deque/description/
 */

/**
 * @param {number} k
 */
class MyCircularDeque {
    vals;
    length;
    size;
    start;
    end;
    constructor(k){
        this.vals = new Array(k).fill(0);
        this.start = 0;
        this.end = 0;
        this.length = 0;
        this.size = k;
    }
    insertFront(value) {
        if (this.isFull()) {
            return false;
        }
        if (this.start === 0) {
            this.start = this.size - 1;
        } else {
            this.start--;
        }
        this.vals[this.start] = value;
        this.length++;
        return true;
    }
    insertLast(value) {
        if (this.isFull()) {
            return false;
        }
        this.vals[this.end] = value;
        this.length++;
        if (this.end + 1 === this.size) {
            this.end = 0;
        } else {
            this.end++;
        }
        return true;
    }
    deleteFront() {
        if (this.isEmpty()) {
            return false;
        }
        if (this.start + 1 === this.size) {
            this.start = 0;
        } else {
            this.start++;
        }
        this.length--;
        return true;
    }
    deleteLast() {
        if (this.isEmpty()) {
            return false;
        }
        if (this.end === 0) {
            this.end = this.size - 1;
        } else {
            this.end--;
        }
        this.length--;
        return true;
    }
    getFront() {
        if (this.isEmpty()) {
            return -1;
        }
        return this.vals[this.start];
    }
    getRear() {
        if (this.isEmpty()) {
            return -1;
        }
        if (this.end === 0) {
            return this.vals[this.size - 1];
        }
        return this.vals[this.end - 1];
    }
    isEmpty() {
        return this.length === 0;
    }
    isFull() {
        return this.length === this.size;
    }
}
```

### Go

> 源码：[641 Design Circular Deque.go](./641%20Design%20Circular%20Deque.go)

```go
// @desc see:https://leetcode.com/problems/design-circular-deque/description/

type MyCircularDeque struct {
	q        []int
	size     int
	front    int
	capacity int
}

func Constructor(k int) MyCircularDeque {
	q := make([]int, k)
	return MyCircularDeque{q, 0, 0, k}
}

func (this *MyCircularDeque) InsertFront(value int) bool {
	if this.IsFull() {
		return false
	}
	if !this.IsEmpty() {
		this.front = (this.front - 1 + this.capacity) % this.capacity
	}
	this.q[this.front] = value
	this.size++
	return true
}

func (this *MyCircularDeque) InsertLast(value int) bool {
	if this.IsFull() {
		return false
	}
	idx := (this.front + this.size) % this.capacity
	this.q[idx] = value
	this.size++
	return true
}

func (this *MyCircularDeque) DeleteFront() bool {
	if this.IsEmpty() {
		return false
	}
	this.front = (this.front + 1) % this.capacity
	this.size -= 1
	return true
}

func (this *MyCircularDeque) DeleteLast() bool {
	if this.IsEmpty() {
		return false
	}
	this.size -= 1
	return true
}

func (this *MyCircularDeque) GetFront() int {
	if this.IsEmpty() {
		return -1
	}
	return this.q[this.front]
}

func (this *MyCircularDeque) GetRear() int {
	if this.IsEmpty() {
		return -1
	}
	return this.q[(this.front+this.size-1)%this.capacity]
}

func (this *MyCircularDeque) IsEmpty() bool {
	return this.size == 0
}

func (this *MyCircularDeque) IsFull() bool {
	return this.size == this.capacity
}

/**
 * Your MyCircularDeque object will be instantiated and called as such:
 * obj := Constructor(k);
 * param_1 := obj.InsertFront(value);
 * param_2 := obj.InsertLast(value);
 * param_3 := obj.DeleteFront();
 * param_4 := obj.DeleteLast();
 * param_5 := obj.GetFront();
 * param_6 := obj.GetRear();
 * param_7 := obj.IsEmpty();
 * param_8 := obj.IsFull();
 */
```

### Rust

> 源码：[641 Design Circular Deque.rs](./641%20Design%20Circular%20Deque.rs)

```rust
// @desc see:https://leetcode.com/problems/design-circular-deque/description/

pub struct MyCircularDeque {
    buffer: Box<[i32]>,
    head: usize,
    tail: usize,
}

impl MyCircularDeque {
    fn new(k: i32) -> Self {
        Self {
            buffer: vec![0; (k + 1) as _].into_boxed_slice(),
            head: 0,
            tail: 0,
        }
    }

    fn insert_front(&mut self, value: i32) -> bool {
        if self.is_full() {
            false
        } else {
            if self.head == 0 {
                self.head = self.buffer.len() - 1;
            } else {
                self.head -= 1;
            }

            self.buffer[self.head] = value;

            true
        }
    }

    fn insert_last(&mut self, value: i32) -> bool {
        if self.is_full() {
            false
        } else {
            self.buffer[self.tail] = value;
            self.tail += 1;

            if self.tail == self.buffer.len() {
                self.tail = 0;
            }

            true
        }
    }

    fn delete_front(&mut self) -> bool {
        if self.is_empty() {
            false
        } else {
            self.head += 1;

            if self.head == self.buffer.len() {
                self.head = 0;
            }

            true
        }
    }

    fn delete_last(&mut self) -> bool {
        if self.is_empty() {
            false
        } else {
            if self.tail == 0 {
                self.tail = self.buffer.len() - 1;
            } else {
                self.tail -= 1;
            }

            true
        }
    }

    fn get_front(&self) -> i32 {
        if self.is_empty() { -1 } else { self.buffer[self.head] }
    }

    fn get_rear(&self) -> i32 {
        if self.is_empty() {
            -1
        } else if self.tail == 0 {
            *self.buffer.last().unwrap()
        } else {
            self.buffer[self.tail - 1]
        }
    }

    fn is_empty(&self) -> bool {
        self.head == self.tail
    }

    fn is_full(&self) -> bool {
        if self.head == 0 {
            self.tail + 1 == self.buffer.len()
        } else {
            self.tail + 1 == self.head
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #641](https://leetcode.cn/problems/design-circular-deque/description/) · [LeetCode #641](https://leetcode.com/problems/design-circular-deque/description/)。
