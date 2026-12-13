# [2336. 无限集中的最小数字 (Smallest Number in Infinite Set)](https://leetcode.cn/problems/smallest-number-in-infinite-set/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`哈希表`、`有序集合`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-number-in-infinite-set/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-number-in-infinite-set/description/) | 源码：[JavaScript](./2336%20Smallest%20Number%20in%20Infinite%20Set.js) · [Go](./2336%20Smallest%20Number%20in%20Infinite%20Set.go) · [Rust](./2336%20Smallest%20Number%20in%20Infinite%20Set.rs)

## 题目描述

<p>现有一个包含所有正整数的集合 <code>[1, 2, 3, 4, 5, ...]</code> 。</p>

<p>实现 <code>SmallestInfiniteSet</code> 类：</p>

<ul>
	<li><code>SmallestInfiniteSet()</code> 初始化 <strong>SmallestInfiniteSet</strong> 对象以包含 <strong>所有</strong> 正整数。</li>
	<li><code>int popSmallest()</code> <strong>移除</strong> 并返回该无限集中的最小整数。</li>
	<li><code>void addBack(int num)</code> 如果正整数 <code>num</code> <strong>不</strong> 存在于无限集中，则将一个 <code>num</code> <strong>添加</strong> 到该无限集中。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入</strong>
["SmallestInfiniteSet", "addBack", "popSmallest", "popSmallest", "popSmallest", "addBack", "popSmallest", "popSmallest", "popSmallest"]
[[], [2], [], [], [], [1], [], [], []]
<strong>输出</strong>
[null, null, 1, 2, 3, null, 1, 4, 5]

<strong>解释</strong>
SmallestInfiniteSet smallestInfiniteSet = new SmallestInfiniteSet();
smallestInfiniteSet.addBack(2);    // 2 已经在集合中，所以不做任何变更。
smallestInfiniteSet.popSmallest(); // 返回 1 ，因为 1 是最小的整数，并将其从集合中移除。
smallestInfiniteSet.popSmallest(); // 返回 2 ，并将其从集合中移除。
smallestInfiniteSet.popSmallest(); // 返回 3 ，并将其从集合中移除。
smallestInfiniteSet.addBack(1);    // 将 1 添加到该集合中。
smallestInfiniteSet.popSmallest(); // 返回 1 ，因为 1 在上一步中被添加到集合中，
                                   // 且 1 是最小的整数，并将其从集合中移除。
smallestInfiniteSet.popSmallest(); // 返回 4 ，并将其从集合中移除。
smallestInfiniteSet.popSmallest(); // 返回 5 ，并将其从集合中移除。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num &lt;= 1000</code></li>
	<li>最多调用 <code>popSmallest</code> 和 <code>addBack</code> 方法 <strong>共计</strong> <code>1000</code> 次</li>
</ul>

## 解题思路（中文）

### 方法一：有序集合 + 模拟

> **思考**
>
> 集合初值为全体正整数，但操作次数与数值均不超过 $1000$，实际只会触及 $[1,1000]$。
>
> 用有序集合存放当前仍在的数。弹出即删最小元，加回即插入；有序性保证每次 $O(\log n)$ 取得最小值。

我们注意到，题目中集合的元素范围是 $[1, 1000]$，并且我们需要支持的操作有：

- `popSmallest`：弹出集合中的最小元素
- `addBack`：向集合中添加元素

因此，我们可以使用有序集合来模拟，不妨记有序集合为 $s$，集合中的元素为 $s_1, s_2, \cdots, s_n$，其中 $n$ 为有序集合中的元素个数。本题中 $n \le 1000$。

我们在初始化时，将 $[1, 1000]$ 中的所有元素加入有序集合中。时间复杂度 $O(n \log n)$。

在 $\textit{popSmallest}$ 操作中，我们只需要弹出有序集合中的第一个元素即可。单次操作时间复杂度 $O(\log n)$。

在 $\textit{addBack}$ 操作中，我们只需要将元素加入有序集合中即可。单次操作时间复杂度 $O(\log n)$。

