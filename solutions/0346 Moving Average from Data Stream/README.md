# [346. 数据流中的移动平均值 (Moving Average from Data Stream) 🔒](https://leetcode.cn/problems/moving-average-from-data-stream/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`设计`、`队列`、`数组`、`数据流`
>
> [力扣中文题面](https://leetcode.cn/problems/moving-average-from-data-stream/description/) · [LeetCode 英文题面](https://leetcode.com/problems/moving-average-from-data-stream/description/) | 源码：[JavaScript](./346%20Moving%20Average%20from%20Data%20Stream.js) · [Go](./346%20Moving%20Average%20from%20Data%20Stream.go) · [Rust](./346%20Moving%20Average%20from%20Data%20Stream.rs)

## 题目描述

<p>给定一个整数数据流和一个窗口大小，根据该滑动窗口的大小，计算其所有整数的移动平均值。</p>

<p>实现 <code>MovingAverage</code> 类：</p>

<ul>
	<li><code>MovingAverage(int size)</code> 用窗口大小 <code>size</code> 初始化对象。</li>
	<li><code>double next(int val)</code> 计算并返回数据流中最后 <code>size</code> 个值的移动平均值。</li>
</ul>

<p> </p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入：</strong>
["MovingAverage", "next", "next", "next", "next"]
[[3], [1], [10], [3], [5]]
<strong>输出：</strong>
[null, 1.0, 5.5, 4.66667, 6.0]

<strong>解释：</strong>
MovingAverage movingAverage = new MovingAverage(3);
movingAverage.next(1); // 返回 1.0 = 1 / 1
movingAverage.next(10); // 返回 5.5 = (1 + 10) / 2
movingAverage.next(3); // 返回 4.66667 = (1 + 10 + 3) / 3
movingAverage.next(5); // 返回 6.0 = (10 + 3 + 5) / 3
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= size <= 1000</code></li>
	<li><code>-10<sup>5</sup> <= val <= 10<sup>5</sup></code></li>
	<li>最多调用 <code>next</code> 方法 <code>10<sup>4</sup></code> 次</li>
</ul>

## 解题思路（中文）

### 方法一：循环数组

> **思考**
>
> 数据流上固定窗口的平均值。每次重算窗口和为 $O(\textit{size})$。维护和即可 $O(1)$ 更新。
>
> 循环数组记下窗口，下标 $\textit{cnt}\bmod \textit{size}$ 覆盖最旧值：和先减旧加新。平均值为 $s/\min(\textit{cnt},\textit{size})$。

我们定义一个变量 $s$，用于计算当前最后 $\textit{size}$ 个元素的和，用一个变量 $\textit{cnt}$ 记录当前元素的总数。另外，我们用一个长度为 $\textit{size}$ 的数组 $\textit{data}$ 记录每个位置的元素对应的值。

调用 $\textit{next}$ 函数时，我们先计算出 $\textit{val}$ 要存放的下标 $i$，然后我们更新元素和 $s$，并且将下标 $i$ 处的值设置为 $\textit{val}$，同时将元素的个数加一。最后，我们返回 $\frac{s}{\min(\textit{cnt}, \textit{size})}$ 的值即可。

时间复杂度 $O(1)$，空间复杂度 $O(n)$。其中 $n$ 是题目给定的整数 $\textit{size}$。

## Solution Explanation (English)

### Solution 1: Circular Array

> **Thinking**
>
> A moving average over a fixed window. Resumming the window is $O(\textit{size})$. Keep the running sum for $O(1)$ updates.
>
> A circular buffer overwrites index $\textit{cnt}\bmod \textit{size}$: subtract the old value, add the new one. The average is $s/\min(\textit{cnt},\textit{size})$.

We define a variable $s$ to calculate the sum of the last $\textit{size}$ elements, and a variable $\textit{cnt}$ to record the total number of current elements. Additionally, we use an array $\textit{data}$ of length $\textit{size}$ to record the value of each element at each position.

When calling the $\textit{next}$ function, we first calculate the index $i$ where $\textit{val}$ should be stored, then update the sum $s$, set the value at index $i$ to $\textit{val}$, and increment the element count by one. Finally, we return the value of $\frac{s}{\min(\textit{cnt}, \textit{size})}$.

The time complexity is $O(1)$, and the space complexity is $O(n)$, where $n$ is the integer $\textit{size}$ given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化循环数组 data(size), s=0, cnt=0"]) --> A(["接收新数据 next(val)"])
    A --> B["计算覆盖位置 i = cnt % size"]
    B --> C["窗口和更新 s += val - data[i], 覆写 data[i] = val, cnt++"]
    C --> Z(["返回 s / min(cnt, size)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[346 Moving Average from Data Stream.js](./346%20Moving%20Average%20from%20Data%20Stream.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/moving-average-from-data-stream/description/
 */

class MovingAverage {
    s = 0;
    cnt = 0;
    data;
    constructor(size){
        this.data = Array(size).fill(0);
    }
    next(val) {
        const i = this.cnt % this.data.length;
        this.s += val - this.data[i];
        this.data[i] = val;
        this.cnt++;
        return this.s / Math.min(this.cnt, this.data.length);
    }
}
```

### Go

> 源码：[346 Moving Average from Data Stream.go](./346%20Moving%20Average%20from%20Data%20Stream.go)

```go
// @desc see:https://leetcode.com/problems/moving-average-from-data-stream/description/

type MovingAverage struct {
	s    int
	cnt  int
	data []int
}

func Constructor(size int) MovingAverage {
	return MovingAverage{
		data: make([]int, size),
	}
}

func (this *MovingAverage) Next(val int) float64 {
	i := this.cnt % len(this.data)
	this.s += val - this.data[i]
	this.data[i] = val
	this.cnt++
	return float64(this.s) / float64(min(this.cnt, len(this.data)))
}

/**
 * Your MovingAverage object will be instantiated and called as such:
 * obj := Constructor(size);
 * param_1 := obj.Next(val);
 */
```

### Rust

> 源码：[346 Moving Average from Data Stream.rs](./346%20Moving%20Average%20from%20Data%20Stream.rs)

```rust
// @desc see:https://leetcode.com/problems/moving-average-from-data-stream/description/

use std::collections::VecDeque;

struct MovingAverage {
    queue: VecDeque<i32>,
    sum: i32,
    size: usize,
}

impl MovingAverage {
    fn new(size: i32) -> Self {
        MovingAverage {
            queue: VecDeque::new(),
            sum: 0,
            size: size as usize,
        }
    }

    fn next(&mut self, val: i32) -> f64 {
        self.sum += val;
        self.queue.push_back(val);
        if self.queue.len() > self.size {
            if let Some(front) = self.queue.pop_front() {
                self.sum -= front;
            }
        }
        self.sum as f64 / self.queue.len() as f64
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #346](https://leetcode.cn/problems/moving-average-from-data-stream/description/) · [LeetCode #346](https://leetcode.com/problems/moving-average-from-data-stream/description/)。
