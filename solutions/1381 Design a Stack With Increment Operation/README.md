# [1381. 设计一个支持增量操作的栈 (Design a Stack With Increment Operation)](https://leetcode.cn/problems/design-a-stack-with-increment-operation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`设计`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/design-a-stack-with-increment-operation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-a-stack-with-increment-operation/description/) | 源码：[JavaScript](./1381%20Design%20a%20Stack%20With%20Increment%20Operation.js) · [Go](./1381%20Design%20a%20Stack%20With%20Increment%20Operation.go) · [Rust](./1381%20Design%20a%20Stack%20With%20Increment%20Operation.rs)

## 题目描述

<p>请你设计一个支持对其元素进行增量操作的栈。</p>

<p>实现自定义栈类 <code>CustomStack</code> ：</p>

<ul>
	<li><code>CustomStack(int maxSize)</code>：用 <code>maxSize</code> 初始化对象，<code>maxSize</code> 是栈中最多能容纳的元素数量。</li>
	<li><code>void push(int x)</code>：如果栈还未增长到 <code>maxSize</code> ，就将 <code>x</code> 添加到栈顶。</li>
	<li><code>int pop()</code>：弹出栈顶元素，并返回栈顶的值，或栈为空时返回 <strong>-1</strong> 。</li>
	<li><code>void inc(int k, int val)</code>：栈底的 <code>k</code> 个元素的值都增加 <code>val</code> 。如果栈中元素总数小于 <code>k</code> ，则栈中的所有元素都增加 <code>val</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
["CustomStack","push","push","pop","push","push","push","increment","increment","pop","pop","pop","pop"]
[[3],[1],[2],[],[2],[3],[4],[5,100],[2,100],[],[],[],[]]
<strong>输出：</strong>
[null,null,null,2,null,null,null,null,null,103,202,201,-1]
<strong>解释：</strong>
CustomStack stk = new CustomStack(3); // 栈是空的 []
stk.push(1);                          // 栈变为 [1]
stk.push(2);                          // 栈变为 [1, 2]
stk.pop();                            // 返回 2 --&gt; 返回栈顶值 2，栈变为 [1]
stk.push(2);                          // 栈变为 [1, 2]
stk.push(3);                          // 栈变为 [1, 2, 3]
stk.push(4);                          // 栈仍然是 [1, 2, 3]，不能添加其他元素使栈大小变为 4
stk.increment(5, 100);                // 栈变为 [101, 102, 103]
stk.increment(2, 100);                // 栈变为 [201, 202, 103]
stk.pop();                            // 返回 103 --&gt; 返回栈顶值 103，栈变为 [201, 202]
stk.pop();                            // 返回 202 --&gt; 返回栈顶值 202，栈变为 [201]
stk.pop();                            // 返回 201 --&gt; 返回栈顶值 201，栈变为 []
stk.pop();                            // 返回 -1 --&gt; 栈为空，返回 -1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= maxSize, x, k &lt;= 1000</code></li>
	<li><code>0 &lt;= val &lt;= 100</code></li>
	<li>每种方法 <code>increment</code>，<code>push</code> 以及 <code>pop</code> 分别最多调用 <code>1000</code> 次</li>
</ul>

## 解题思路（中文）

### 方法一：数组模拟

> **思考**
>
> $\textit{increment}$ 要把栈底 $k$ 个元素都加 $\textit{val}$。若每次扫描栈内，三种操作各 $10^3$ 次尚可，但可以做到 $O(1)$：差分数组 $\textit{add}[i]$ 表示位置 $i$ 及以下应加的增量。增量记在第 $\min(k,\textit{size})-1$ 位；弹出时把该位增量传给下一层并清零，使懒标记随出栈下沉。

我们可以用一个数组 $\textit{stk}$ 来模拟栈，用一个整数 $i$ 表示下一个入栈的元素位置。另外，我们还需要一个数组 $\textit{add}$ 来记录每个位置上的增量累加值。

调用 $\textit{push}(x)$ 时，如果 $i \lt \textit{maxSize}$，我们将 $x$ 放入 $\textit{stk}[i]$ 中，并将 $i$ 加一。

调用 $\textit{pop}()$ 时，如果 $i \leq 0$，说明栈为空，返回 $-1$。否则我们将 $i$ 减一，答案为 $\textit{stk}[i] + \textit{add}[i]$，然后我们将 $\textit{add}[i - 1]$ 加上 $\textit{add}[i]$，并将 $\textit{add}[i]$ 清零。最后返回答案。

调用 $\textit{increment}(k, \textit{val})$ 时，如果 $i \gt 0$，我们将 $\textit{add}[\min(i, k) - 1]$ 加上 $\textit{val}$。

时间复杂度 $O(1)$，空间复杂度 $O(n)$。其中 $n$ 是栈的最大容量。

## Solution Explanation (English)

### Solution 1: Array Simulation

> **Thinking**
>
> $\textit{increment}$ adds $\textit{val}$ to the bottom $k$ entries. Scanning the stack is fine for $10^3$ calls, yet $O(1)$ is possible: $\textit{add}[i]$ is a lazy increment for index $i$ and below. The update lands on $\min(k,\textit{size})-1$; a pop forwards that increment one slot down and clears it.

