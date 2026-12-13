# [380. O(1) 时间插入、删除和获取随机元素 (Insert Delete GetRandom O(1))](https://leetcode.cn/problems/insert-delete-getrandom-o1/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`数学`、`随机化`
>
> [力扣中文题面](https://leetcode.cn/problems/insert-delete-getrandom-o1/description/) · [LeetCode 英文题面](https://leetcode.com/problems/insert-delete-getrandom-o1/description/) | 源码：[JavaScript](./380%20Insert%20Delete%20GetRandom%20O%281%29.js) · [Go](./380%20Insert%20Delete%20GetRandom%20O%281%29.go) · [Rust](./380%20Insert%20Delete%20GetRandom%20O%281%29.rs)

## 题目描述

<p>实现<code>RandomizedSet</code> 类：</p>

<div class="original__bRMd">
<div>
<ul>
	<li><code>RandomizedSet()</code> 初始化 <code>RandomizedSet</code> 对象</li>
	<li><code>bool insert(int val)</code> 当元素 <code>val</code> 不存在时，向集合中插入该项，并返回 <code>true</code> ；否则，返回 <code>false</code> 。</li>
	<li><code>bool remove(int val)</code> 当元素 <code>val</code> 存在时，从集合中移除该项，并返回 <code>true</code> ；否则，返回 <code>false</code> 。</li>
	<li><code>int getRandom()</code> 随机返回现有集合中的一项（测试用例保证调用此方法时集合中至少存在一个元素）。每个元素应该有 <strong>相同的概率</strong> 被返回。</li>
</ul>

<p>你必须实现类的所有函数，并满足每个函数的 <strong>平均</strong> 时间复杂度为 <code>O(1)</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入</strong>
["RandomizedSet", "insert", "remove", "insert", "getRandom", "remove", "insert", "getRandom"]
[[], [1], [2], [2], [], [1], [2], []]
<strong>输出</strong>
[null, true, false, true, 2, true, false, 2]

<strong>解释</strong>
RandomizedSet randomizedSet = new RandomizedSet();
randomizedSet.insert(1); // 向集合中插入 1 。返回 true 表示 1 被成功地插入。
randomizedSet.remove(2); // 返回 false ，表示集合中不存在 2 。
randomizedSet.insert(2); // 向集合中插入 2 。返回 true 。集合现在包含 [1,2] 。
randomizedSet.getRandom(); // getRandom 应随机返回 1 或 2 。
randomizedSet.remove(1); // 从集合中移除 1 ，返回 true 。集合现在包含 [2] 。
randomizedSet.insert(2); // 2 已在集合中，所以返回 false 。
randomizedSet.getRandom(); // 由于 2 是集合中唯一的数字，getRandom 总是返回 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>-2<sup>31</sup> &lt;= val &lt;= 2<sup>31</sup> - 1</code></li>
	<li>最多调用 <code>insert</code>、<code>remove</code> 和 <code>getRandom</code> 函数 <code>2 *&nbsp;</code><code>10<sup>5</sup></code> 次</li>
	<li>在调用 <code>getRandom</code> 方法时，数据结构中 <strong>至少存在一个</strong> 元素。</li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：哈希表 + 动态列表

> **思考**
>
> 集合支持插入、删除与等概率随机，均须 $O(1)$。仅哈希表无法按下标随机；仅动态数组删除为 $O(n)$。
>
> 数组存元素，哈希表存下标。插入追加到末尾；删除时与末尾交换再弹出，并更新被换元素的下标。随机即在数组上 `choice`。

我们定义一个动态列表 $q$，用于存储集合中的元素，定义一个哈希表 $d$，用于存储每个元素在 $q$ 中的下标。

插入元素时，如果元素已经存在于哈希表 $d$ 中，直接返回 `false`；否则，我们将元素插入到动态列表 $q$ 的末尾，同时将元素和其在 $q$ 中的下标插入到哈希表 $d$ 中，最后返回 `true`。

删除元素时，如果元素不存在于哈希表 $d$ 中，直接返回 `false`；否则，我们从哈希表中获取元素在列表 $q$ 中的下标 $i$，然后将列表 $q$ 的最后一个元素 $q[-1]$ 与 $q[i]$ 交换，然后将哈希表中 $q[-1]$ 的下标更新为 $i$，最后将 $q$ 的最后一个元素删除，同时将元素从哈希表中删除，最后返回 `true`。

获取随机元素时，我们从动态列表 $q$ 中随机选择一个元素返回即可。

时间复杂度 $O(1)$，空间复杂度 $O(n)$。其中 $n$ 为集合中元素的个数。

## Solution Explanation (English)

### Solution 1: Hash Table + Dynamic List

> **Thinking**
>
> A set with insert, delete, and uniform random, all $O(1)$. A hash map alone has no index; an array alone deletes in $O(n)$.
>
> The array holds values, the map holds indices. Insert appends; delete swaps with the last element, pops, and repairs that index. Random is `choice` on the array.

We define a dynamic list $q$ to store the elements in the set, and a hash table $d$ to store the index of each element in $q$.

When inserting an element, if the element already exists in the hash table $d$, return `false` directly; otherwise, we insert the element into the end of the dynamic list $q$, and insert the element and its index in $q$ into the hash table $d$ at the same time, and finally return `true`.

When deleting an element, if the element does not exist in the hash table $d$, return `false` directly; otherwise, we obtain the index of the element in the list $q$ from the hash table, then swap the last element $q[-1]$ in the list $q$ with $q[i]$, and then update the index of $q[-1]$ in the hash table to $i$. Then delete the last element in $q$, and remove the element from the hash table at the same time, and finally return `true`.

When getting a random element, we can randomly select an element from the dynamic list $q$ and return it.

The time complexity is $O(1)$, and the space complexity is $O(n)$, where $n$ is the number of elements in the set.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化动态数组 values 与下标映射 index"]) --> A{"当前调用操作?"}
    A -->|"insert(val)"| B["若不存在则追加至数组末尾并记录下标"]
    A -->|"remove(val)"| C["将末尾元素换到 val 所在位置并更新映射后弹出末尾"]
    A -->|"getRandom"| D["在 [0, values.length) 等概率随机取下标返回元素"]
    B --> Z(["返回布尔结果"])
    C --> Z
    D --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[380 Insert Delete GetRandom O(1).js](./380%20Insert%20Delete%20GetRandom%20O%281%29.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/insert-delete-getrandom-o1/description/
 */

var RandomizedSet = function () {
  this.values = [];
  this.index = new Map();
};

/** 
 * @param {number} val
 * @return {boolean}
 */
RandomizedSet.prototype.insert = function (val) {
  if (this.index.has(val)) return false;
  this.index.set(val, this.values.length);
  this.values.push(val);
  return true;
};

/** 
 * @param {number} val
 * @return {boolean}
 */
RandomizedSet.prototype.remove = function (val) {
  if (!this.index.has(val)) return false;
  const i = this.index.get(val), last = this.values.pop();
  if (last !== val) {
    this.values[i] = last;
    this.index.set(last, i);
  }
  this.index.delete(val);
  return true;
};

/**
 * @return {number}
 */
RandomizedSet.prototype.getRandom = function () {
  return this.values[Math.floor(Math.random() * this.values.length)];
};
```

### Go

> 源码：[380 Insert Delete GetRandom O(1).go](./380%20Insert%20Delete%20GetRandom%20O%281%29.go)

```go
// @desc see:https://leetcode.com/problems/insert-delete-getrandom-o1/description/

type RandomizedSet struct {
	d map[int]int
	q []int
}

func Constructor() RandomizedSet {
	return RandomizedSet{map[int]int{}, []int{}}
}

func (this *RandomizedSet) Insert(val int) bool {
	if _, ok := this.d[val]; ok {
		return false
	}
	this.d[val] = len(this.q)
	this.q = append(this.q, val)
	return true
}

func (this *RandomizedSet) Remove(val int) bool {
	if _, ok := this.d[val]; !ok {
		return false
	}
	i := this.d[val]
	this.d[this.q[len(this.q)-1]] = i
	this.q[i] = this.q[len(this.q)-1]
	this.q = this.q[:len(this.q)-1]
	delete(this.d, val)
	return true
}

func (this *RandomizedSet) GetRandom() int {
	return this.q[rand.Intn(len(this.q))]
}

/**
 * Your RandomizedSet object will be instantiated and called as such:
 * obj := Constructor();
 * param_1 := obj.Insert(val);
 * param_2 := obj.Remove(val);
 * param_3 := obj.GetRandom();
 */
```

### Rust

> 源码：[380 Insert Delete GetRandom O(1).rs](./380%20Insert%20Delete%20GetRandom%20O%281%29.rs)

```rust
// @desc see:https://leetcode.com/problems/insert-delete-getrandom-o1/description/

use std::cell::Cell;
use std::collections::HashMap;

pub struct RandomizedSet {
    pos: HashMap<i32, usize>,
    vals: Vec<i32>,
    rng: Cell<u64>,
}

impl RandomizedSet {
    pub fn new() -> Self {
        Self {
            pos: HashMap::new(),
            vals: Vec::new(),
            rng: Cell::new(0x9E37_79B9_7F4A_7C15),
        }
    }

    fn next_rand(&self) -> u64 {
        let mut x = self.rng.get();
        x ^= x << 13;
        x ^= x >> 7;
        x ^= x << 17;
        self.rng.set(x);
        x
    }

    pub fn insert(&mut self, val: i32) -> bool {
        if self.pos.contains_key(&val) {
            return false;
        }
        self.pos.insert(val, self.vals.len());
        self.vals.push(val);
        true
    }

    pub fn remove(&mut self, val: i32) -> bool {
        let Some(idx) = self.pos.remove(&val) else {
            return false;
        };
        let last = self.vals.pop().unwrap();
        if idx < self.vals.len() {
            self.vals[idx] = last;
            self.pos.insert(last, idx);
        }
        true
    }

    pub fn get_random(&self) -> i32 {
        let idx = (self.next_rand() % (self.vals.len() as u64)) as usize;
        self.vals[idx]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #380](https://leetcode.cn/problems/insert-delete-getrandom-o1/description/) · [LeetCode #380](https://leetcode.com/problems/insert-delete-getrandom-o1/description/)。
