# [284. 窥视迭代器 (Peeking Iterator)](https://leetcode.cn/problems/peeking-iterator/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`迭代器`
>
> [力扣中文题面](https://leetcode.cn/problems/peeking-iterator/description/) · [LeetCode 英文题面](https://leetcode.com/problems/peeking-iterator/description/) | 源码：[JavaScript](./284%20Peeking%20Iterator.js) · [Go](./284%20Peeking%20Iterator.go)

## 题目描述

<p>请你在设计一个迭代器，在集成现有迭代器拥有的&nbsp;<code>hasNext</code> 和 <code>next</code> 操作的基础上，还额外支持 <code>peek</code> 操作。</p>

<p>实现 <code>PeekingIterator</code> 类：</p>

<ul>
	<li><code>PeekingIterator(Iterator&lt;int&gt; nums)</code> 使用指定整数迭代器&nbsp;<code>nums</code> 初始化迭代器。</li>
	<li><code>int next()</code> 返回数组中的下一个元素，并将指针移动到下个元素处。</li>
	<li><code>bool hasNext()</code> 如果数组中存在下一个元素，返回 <code>true</code> ；否则，返回 <code>false</code> 。</li>
	<li><code>int peek()</code> 返回数组中的下一个元素，但 <strong>不</strong> 移动指针。</li>
</ul>

<p><strong>注意：</strong>每种语言可能有不同的构造函数和迭代器&nbsp;<code>Iterator</code>，但均支持 <code>int next()</code> 和 <code>boolean hasNext()</code> 函数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["PeekingIterator", "next", "peek", "next", "next", "hasNext"]
[[[1, 2, 3]], [], [], [], [], []]
<strong>输出：</strong>
[null, 1, 2, 2, 3, false]

<strong>解释：</strong>
PeekingIterator peekingIterator = new PeekingIterator([1, 2, 3]); // [<u><strong>1</strong></u>,2,3]
peekingIterator.next();    // 返回 1 ，指针移动到下一个元素 [1,<u><strong>2</strong></u>,3]
peekingIterator.peek();    // 返回 2 ，指针未发生移动 [1,<u><strong>2</strong></u>,3]
peekingIterator.next();    // 返回 2 ，指针移动到下一个元素 [1,2,<u><strong>3</strong></u>]
peekingIterator.next();    // 返回 3 ，指针移动到下一个元素 [1,2,3]
peekingIterator.hasNext(); // 返回 False
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
	<li>对 <code>next</code> 和 <code>peek</code> 的调用均有效</li>
	<li><code>next</code>、<code>hasNext</code> 和 <code>peek </code>最多调用&nbsp; <code>1000</code> 次</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你将如何拓展你的设计？使之变得通用化，从而适应所有的类型，而不只是整数型？</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 底层迭代器的 $\textit{next}$ 会消耗元素，peek 却不能前进。缓存一次预读即可。
>
> $\textit{peek}$ 在尚未缓存时调用底层 $\textit{next}$ 并记下； $\textit{next}$ 优先返回缓存； $\textit{hasNext}$ 看缓存或底层是否还有。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The wrapped iterator’s $\textit{next}$ consumes a value, but peek must not. One cached lookahead is enough.
>
> $\textit{peek}$ fills the cache from the inner $\textit{next}$; $\textit{next}$ returns the cache if present; $\textit{hasNext}$ is true if the cache or the inner iterator still has an item.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["封装底层迭代器 iter"]) --> A["维护预读缓存 cache 与 hasCache 标记"]
    A --> B{"调用何种操作?"}
    B -->|"peek"| C["若无缓存则预读 iter.next 存入 cache 并返回"]
    B -->|"next"| D["优先取出并清空 cache, 否则直接 iter.next"]
    B -->|"hasNext"| E(["返回 hasCache 或 iter.hasNext"])
    C --> Z(["返回结果"])
    D --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[284 Peeking Iterator.js](./284%20Peeking%20Iterator.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/peeking-iterator/description/
 */

/**
 * // This is the Iterator's API interface.
 * // You should not implement it, or speculate about its implementation.
 * function Iterator() {
 *    @ return {number}
 *    this.next = function() { // return the next number of the iterator
 *       ...
 *    }; 
 *
 *    @return {boolean}
 *    this.hasNext = function() { // return true if it still has numbers
 *       ...
 *    };
 * };
 */
var PeekingIterator = function (iterator) {
  this.iterator = iterator;
  this.hasPeeked = iterator.hasNext();
  this.peeked = this.hasPeeked ? iterator.next() : null;
};

/**
 * @return {number}
 */
PeekingIterator.prototype.peek = function () {
  return this.peeked;
};

/**
 * @return {number}
 */
PeekingIterator.prototype.next = function () {
  const value = this.peeked;
  this.hasPeeked = this.iterator.hasNext();
  this.peeked = this.hasPeeked ? this.iterator.next() : null;
  return value;
};

/**
 * @return {boolean}
 */
PeekingIterator.prototype.hasNext = function () {
  return this.hasPeeked;
};
```

### Go

> 源码：[284 Peeking Iterator.go](./284%20Peeking%20Iterator.go)

```go
// @desc see:https://leetcode.com/problems/peeking-iterator/description/

/*   Below is the interface for Iterator, which is already defined for you.
 *
 *   type Iterator struct {
 *
 *   }
 *
 *   func (this *Iterator) hasNext() bool {
 *		// Returns true if the iteration has more elements.
 *   }
 *
 *   func (this *Iterator) next() int {
 *		// Returns the next element in the iteration.
 *   }
 */

type PeekingIterator struct {
	iter          *Iterator
	hasPeeked     bool
	peekedElement int
}

func Constructor(iter *Iterator) *PeekingIterator {
	return &PeekingIterator{iter, iter.hasNext(), iter.next()}
}

func (this *PeekingIterator) hasNext() bool {
	return this.hasPeeked || this.iter.hasNext()
}

func (this *PeekingIterator) next() int {
	if !this.hasPeeked {
		return this.iter.next()
	}
	this.hasPeeked = false
	return this.peekedElement
}

func (this *PeekingIterator) peek() int {
	if !this.hasPeeked {
		this.peekedElement = this.iter.next()
		this.hasPeeked = true
	}
	return this.peekedElement
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #284](https://leetcode.cn/problems/peeking-iterator/description/) · [LeetCode #284](https://leetcode.com/problems/peeking-iterator/description/)。
