# [381. O(1) 时间插入、删除和获取随机元素 - 允许重复 (Insert Delete GetRandom O(1) - Duplicates allowed)](https://leetcode.cn/problems/insert-delete-getrandom-o1-duplicates-allowed/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`数学`、`随机化`
>
> [力扣中文题面](https://leetcode.cn/problems/insert-delete-getrandom-o1-duplicates-allowed/description/) · [LeetCode 英文题面](https://leetcode.com/problems/insert-delete-getrandom-o1-duplicates-allowed/description/) | 源码：[JavaScript](./381%20Insert%20Delete%20GetRandom%20O%281%29%20-%20Duplicates%20allowed.js) · [Go](./381%20Insert%20Delete%20GetRandom%20O%281%29%20-%20Duplicates%20allowed.go) · [Rust](./381%20Insert%20Delete%20GetRandom%20O%281%29%20-%20Duplicates%20allowed.rs)

## 题目描述

<p><code>RandomizedCollection</code> 是一种包含数字集合(可能是重复的)的数据结构。它应该支持插入和删除特定元素，以及删除随机元素。</p>

<p>实现 <code>RandomizedCollection</code> 类:</p>

<ul>
	<li><code>RandomizedCollection()</code>初始化空的 <code>RandomizedCollection</code> 对象。</li>
	<li><code>bool insert(int val)</code>&nbsp;将一个 <code>val</code> 项插入到集合中，即使该项已经存在。如果该项不存在，则返回 <code>true</code> ，否则返回 <code>false</code> 。</li>
	<li><code>bool remove(int val)</code>&nbsp;如果存在，从集合中移除一个 <code>val</code> 项。如果该项存在，则返回 <code>true</code> ，否则返回 <code>false</code> 。注意，如果 <code>val</code> 在集合中出现多次，我们只删除其中一个。</li>
	<li><code>int getRandom()</code> 从当前的多个元素集合中返回一个随机元素。每个元素被返回的概率与集合中包含的相同值的数量 <strong>线性相关</strong> 。</li>
</ul>

<p>您必须实现类的函数，使每个函数的 <strong>平均</strong> 时间复杂度为 <code>O(1)</code> 。</p>

<p><strong>注意：</strong>生成测试用例时，只有在 <code>RandomizedCollection</code> 中 <strong>至少有一项</strong> 时，才会调用 <code>getRandom</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入</strong>
["RandomizedCollection", "insert", "insert", "insert", "getRandom", "remove", "getRandom"]
[[], [1], [1], [2], [], [1], []]
<strong>输出</strong>
[null, true, false, true, 2, true, 1]

<strong>解释</strong>
RandomizedCollection collection = new RandomizedCollection();// 初始化一个空的集合。
collection.insert(1);   // 返回 true，因为集合不包含 1。
                        // 将 1 插入到集合中。
collection.insert(1);   // 返回 false，因为集合包含 1。
&nbsp;                       // 将另一个 1 插入到集合中。集合现在包含 [1,1]。
collection.insert(2);   // 返回 true，因为集合不包含 2。
&nbsp;                       // 将 2 插入到集合中。集合现在包含 [1,1,2]。
collection.getRandom(); // getRandom 应当:
&nbsp;                       // 有 2/3 的概率返回 1,
&nbsp;                       // 1/3 的概率返回 2。
collection.remove(1);   // 返回 true，因为集合包含 1。
&nbsp;                       // 从集合中移除 1。集合现在包含 [1,2]。
collection.getRandom(); // getRandom 应该返回 1 或 2，两者的可能性相同。</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>-2<sup>31</sup>&nbsp;&lt;= val &lt;= 2<sup>31</sup>&nbsp;- 1</code></li>
	<li><code>insert</code>,&nbsp;<code>remove</code>&nbsp;和&nbsp;<code>getRandom</code>&nbsp;最多 <strong>总共</strong> 被调用&nbsp;<code>2 * 10<sup>5</sup></code>&nbsp;次</li>
	<li>当调用 <code>getRandom</code> 时，数据结构中 <strong>至少有一个</strong> 元素</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 相对 380 允许重复。同一值可占多个下标，哈希值到下标集合。
>
> 插入把新下标加入该值的集合。删除任取一个下标，与末尾交换，并从两值的集合中改写下标。随机仍在数组上均匀取样，重复值自然权重大。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Unlike 380, duplicates are allowed. One value may occupy many indices, so the map stores a set of positions.
>
> Insert adds the new index to that set. Delete takes any index, swaps with the tail, and updates both values’ sets. Random still samples the array, so duplicates are naturally heavier.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化数组 values 与值到下标集合映射 positions"]) --> A{"当前调用操作?"}
    A -->|"insert(val)"| B["追加到 values 末尾并将新下标加入 positions[val]"]
    A -->|"remove(val)"| C["从 positions[val] 取一下标与末尾元素交换"]
    C --> D["更新被换末尾元素的下标集合并弹出末尾"]
    A -->|"getRandom"| E["按数组长度等概率随机取下标返回"]
    B --> Z(["返回操作结果"])
    D --> Z
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[381 Insert Delete GetRandom O(1) - Duplicates allowed.js](./381%20Insert%20Delete%20GetRandom%20O%281%29%20-%20Duplicates%20allowed.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/insert-delete-getrandom-o1-duplicates-allowed/description/
 */

var RandomizedCollection = function () {
  this.values = [];
  this.positions = new Map();
};

/** 
 * @param {number} val
 * @return {boolean}
 */
RandomizedCollection.prototype.insert = function (val) {
  if (!this.positions.has(val)) this.positions.set(val, new Set());
  const set = this.positions.get(val), absent = set.size === 0;
  set.add(this.values.length);
  this.values.push(val);
  return absent;
};

/** 
 * @param {number} val
 * @return {boolean}
 */
RandomizedCollection.prototype.remove = function (val) {
  const set = this.positions.get(val);
  if (!set || set.size === 0) return false;
  const i = set.values().next().value;
  set.delete(i);
  const lastIndex = this.values.length - 1, last = this.values[lastIndex];
  if (i !== lastIndex) {
    this.values[i] = last;
    const lastSet = this.positions.get(last);
    lastSet.delete(lastIndex);
    lastSet.add(i);
  }
  this.values.pop();
  return true;
};

/**
 * @return {number}
 */
RandomizedCollection.prototype.getRandom = function () {
  return this.values[Math.floor(Math.random() * this.values.length)];
};
```

### Go

> 源码：[381 Insert Delete GetRandom O(1) - Duplicates allowed.go](./381%20Insert%20Delete%20GetRandom%20O%281%29%20-%20Duplicates%20allowed.go)

```go
// @desc see:https://leetcode.com/problems/insert-delete-getrandom-o1-duplicates-allowed/description/

import "math/rand"

type RandomizedCollection struct {
	values    []int
	positions map[int]map[int]struct{}
}

func Constructor() RandomizedCollection {
	return RandomizedCollection{
		positions: make(map[int]map[int]struct{}),
	}
}

func (this *RandomizedCollection) Insert(val int) bool {
	set := this.positions[val]
	if set == nil {
		set = make(map[int]struct{})
		this.positions[val] = set
	}
	absent := len(set) == 0
	set[len(this.values)] = struct{}{}
	this.values = append(this.values, val)
	return absent
}

func (this *RandomizedCollection) Remove(val int) bool {
	set := this.positions[val]
	if len(set) == 0 {
		return false
	}
	var idx int
	for k := range set {
		idx = k
		break
	}
	delete(set, idx)

	lastIdx := len(this.values) - 1
	lastVal := this.values[lastIdx]
	if idx != lastIdx {
		this.values[idx] = lastVal
		lastSet := this.positions[lastVal]
		delete(lastSet, lastIdx)
		lastSet[idx] = struct{}{}
	}
	this.values = this.values[:lastIdx]
	return true
}

func (this *RandomizedCollection) GetRandom() int {
	return this.values[rand.Intn(len(this.values))]
}
```

### Rust

> 源码：[381 Insert Delete GetRandom O(1) - Duplicates allowed.rs](./381%20Insert%20Delete%20GetRandom%20O%281%29%20-%20Duplicates%20allowed.rs)

```rust
// @desc see:https://leetcode.com/problems/insert-delete-getrandom-o1-duplicates-allowed/description/

use std::collections::{HashMap, HashSet};

struct RandomizedCollection {
    seed: u64,
    numbers: Vec<i32>,
    map: HashMap<i32, HashSet<usize>>,
}

impl RandomizedCollection {
    fn new() -> Self {
        Self {
            seed: 0x9e3779b97f4a7c15,
            numbers: Vec::new(),
            map: HashMap::new(),
        }
    }

    fn next_u64(&mut self) -> u64 {
        let mut x = self.seed;
        x ^= x << 13;
        x ^= x >> 7;
        x ^= x << 17;
        self.seed = x;
        x
    }

    fn insert(&mut self, val: i32) -> bool {
        let idx = self.numbers.len();
        self.numbers.push(val);
        let entry = self.map.entry(val).or_default();
        let first = entry.is_empty();
        entry.insert(idx);
        first
    }

    fn remove(&mut self, val: i32) -> bool {
        let Some(indices) = self.map.get_mut(&val) else {
            return false;
        };
        let Some(&idx) = indices.iter().next() else {
            return false;
        };
        indices.remove(&idx);
        let last_idx = self.numbers.len() - 1;
        let last_val = self.numbers[last_idx];
        if idx != last_idx {
            self.numbers[idx] = last_val;
            if let Some(last_set) = self.map.get_mut(&last_val) {
                last_set.remove(&last_idx);
                last_set.insert(idx);
            }
        }
        self.numbers.pop();
        if self.map.get(&val).is_some_and(|s| s.is_empty()) {
            self.map.remove(&val);
        }
        true
    }

    fn get_random(&mut self) -> i32 {
        let idx = (self.next_u64() as usize) % self.numbers.len();
        self.numbers[idx]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #381](https://leetcode.cn/problems/insert-delete-getrandom-o1-duplicates-allowed/description/) · [LeetCode #381](https://leetcode.com/problems/insert-delete-getrandom-o1-duplicates-allowed/description/)。
