# [895. 最大频率栈 (Maximum Frequency Stack)](https://leetcode.cn/problems/maximum-frequency-stack/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`设计`、`哈希表`、`有序集合`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-frequency-stack/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-frequency-stack/description/) | 源码：[JavaScript](./895%20Maximum%20Frequency%20Stack.js) · [Go](./895%20Maximum%20Frequency%20Stack.go) · [Rust](./895%20Maximum%20Frequency%20Stack.rs)

## 题目描述

<p>设计一个类似堆栈的数据结构，将元素推入堆栈，并从堆栈中弹出<strong>出现频率</strong>最高的元素。</p>

<p>实现 <code>FreqStack</code>&nbsp;类:</p>

<ul>
	<li><meta charset="UTF-8" /><code>FreqStack()</code>&nbsp;构造一个空的堆栈。</li>
	<li><meta charset="UTF-8" /><code>void push(int val)</code>&nbsp;将一个整数&nbsp;<code>val</code>&nbsp;压入栈顶。</li>
	<li><meta charset="UTF-8" /><code>int pop()</code>&nbsp;删除并返回堆栈中出现频率最高的元素。
	<ul>
		<li>如果出现频率最高的元素不只一个，则移除并返回最接近栈顶的元素。</li>
	</ul>
	</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["FreqStack","push","push","push","push","push","push","pop","pop","pop","pop"],
[[],[5],[7],[5],[7],[4],[5],[],[],[],[]]
<strong>输出：</strong>[null,null,null,null,null,null,null,5,7,5,4]
<strong>解释：</strong>
FreqStack = new FreqStack();
freqStack.push (5);//堆栈为 [5]
freqStack.push (7);//堆栈是 [5,7]
freqStack.push (5);//堆栈是 [5,7,5]
freqStack.push (7);//堆栈是 [5,7,5,7]
freqStack.push (4);//堆栈是 [5,7,5,7,4]
freqStack.push (5);//堆栈是 [5,7,5,7,4,5]
freqStack.pop ();//返回 5 ，因为 5 出现频率最高。堆栈变成 [5,7,5,7,4]。
freqStack.pop ();//返回 7 ，因为 5 和 7 出现频率最高，但7最接近顶部。堆栈变成 [5,7,5,4]。
freqStack.pop ();//返回 5 ，因为 5 出现频率最高。堆栈变成 [5,7,4]。
freqStack.pop ();//返回 4 ，因为 4, 5 和 7 出现频率最高，但 4 是最接近顶部的。堆栈变成 [5,7]。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= val &lt;= 10<sup>9</sup></code></li>
	<li><code>push</code>&nbsp;和 <code>pop</code>&nbsp;的操作数不大于 <code>2 * 10<sup>4</sup></code>。</li>
	<li>输入保证在调用&nbsp;<code>pop</code>&nbsp;之前堆栈中至少有一个元素。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 优先队列（大根堆）

> **思考**
>
> 弹出当前频率最高且最近压入的值。操作达 $2\cdot 10^4$，每次扫描栈不可行。需要同时知道频率与时间戳。
>
> 哈希表记频率，优先队列存 $(-\textit{freq},-ts,\textit{val})$。弹出堆顶后把该值频率减一；堆中旧记录因频率过时不会再成为堆顶的有效选择。

根据题目描述，我们需要设计一个支持弹出“出现频率最高”的元素的数据结构。如果存在多个元素出现频率相同，那么弹出最接近栈顶的元素。

我们可以使用哈希表 $\textit{cnt}$ 记录每个元素出现的频率，用一个优先队列（大根堆） $q$ 维护元素频率以及对应的压栈时间戳。

执行压栈操作时，我们先将当前时间戳加一，即 $ts \gets ts + 1$；然后将元素 $\textit{val}$ 的频率加一，即 $\textit{cnt}[\textit{val}] \gets \textit{cnt}[\textit{val}] + 1$，最后将三元组 $(\textit{cnt}[\textit{val}], ts, \textit{val})$ 加入优先队列 $q$ 中。压栈操作的时间复杂度为 $O(\log n)$。

执行弹栈操作时，我们直接从优先队列 $q$ 中弹出一个元素即可。由于优先队列 $q$ 中的元素按照频率降序排序，因此弹出的元素一定是出现频率最高的元素。如果存在多个元素出现频率相同，那么弹出最接近栈顶的元素，即弹出时间戳最大的元素。弹出后，我们将弹出元素的频率减一，即 $\textit{cnt}[\textit{val}] \gets \textit{cnt}[\textit{val}] - 1$。弹栈操作的时间复杂度为 $O(\log n)$。

## Solution Explanation (English)

### Solution 1: Hash Table + Priority Queue (Max Heap)

> **Thinking**
>
> Pop the current most frequent value, breaking ties by recency. Up to $2\cdot 10^4$ operations, so scanning the stack is too slow. We need both frequency and a timestamp.
>
> A map stores frequencies; a heap stores $(-\textit{freq},-ts,\textit{val})$. After popping, decrement that value’s frequency. Stale heap entries are left behind and will not be chosen while a newer, higher frequency exists.

According to the problem description, we need to design a data structure that supports popping out the element with the highest frequency. If multiple elements have the same frequency, the element closest to the top of the stack should be popped out.

We can use a hash table $\textit{cnt}$ to record the frequency of each element, and a priority queue (max heap) $q$ to maintain the frequency of elements and their corresponding timestamps.