We can use an array $\textit{stk}$ to simulate the stack, and an integer $i$ to represent the position of the next element to be pushed into the stack. In addition, we need another array $\textit{add}$ to record the cumulative increment value at each position.

When calling $\textit{push}(x)$, if $i < \textit{maxSize}$, we put $x$ into $\textit{stk}[i]$ and increment $i$ by one.

When calling $\textit{pop}()$, if $i \leq 0$, it means the stack is empty, so we return $-1$. Otherwise, we decrement $i$ by one, and the answer is $\textit{stk}[i] + \textit{add}[i]$. Then we add $\textit{add}[i]$ to $\textit{add}[i - 1]$, and set $\textit{add}[i]$ to zero. Finally, we return the answer.

When calling $\textit{increment}(k, \textit{val})$, if $i > 0$, we add $\textit{val}$ to $\textit{add}[\min(i, k) - 1]$.

The time complexity is $O(1)$, and the space complexity is $O(n)$, where $n$ is the maximum capacity of the stack.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化定长栈 stk 与增量数组 add"]) --> A{"操作类型?"}
    A -->|"push(x)"| B["栈未满则压入 x 且指针 i 加 1"]
    A -->|"increment(k, val)"| C["将增量记在底部第 min(k, i)-1 位的 add 中"]
    A -->|"pop()"| D{"栈空 i ≤ 0?"}
    D -->|"是"| E(["返回 -1"])
    D -->|"否"| F["取 stk[top]+add[top], 将 add[top] 下沉给 top-1 并清零"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1381 Design a Stack With Increment Operation.js](./1381%20Design%20a%20Stack%20With%20Increment%20Operation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-a-stack-with-increment-operation/description/
 */

/**
 * @param {number} maxSize
 */
class CustomStack {
    stk;
    add;
    i;
    constructor(maxSize){
        this.stk = Array(maxSize).fill(0);
        this.add = Array(maxSize).fill(0);
        this.i = 0;
    }
    push(x) {
        if (this.i < this.stk.length) {
            this.stk[this.i++] = x;
        }
    }
    pop() {
        if (this.i <= 0) {
            return -1;
        }
        const ans = this.stk[--this.i] + this.add[this.i];
        if (this.i > 0) {
            this.add[this.i - 1] += this.add[this.i];
        }
        this.add[this.i] = 0;
        return ans;
    }
    increment(k, val) {
        if (this.i > 0) {
            this.add[Math.min(this.i, k) - 1] += val;
        }
    }
}
```

### Go

> 源码：[1381 Design a Stack With Increment Operation.go](./1381%20Design%20a%20Stack%20With%20Increment%20Operation.go)

```go
// @desc see:https://leetcode.com/problems/design-a-stack-with-increment-operation/description/

type CustomStack struct {
	stk []int
	add []int
	i   int
}

func Constructor(maxSize int) CustomStack {
	return CustomStack{make([]int, maxSize), make([]int, maxSize), 0}
}

func (this *CustomStack) Push(x int) {
	if this.i < len(this.stk) {
		this.stk[this.i] = x
		this.i++
	}
}

func (this *CustomStack) Pop() int {
	if this.i <= 0 {
		return -1
	}
	this.i--
	ans := this.stk[this.i] + this.add[this.i]
	if this.i > 0 {
		this.add[this.i-1] += this.add[this.i]
	}
	this.add[this.i] = 0
	return ans
}

func (this *CustomStack) Increment(k int, val int) {
	if this.i > 0 {
		this.add[min(k, this.i)-1] += val
	}
}

/**
 * Your CustomStack object will be instantiated and called as such:
 * obj := Constructor(maxSize);
 * obj.Push(x);
 * param_2 := obj.Pop();
 * obj.Increment(k,val);
 */
```

### Rust

> 源码：[1381 Design a Stack With Increment Operation.rs](./1381%20Design%20a%20Stack%20With%20Increment%20Operation.rs)

```rust
// @desc see:https://leetcode.com/problems/design-a-stack-with-increment-operation/description/

pub struct CustomStack {
    buffer: Box<[(i32, i32)]>,
    length: usize,
}

impl CustomStack {
    fn new(max_size: i32) -> Self {
        Self {
            buffer: vec![(0, 0); max_size as _].into_boxed_slice(),
            length: 0,
        }
    }

    fn push(&mut self, x: i32) {
        if let Some(slot) = self.buffer.get_mut(self.length) {
            *slot = (x, 0);

            self.length += 1;
        }
    }

    fn pop(&mut self) -> i32 {
        if let Some(&top) = self.buffer.get(self.length.wrapping_sub(1)) {
            self.length -= 1;

            if let Some(new_top) = self.buffer.get_mut(self.length.wrapping_sub(1)) {
                new_top.1 += top.1;
            }

            top.0 + top.1
        } else {
            -1
        }
    }

    fn increment(&mut self, k: i32, val: i32) {
        if let Some((_, extra)) = self
            .buffer
            .get_mut((k.cast_unsigned() as usize).min(self.length).wrapping_sub(1))
        {
            *extra += val;
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1381](https://leetcode.cn/problems/design-a-stack-with-increment-operation/description/) · [LeetCode #1381](https://leetcode.com/problems/design-a-stack-with-increment-operation/description/)。
