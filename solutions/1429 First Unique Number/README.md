# [1429. 第一个唯一数字 (First Unique Number) 🔒](https://leetcode.cn/problems/first-unique-number/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`队列`、`数组`、`哈希表`、`数据流`
>
> [力扣中文题面](https://leetcode.cn/problems/first-unique-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/first-unique-number/description/) | 源码：[JavaScript](./1429%20First%20Unique%20Number.js) · [Go](./1429%20First%20Unique%20Number.go) · [Rust](./1429%20First%20Unique%20Number.rs)

## 题目描述

<p>给定一系列整数，插入一个队列中，找出队列中第一个唯一整数。</p>

<p>实现 <code>FirstUnique</code> 类：</p>

<ul>
	<li><code>FirstUnique(int[] nums)</code> 用数组里的数字初始化队列。</li>
	<li><code>int showFirstUnique()</code> 返回队列中的<strong> 第一个唯一 </strong>整数的值。如果没有唯一整数，返回 -1。（译者注：此方法不移除队列中的任何元素）</li>
	<li><code>void add(int value)</code> 将 value 插入队列中。</li>
</ul>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["FirstUnique","showFirstUnique","add","showFirstUnique","add","showFirstUnique","add","showFirstUnique"]
[[[2,3,5]],[],[5],[],[2],[],[3],[]]
<strong>输出：</strong>
[null,2,null,2,null,3,null,-1]
<strong>解释：</strong>
FirstUnique firstUnique = new FirstUnique([2,3,5]);
firstUnique.showFirstUnique(); // 返回 2
firstUnique.add(5);            // 此时队列为 [2,3,5,5]
firstUnique.showFirstUnique(); // 返回 2
firstUnique.add(2);            // 此时队列为 [2,3,5,5,2]
firstUnique.showFirstUnique(); // 返回 3
firstUnique.add(3);            // 此时队列为 [2,3,5,5,2,3]
firstUnique.showFirstUnique(); // 返回 -1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>
["FirstUnique","showFirstUnique","add","add","add","add","add","showFirstUnique"]
[[[7,7,7,7,7,7]],[],[7],[3],[3],[7],[17],[]]
<strong>输出：</strong>
[null,-1,null,null,null,null,null,17]
<strong>解释：</strong>
FirstUnique firstUnique = new FirstUnique([7,7,7,7,7,7]);
firstUnique.showFirstUnique(); // 返回 -1
firstUnique.add(7);            // 此时队列为 [7,7,7,7,7,7,7]
firstUnique.add(3);            // 此时队列为 [7,7,7,7,7,7,7,3]
firstUnique.add(3);            // 此时队列为 [7,7,7,7,7,7,7,3,3]
firstUnique.add(7);            // 此时队列为 [7,7,7,7,7,7,7,3,3,7]
firstUnique.add(17);           // 此时队列为 [7,7,7,7,7,7,7,3,3,7,17]
firstUnique.showFirstUnique(); // 返回 17
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>
["FirstUnique","showFirstUnique","add","showFirstUnique"]
[[[809]],[],[809],[]]
<strong>输出：</strong>
[null,809,null,-1]
<strong>解释：</strong>
FirstUnique firstUnique = new FirstUnique([809]);
firstUnique.showFirstUnique(); // 返回 809
firstUnique.add(809);          // 此时队列为 [809,809]
firstUnique.showFirstUnique(); // 返回 -1
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 10^5</code></li>
	<li><code>1 <= nums[i] <= 10^8</code></li>
	<li><code>1 <= value <= 10^8</code></li>
	<li>最多调用 <code>5000</code> 次 <code>showFirstUnique</code> 和 <code>add</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 双端队列

> **思考**
>
> 需要在多次 `add` 后仍能 $O(1)$ 回答「最早出现且只出现一次的数」。仅用计数器无法保留出现顺序，仅用队列则删除中间重复元素不便。
>
> 计数器记录频次，`OrderedDict` 按首次成为唯一的顺序保存当前频次为 $1$ 的键。`add` 时若频次变为 $1$ 则插入，变为 $2$ 则删除；`showFirstUnique` 取字典的第一个键。

我们可以使用哈希表 $\textit{cnt}$ 统计每个数字出现的次数，使用双端队列 $q$ 按顺序维护出现的数字。

调用 `showFirstUnique` 方法时，判断队列 $q$ 的队头元素是否在哈希表 $\textit{cnt}$ 中出现的次数是否为 $1$，如果是，则返回队头元素，否则将队头元素弹出，直到队列为空或者队头元素在哈希表 $\textit{cnt}$ 中出现的次数为 $1$，如果队列为空，则返回 $-1$。

调用 `add` 方法时，将数字加入哈希表 $\textit{cnt}$ 中，并将数字加入队列 $q$ 中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> After many `add`s we must report the oldest value that still occurs once. A counter alone loses order; a queue alone cannot delete a value that just became duplicate.
>
> Count frequencies and keep current uniques in an `OrderedDict`. On `add`, insert when the count becomes $1$ and erase when it becomes $2$. `showFirstUnique` returns the first remaining key.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化数据流 nums"]) --> A["维护频次表 counts、唯一集合 uniqueSet 与队列 queue"]
    A --> B["调用 add(num) 累加 counts 并更新 uniqueSet"]
    B --> C["若 num 首次出现则压入 queue"]
    C --> D["调用 showFirstUnique() 查询首个唯一数"]
    D --> E{"queue 队首元素仍在 uniqueSet 中?"}
    E -->|"否（已重复）"| F["弹出过期队首并继续循环"]
    F --> E
    E -->|"是 / 队列空"| Z(["返回队首元素或 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1429 First Unique Number.js](./1429%20First%20Unique%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/first-unique-number/description/
 */

/**
* @param {number[]} nums
*/
var FirstUnique = function(nums) {
  this.queue = [];
  this.counts = new Map();
  this.uniqueSet = new Set();

  for (const num of nums) {
    this.add(num);
  }
};

/**
* @return {number}
*/
FirstUnique.prototype.showFirstUnique = function() {
  while (this.queue.length > 0 && !this.uniqueSet.has(this.queue[0])) {
    this.queue.shift();
  }
  return this.queue.length > 0 ? this.queue[0] : -1;
};

/**
* @param {number} value
* @return {void}
*/
FirstUnique.prototype.add = function(value) {
  const count = this.counts.get(value) || 0;
  this.counts.set(value, count + 1);

  if (count === 0) {
    this.queue.push(value);
    this.uniqueSet.add(value);
  } else if (count === 1) {
    this.uniqueSet.delete(value);
  }
};
```

### Go

> 源码：[1429 First Unique Number.go](./1429%20First%20Unique%20Number.go)

```go
// @desc see:https://leetcode.com/problems/first-unique-number/description/

type FirstUnique struct {
	cnt map[int]int
	q   []int
}

func Constructor(nums []int) FirstUnique {
	cnt := map[int]int{}
	for _, v := range nums {
		cnt[v]++
	}
	return FirstUnique{cnt, nums}
}

func (this *FirstUnique) ShowFirstUnique() int {
	for len(this.q) > 0 && this.cnt[this.q[0]] != 1 {
		this.q = this.q[1:]
	}
	if len(this.q) > 0 {
		return this.q[0]
	}
	return -1
}

func (this *FirstUnique) Add(value int) {
	this.cnt[value]++
	this.q = append(this.q, value)
}

/**
 * Your FirstUnique object will be instantiated and called as such:
 * obj := Constructor(nums);
 * param_1 := obj.ShowFirstUnique();
 * obj.Add(value);
 */
```

### Rust

> 源码：[1429 First Unique Number.rs](./1429%20First%20Unique%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/first-unique-number/description/

use std::cmp::Reverse;
use std::collections::BinaryHeap;
use std::collections::HashMap;

type Pair = (Reverse<usize>, i32);

#[derive(Default)]
struct FirstUnique {
    counts: HashMap<i32, usize>,
    queue: BinaryHeap<Pair>,
    id: usize,
}

impl FirstUnique {
    fn new(nums: Vec<i32>) -> Self {
        let mut res = FirstUnique::default();
        for x in nums {
            res.add(x);
        }
        res
    }

    fn add(&mut self, value: i32) {
        let count = self.counts.entry(value).or_default();
        *count += 1;
        self.id += 1;
        self.queue.push((Reverse(self.id), value));
    }

    fn show_first_unique(&mut self) -> i32 {
        while let Some(first) = self.queue.pop() {
            let value = first.1;
            if self.counts[&value] == 1 {
                self.queue.push(first);
                return value;
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1429](https://leetcode.cn/problems/first-unique-number/description/) · [LeetCode #1429](https://leetcode.com/problems/first-unique-number/description/)。