空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1: Ordered Set + Simulation

> **Thinking**
>
> The set starts as all positive integers, but values and operations stay within $1000$, so only $[1,1000]$ matters.
>
> Keep present numbers in an ordered set. Pop deletes the minimum; add inserts it back. Order gives the minimum in $O(\log n)$.

We note that the range of elements in the set given by the problem is $[1, 1000]$, and the operations we need to support are:

- `popSmallest`: Pop the smallest element from the set
- `addBack`: Add an element back to the set

Therefore, we can use an ordered set to simulate this. Let's denote the ordered set as $s$, and the elements in the set as $s_1, s_2, \cdots, s_n$, where $n$ is the number of elements in the ordered set. In this problem, $n \le 1000$.

During initialization, we add all elements in $[1, 1000]$ to the ordered set. The time complexity is $O(n \log n)$.

In the $\textit{popSmallest}$ operation, we just need to pop the first element from the ordered set. The time complexity for a single operation is $O(\log n)$.

In the $\textit{addBack}$ operation, we just need to add the element back to the ordered set. The time complexity for a single operation is $O(\log n)$.

The space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化集合 [1..1000] 均标记为存在"]) --> A{"当前调用哪个接口?"}
    A -->|"popSmallest"| B["扫描并定位最小的存在元素 num"]
    B --> C["将其标记置为不存在并返回 num"]
    A -->|"addBack(num)"| D["将 num 对应标记重新置为存在"]
    C --> Z(["等待下一次操作"])
    D --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2336 Smallest Number in Infinite Set.js](./2336%20Smallest%20Number%20in%20Infinite%20Set.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-number-in-infinite-set/description/
 */

var SmallestInfiniteSet = function() {
  this.set = new Array(1000).fill(1);
};

/**
 * @return {number}
 */
SmallestInfiniteSet.prototype.popSmallest = function() {
  const num = this.set.findIndex(n => n);
  this.set[num] = 0;
  return num + 1;
};

/**
 * @param {number} num
 * @return {void}
 */
SmallestInfiniteSet.prototype.addBack = function(num) {
  this.set[num - 1] = 1;
};
```

### Go

> 源码：[2336 Smallest Number in Infinite Set.go](./2336%20Smallest%20Number%20in%20Infinite%20Set.go)

```go
// @desc see:https://leetcode.com/problems/smallest-number-in-infinite-set/description/

type SmallestInfiniteSet struct {
	s *treemap.Map
}

func Constructor() SmallestInfiniteSet {
	s := treemap.NewWithIntComparator()
	for i := 1; i <= 1000; i++ {
		s.Put(i, nil)
	}
	return SmallestInfiniteSet{s}
}

func (this *SmallestInfiniteSet) PopSmallest() int {
	x, _ := this.s.Min()
	this.s.Remove(x.(int))
	return x.(int)
}

func (this *SmallestInfiniteSet) AddBack(num int) {
	this.s.Put(num, nil)
}

/**
 * Your SmallestInfiniteSet object will be instantiated and called as such:
 * obj := Constructor();
 * param_1 := obj.PopSmallest();
 * obj.AddBack(num);
 */
```

### Rust

> 源码：[2336 Smallest Number in Infinite Set.rs](./2336%20Smallest%20Number%20in%20Infinite%20Set.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-number-in-infinite-set/description/

use std::collections::BTreeSet;

struct SmallestInfiniteSet {
    s: BTreeSet<i32>,
}

impl SmallestInfiniteSet {
    fn new() -> Self {
        let mut set = BTreeSet::new();
        for i in 1..=1000 {
            set.insert(i);
        }
        SmallestInfiniteSet { s: set }
    }

    fn pop_smallest(&mut self) -> i32 {
        let x = *self.s.iter().next().unwrap();
        self.s.remove(&x);
        x
    }

    fn add_back(&mut self, num: i32) {
        self.s.insert(num);
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2336](https://leetcode.cn/problems/smallest-number-in-infinite-set/description/) · [LeetCode #2336](https://leetcode.com/problems/smallest-number-in-infinite-set/description/)。