When performing a push operation, we first increment the current timestamp, i.e., $ts \gets ts + 1$; then we increment the frequency of the element $\textit{val}$, i.e., $\textit{cnt}[\textit{val}] \gets \textit{cnt}[\textit{val}] + 1$, and finally, we add the triplet $(\textit{cnt}[\textit{val}], ts, \textit{val})$ to the priority queue $q$. The time complexity of the push operation is $O(\log n)$.

When performing a pop operation, we directly pop an element from the priority queue $q$. Since the elements in the priority queue $q$ are sorted in descending order of frequency, the popped element is definitely the one with the highest frequency. If multiple elements have the same frequency, the element closest to the top of the stack is popped out, i.e., the element with the largest timestamp is popped out. After popping, we decrement the frequency of the popped element, i.e., $\textit{cnt}[\textit{val}] \gets \textit{cnt}[\textit{val}] - 1$. The time complexity of the pop operation is $O(\log n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化频次表 freq、分组栈 group 与 maxFreq = 0"]) --> A{"执行 push(val) 或 pop()?"}
    A -->|"push(val)"| B["频次 f = freq[val] + 1，更新 freq 与 maxFreq"]
    B --> C["将 val 压入对应频率栈 group[f]"]
    A -->|"pop()"| D["从最高频率栈 group[maxFreq] 弹出栈顶 x"]
    D --> E["令 freq[x] 减 1，若该层栈空则 maxFreq--"]
    E --> Z(["返回弹出元素 x"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[895 Maximum Frequency Stack.js](./895%20Maximum%20Frequency%20Stack.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-frequency-stack/description/
 */

var FreqStack = function() {
  this.frequencyMap = new Map();
  this.groupMap = new Map();
  this.maxFrequency = 0;
};

/**
 * @param {number} val
 * @return {void}
 */
FreqStack.prototype.push = function(val) {
  const frequency = (this.frequencyMap.get(val) || 0) + 1;
  this.frequencyMap.set(val, frequency);
  this.maxFrequency = Math.max(this.maxFrequency, frequency);

  if (!this.groupMap.has(frequency)) {
    this.groupMap.set(frequency, []);
  }
  this.groupMap.get(frequency).push(val);
};

/**
 * @return {number}
 */
FreqStack.prototype.pop = function() {
  const topGroup = this.groupMap.get(this.maxFrequency);
  const val = topGroup.pop();

  this.frequencyMap.set(val, this.maxFrequency - 1);
  if (topGroup.length === 0) {
    this.groupMap.delete(this.maxFrequency);
    this.maxFrequency--;
  }

  return val;
};
```

### Go

> 源码：[895 Maximum Frequency Stack.go](./895%20Maximum%20Frequency%20Stack.go)

```go
// @desc see:https://leetcode.com/problems/maximum-frequency-stack/description/

type FreqStack struct {
	cnt map[int]int
	q   hp
	ts  int
}

func Constructor() FreqStack {
	return FreqStack{map[int]int{}, hp{}, 0}
}

func (this *FreqStack) Push(val int) {
	this.cnt[val]++
	this.ts++
	heap.Push(&this.q, tuple{this.cnt[val], this.ts, val})
}

func (this *FreqStack) Pop() int {
	val := heap.Pop(&this.q).(tuple).val
	this.cnt[val]--
	return val
}

type tuple struct{ cnt, ts, val int }
type hp []tuple

func (h hp) Len() int { return len(h) }
func (h hp) Less(i, j int) bool {
	return h[i].cnt > h[j].cnt || h[i].cnt == h[j].cnt && h[i].ts > h[j].ts
}
func (h hp) Swap(i, j int) { h[i], h[j] = h[j], h[i] }
func (h *hp) Push(v any)   { *h = append(*h, v.(tuple)) }
func (h *hp) Pop() any     { a := *h; v := a[len(a)-1]; *h = a[:len(a)-1]; return v }

/**
 * Your FreqStack object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Push(val);
 * param_2 := obj.Pop();
 */
```

### Rust

> 源码：[895 Maximum Frequency Stack.rs](./895%20Maximum%20Frequency%20Stack.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-frequency-stack/description/

use std::collections::HashMap;

pub struct FreqStack {
    frequencies: HashMap<i32, usize>,
    stacks: Vec<Vec<i32>>,
}

impl FreqStack {
    fn new() -> Self {
        Self {
            frequencies: HashMap::new(),
            stacks: Vec::new(),
        }
    }

    fn push(&mut self, val: i32) {
        let frequency = *self.frequencies.entry(val).and_modify(|count| *count += 1).or_insert(1);

        if let Some(stack) = self.stacks.get_mut(frequency - 1) {
            stack.push(val);
        } else {
            self.stacks.push(vec![val]);
        }
    }

    fn pop(&mut self) -> i32 {
        let frequency_is_one = self.stacks.len() == 1;
        let stack = self.stacks.last_mut().unwrap();
        let result = stack.pop().unwrap();

        if stack.is_empty() {
            self.stacks.pop();
        }

        if frequency_is_one {
            self.frequencies.remove(&result);
        } else {
            *self.frequencies.get_mut(&result).unwrap() -= 1;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #895](https://leetcode.cn/problems/maximum-frequency-stack/description/) · [LeetCode #895](https://leetcode.com/problems/maximum-frequency-stack/description/)。
