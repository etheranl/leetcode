# [281. 锯齿迭代器 (Zigzag Iterator) 🔒](https://leetcode.cn/problems/zigzag-iterator/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`队列`、`数组`、`迭代器`
>
> [力扣中文题面](https://leetcode.cn/problems/zigzag-iterator/description/) · [LeetCode 英文题面](https://leetcode.com/problems/zigzag-iterator/description/) | 源码：[JavaScript](./281%20Zigzag%20Iterator.js) · [Go](./281%20Zigzag%20Iterator.go) · [Rust](./281%20Zigzag%20Iterator.rs)

## 题目描述

<p>给出两个整数向量&nbsp;<code>v1</code>&nbsp;和&nbsp;<code>v2</code>，请你实现一个迭代器，交替返回它们的元素。</p>

<p>实现&nbsp;<code>ZigzagIterator</code>&nbsp;类：</p>

<ul>
	<li><code>ZigzagIterator(List&lt;int&gt; v1, List&lt;int&gt; v2)</code>&nbsp;用两个向量&nbsp;<code>v1</code>&nbsp;和&nbsp;<code>v2</code>&nbsp;初始化对象。</li>
	<li><code>boolean hasNext()</code>&nbsp;如果迭代器还有元素返回&nbsp;<code>true</code>，否则返回 <code>false</code>。</li>
	<li><code>int next()</code>&nbsp;返回迭代器的当前元素并将迭代器移动到下一个元素。</li>
</ul>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入：</strong>v1 = [1,2], v2 = [3,4,5,6]
<strong>输出：</strong>[1,3,2,4,5,6]
<strong>解释：</strong>通过重复调用 next 直到 hasNext 返回 false，那么 next 返回的元素的顺序应该是：[1,3,2,4,5,6]。
</pre>

<p><strong class="example">示例 2:</strong></p>

<pre>
<strong>输入：</strong>v1 = [1], v2 = []
<strong>输出：</strong>[1]
</pre>

<p><strong class="example">示例 3:</strong></p>

<pre>
<strong>输入：</strong>v1 = [], v2 = [1]
<strong>输出：</strong>[1]
</pre>

<p><strong>拓展：</strong>假如给你&nbsp;<code>k</code>&nbsp;个向量呢？你的代码在这种情况下的扩展性又会如何呢?</p>

<p><strong>拓展声明：</strong><br />
&nbsp;“锯齿” 顺序对于&nbsp;<code>k &gt; 2</code>&nbsp;的情况定义可能会有些歧义。所以，假如你觉得 “锯齿” 这个表述不妥，也可以认为这是一种&nbsp;“循环”。例如：</p>

<pre>
<strong>输入：</strong>v1 = [1,2,3], v2 = [4,5,6,7], v3 = [8,9]
<strong>输出：</strong>[1,4,8,2,5,9,3,6,7]
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 交替输出两个向量，某侧耗尽后应跳到另一侧。用当前向量下标 $\textit{cur}$ 与各自指针，取完后 $\textit{cur}$ 模 $2$ 前进。
>
> $\textit{hasNext}$ 在当前向量用尽时循环换到下一个，若转回起点则已空。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We emit two vectors in lockstep and skip a side that is exhausted. $\textit{cur}$ names the active vector and each has its own index; after a read, $\textit{cur}$ advances modulo $2$.
>
> $\textit{hasNext}$ rotates $\textit{cur}$ while the current list is spent; returning to the start means both are empty.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化队列 queue"]) --> A["将非空向量 [vec, 0] 依次入队"]
    A --> B{"调用 next 或 hasNext?"}
    B -->|"hasNext"| C(["返回 queue 非空"])
    B -->|"next"| D["弹出队头 [vec, idx] 并取 vec[idx]"]
    D --> E{"idx + 1 小于 vec 长度?"}
    E -->|"是"| F["将 [vec, idx + 1] 重新入队尾"]
    E -->|"否"| Z(["返回取出的元素值"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[281 Zigzag Iterator.js](./281%20Zigzag%20Iterator.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/zigzag-iterator/description/
 */

/**
 * @constructor
 * @param {Integer[]} v1
 * @param {Integer[]} v2
 */
var ZigzagIterator = function ZigzagIterator(v1, v2) {
  this.queue = [];
  if (v1.length) this.queue.push([v1, 0]);
  if (v2.length) this.queue.push([v2, 0]);
};

/**
 * @this ZigzagIterator
 * @returns {boolean}
 */
ZigzagIterator.prototype.hasNext = function hasNext() {
  return this.queue.length > 0;
};

/**
 * @this ZigzagIterator
 * @returns {integer}
 */
ZigzagIterator.prototype.next = function next() {
  const [vector, index] = this.queue.shift();
  const value = vector[index];

  if (index + 1 < vector.length) {
    this.queue.push([vector, index + 1]);
  }

  return value;
};
```

### Go

> 源码：[281 Zigzag Iterator.go](./281%20Zigzag%20Iterator.go)

```go
// @desc see:https://leetcode.com/problems/zigzag-iterator/description/

type ZigzagIterator struct {
	cur     int
	size    int
	indexes []int
	vectors [][]int
}

func Constructor(v1, v2 []int) *ZigzagIterator {
	return &ZigzagIterator{
		cur:     0,
		size:    2,
		indexes: []int{0, 0},
		vectors: [][]int{v1, v2},
	}
}

func (this *ZigzagIterator) next() int {
	vector := this.vectors[this.cur]
	index := this.indexes[this.cur]
	res := vector[index]
	this.indexes[this.cur]++
	this.cur = (this.cur + 1) % this.size
	return res
}

func (this *ZigzagIterator) hasNext() bool {
	start := this.cur
	for this.indexes[this.cur] == len(this.vectors[this.cur]) {
		this.cur = (this.cur + 1) % this.size
		if start == this.cur {
			return false
		}
	}
	return true
}

/**
 * Your ZigzagIterator object will be instantiated and called as such:
 * obj := Constructor(param_1, param_2);
 * for obj.hasNext() {
 *	 ans = append(ans, obj.next())
 * }
 */
```

### Rust

> 源码：[281 Zigzag Iterator.rs](./281%20Zigzag%20Iterator.rs)

```rust
// @desc see:https://leetcode.com/problems/zigzag-iterator/description/

struct ZigzagIterator {
    v1: Vec<i32>,
    v2: Vec<i32>,
    /// `false` represents `v1`, `true` represents `v2`
    flag: bool,
}

impl ZigzagIterator {
    fn new(v1: Vec<i32>, v2: Vec<i32>) -> Self {
        Self {
            v1,
            v2,
            // Initially beginning with `v1`
            flag: false,
        }
    }

    fn next(&mut self) -> i32 {
        if !self.flag {
            // v1
            if self.v1.is_empty() && !self.v2.is_empty() {
                self.flag = true;
                let ret = self.v2.remove(0);
                return ret;
            }
            if self.v2.is_empty() {
                let ret = self.v1.remove(0);
                return ret;
            }
            let ret = self.v1.remove(0);
            self.flag = true;
            return ret;
        } else {
            // v2
            if self.v2.is_empty() && !self.v1.is_empty() {
                self.flag = false;
                let ret = self.v1.remove(0);
                return ret;
            }
            if self.v1.is_empty() {
                let ret = self.v2.remove(0);
                return ret;
            }
            let ret = self.v2.remove(0);
            self.flag = false;
            return ret;
        }
    }

    fn has_next(&self) -> bool {
        !self.v1.is_empty() || !self.v2.is_empty()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #281](https://leetcode.cn/problems/zigzag-iterator/description/) · [LeetCode #281](https://leetcode.com/problems/zigzag-iterator/description/)。
