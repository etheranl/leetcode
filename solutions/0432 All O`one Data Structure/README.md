# [432. 全 O(1) 的数据结构 (All O`one Data Structure)](https://leetcode.cn/problems/all-oone-data-structure/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`设计`、`哈希表`、`链表`、`双向链表`
>
> [力扣中文题面](https://leetcode.cn/problems/all-oone-data-structure/description/) · [LeetCode 英文题面](https://leetcode.com/problems/all-oone-data-structure/description/) | 源码：[JavaScript](./432%20All%20O%60one%20Data%20Structure.js) · [Go](./432%20All%20O%60one%20Data%20Structure.go) · [Rust](./432%20All%20O%60one%20Data%20Structure.rs)

## 题目描述

<p>请你设计一个用于存储字符串计数的数据结构，并能够返回计数最小和最大的字符串。</p>

<p>实现 <code>AllOne</code> 类：</p>

<ul>
	<li><code>AllOne()</code> 初始化数据结构的对象。</li>
	<li><code>inc(String key)</code> 字符串 <code>key</code> 的计数增加 <code>1</code> 。如果数据结构中尚不存在 <code>key</code> ，那么插入计数为 <code>1</code> 的 <code>key</code> 。</li>
	<li><code>dec(String key)</code> 字符串 <code>key</code> 的计数减少 <code>1</code> 。如果 <code>key</code> 的计数在减少后为 <code>0</code> ，那么需要将这个 <code>key</code> 从数据结构中删除。测试用例保证：在减少计数前，<code>key</code> 存在于数据结构中。</li>
	<li><code>getMaxKey()</code> 返回任意一个计数最大的字符串。如果没有元素存在，返回一个空字符串 <code>""</code> 。</li>
	<li><code>getMinKey()</code> 返回任意一个计数最小的字符串。如果没有元素存在，返回一个空字符串 <code>""</code> 。</li>
</ul>

<p><strong>注意：</strong>每个函数都应当满足 <code>O(1)</code> 平均时间复杂度。</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre>
<strong>输入</strong>
["AllOne", "inc", "inc", "getMaxKey", "getMinKey", "inc", "getMaxKey", "getMinKey"]
[[], ["hello"], ["hello"], [], [], ["leet"], [], []]
<strong>输出</strong>
[null, null, null, "hello", "hello", null, "hello", "leet"]

<strong>解释</strong>
AllOne allOne = new AllOne();
allOne.inc("hello");
allOne.inc("hello");
allOne.getMaxKey(); // 返回 "hello"
allOne.getMinKey(); // 返回 "hello"
allOne.inc("leet");
allOne.getMaxKey(); // 返回 "hello"
allOne.getMinKey(); // 返回 "leet"
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= key.length &lt;= 10</code></li>
	<li><code>key</code> 由小写英文字母组成</li>
	<li>测试用例保证：在每次调用 <code>dec</code> 时，数据结构中总存在 <code>key</code></li>
	<li>最多调用 <code>inc</code>、<code>dec</code>、<code>getMaxKey</code> 和 <code>getMinKey</code> 方法 <code>5 * 10<sup>4</sup></code> 次</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $\textit{inc}/\textit{dec}/\textit{getMaxKey}/\textit{getMinKey}$ 都要求均摊常数。哈希表能 $O(1)$ 改计数，却无法 $O(1)$ 取最大最小；单独的有序集合取端点是对数级。
>
> 把相同计数的键放在一个双向链表结点里，结点按计数递增排成环。哈希表 $\textit{key}\to$ 所在结点。增加或减少时，键只在相邻计数结点之间移动，必要时插入或删除空桶。
>
> 环的后继、前驱分别是最小与最大计数，端点查询为 $O(1)$。键只在相邻桶间移动，才不必扫描整条链。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $\textit{inc}$, $\textit{dec}$, $\textit{getMaxKey}$ and $\textit{getMinKey}$ all need amortized $O(1)$. A hash map updates a count in $O(1)$ but cannot report the extremes; an ordered set would take logarithmic time.
>
> Keys that share a count sit in one doubly linked bucket, and buckets form a ring ordered by count. A map sends each key to its bucket. Increment and decrement move a key only to an adjacent count, inserting or deleting an empty bucket when needed.
>
> The ring's successor and predecessor are the min and max counts. Keys never jump over buckets, so the list is never scanned.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化双向链表桶与 key 映射表"]) --> A{"收到 inc dec 还是极值查询?"}
    A -->|"inc 或 dec"| B["定位 key 所在旧桶并计算目标计数"]
    B --> C["若目标计数桶不存在则插入新桶节点"]
    C --> D["将 key 移入新桶并更新哈希映射"]
    D --> E{"旧桶是否变空?"}
    E -->|"是"| F["从双向链表中移除空桶"]
    E -->|"否"| G(["操作完成返回"])
    F --> G
    A -->|"getMaxKey 或 getMinKey"| H(["直接读取链表尾桶或首桶任一键"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[432 All O`one Data Structure.js](./432%20All%20O%60one%20Data%20Structure.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/all-oone-data-structure/description/
 */

var AllOne = function () {
  this.head = { count: 0, keys: new Set(), prev: null, next: null };
  this.tail = { count: Infinity, keys: new Set(), prev: this.head, next: null };
  this.head.next = this.tail;
  this.buckets = new Map();
};

AllOne.prototype.leave = function (key, bucket) {
  if (bucket === this.head) return;
  bucket.keys.delete(key);
  if (bucket.keys.size === 0) {
    bucket.prev.next = bucket.next;
    bucket.next.prev = bucket.prev;
  }
};

/** 
 * @param {string} key
 * @return {void}
 */
AllOne.prototype.inc = function (key) {
  const cur = this.buckets.get(key) || this.head;
  let next = cur.next;
  if (next.count !== cur.count + 1) {
    next = { count: cur.count + 1, keys: new Set(), prev: cur, next: cur.next };
    cur.next.prev = next;
    cur.next = next;
  }
  next.keys.add(key);
  this.buckets.set(key, next);
  this.leave(key, cur);
};

/** 
 * @param {string} key
 * @return {void}
 */
AllOne.prototype.dec = function (key) {
  const cur = this.buckets.get(key);
  if (cur.count === 1) this.buckets.delete(key);
  else {
    let prev = cur.prev;
    if (prev.count !== cur.count - 1) {
      prev = { count: cur.count - 1, keys: new Set(), prev: cur.prev, next: cur };
      cur.prev.next = prev;
      cur.prev = prev;
    }
    prev.keys.add(key);
    this.buckets.set(key, prev);
  }
  this.leave(key, cur);
};

/**
 * @return {string}
 */
AllOne.prototype.getMaxKey = function () {
  return this.tail.prev === this.head ? '' : this.tail.prev.keys.values().next().value;
};

/**
 * @return {string}
 */
AllOne.prototype.getMinKey = function () {
  return this.head.next === this.tail ? '' : this.head.next.keys.values().next().value;
};
```

### Go

> 源码：[432 All O`one Data Structure.go](./432%20All%20O%60one%20Data%20Structure.go)

```go
// @desc see:https://leetcode.com/problems/all-oone-data-structure/description/

type allOneBucket struct {
	count int
	keys  map[string]struct{}
	prev  *allOneBucket
	next  *allOneBucket
}

type AllOne struct {
	head    *allOneBucket
	tail    *allOneBucket
	buckets map[string]*allOneBucket
}

func Constructor() AllOne {
	head := &allOneBucket{count: 0, keys: make(map[string]struct{})}
	tail := &allOneBucket{count: -1, keys: make(map[string]struct{}), prev: head}
	head.next = tail
	return AllOne{
		head:    head,
		tail:    tail,
		buckets: make(map[string]*allOneBucket),
	}
}

func (this *AllOne) leave(key string, bucket *allOneBucket) {
	if bucket == this.head {
		return
	}
	delete(bucket.keys, key)
	if len(bucket.keys) == 0 {
		bucket.prev.next = bucket.next
		bucket.next.prev = bucket.prev
	}
}

func (this *AllOne) Inc(key string) {
	cur := this.buckets[key]
	if cur == nil {
		cur = this.head
	}
	next := cur.next
	if next.count != cur.count+1 {
		next = &allOneBucket{
			count: cur.count + 1,
			keys:  make(map[string]struct{}),
			prev:  cur,
			next:  cur.next,
		}
		cur.next.prev = next
		cur.next = next
	}
	next.keys[key] = struct{}{}
	this.buckets[key] = next
	this.leave(key, cur)
}

func (this *AllOne) Dec(key string) {
	cur := this.buckets[key]
	if cur == nil {
		return
	}
	if cur.count == 1 {
		delete(this.buckets, key)
	} else {
		prev := cur.prev
		if prev.count != cur.count-1 {
			prev = &allOneBucket{
				count: cur.count - 1,
				keys:  make(map[string]struct{}),
				prev:  cur.prev,
				next:  cur,
			}
			cur.prev.next = prev
			cur.prev = prev
		}
		prev.keys[key] = struct{}{}
		this.buckets[key] = prev
	}
	this.leave(key, cur)
}

func (this *AllOne) GetMaxKey() string {
	if this.tail.prev == this.head {
		return ""
	}
	for k := range this.tail.prev.keys {
		return k
	}
	return ""
}

func (this *AllOne) GetMinKey() string {
	if this.head.next == this.tail {
		return ""
	}
	for k := range this.head.next.keys {
		return k
	}
	return ""
}
```

### Rust

> 源码：[432 All O`one Data Structure.rs](./432%20All%20O%60one%20Data%20Structure.rs)

```rust
// @desc see:https://leetcode.com/problems/all-oone-data-structure/description/

use std::collections::{HashMap, HashSet};
use std::rc::Rc;
use std::{iter, mem};

const INVALID_HANDLE: usize = usize::MAX;

struct Node {
    keys: HashSet<Rc<str>>,
    value: usize,
    prev: usize,
    next: usize,
}

pub struct AllOne {
    nodes: Vec<Node>,
    free_nodes: usize,
    key_to_node: HashMap<Rc<str>, usize>,
    head: usize,
    tail: usize,
}

impl AllOne {
    fn new() -> Self {
        Self {
            nodes: Vec::new(),
            free_nodes: INVALID_HANDLE,
            key_to_node: HashMap::new(),
            head: INVALID_HANDLE,
            tail: INVALID_HANDLE,
        }
    }

    fn allocate_node(&mut self, key: Rc<str>, value: usize, prev: usize, next: usize) -> usize {
        if let Some(free_node) = self.nodes.get_mut(self.free_nodes) {
            let handle = mem::replace(&mut self.free_nodes, free_node.next);

            free_node.keys.insert(key);
            free_node.value = value;
            free_node.prev = prev;
            free_node.next = next;

            handle
        } else {
            let handle = self.nodes.len();

            self.nodes.push(Node {
                keys: iter::once(key).collect(),
                value,
                prev,
                next,
            });

            handle
        }
    }

    fn free_node(&mut self, handle: usize) {
        self.nodes[handle].next = self.free_nodes;
        self.free_nodes = handle;
    }

    fn inc(&mut self, key: String) {
        if let Some(&handle) = self.key_to_node.get(key.as_str()) {
            let node = &self.nodes[handle];
            let value = node.value;
            let prev_handle = node.prev;
            let next_handle = node.next;

            if node.keys.len() == 1 {
                if let Some(next_node) = self.nodes.get(next_handle) {
                    if next_node.value == value + 1 {
                        let rc_key = self.nodes[handle].keys.drain().next().unwrap();
                        let next_node = &mut self.nodes[next_handle];

                        next_node.keys.insert(rc_key);
                        next_node.prev = prev_handle;

                        if let Some(prev_node) = self.nodes.get_mut(prev_handle) {
                            prev_node.next = next_handle;
                        } else {
                            self.head = next_handle;
                        }

                        *self.key_to_node.get_mut(key.as_str()).unwrap() = next_handle;

                        self.free_node(handle);
                    } else {
                        self.nodes[handle].value += 1;
                    }
                } else {
                    self.nodes[handle].value += 1;
                }
            } else {
                let rc_key = self.nodes[handle].keys.take(key.as_str()).unwrap();

                if let Some(next_node) = self.nodes.get_mut(next_handle) {
                    if next_node.value == value + 1 {
                        next_node.keys.insert(rc_key);

                        *self.key_to_node.get_mut(key.as_str()).unwrap() = next_handle;
                    } else {
                        let new_handle = self.allocate_node(rc_key, value + 1, handle, next_handle);

                        self.nodes[handle].next = new_handle;
                        self.nodes[next_handle].prev = new_handle;
                        *self.key_to_node.get_mut(key.as_str()).unwrap() = new_handle;
                    }
                } else {
                    let new_handle = self.allocate_node(rc_key, value + 1, handle, next_handle);

                    self.nodes[handle].next = new_handle;
                    self.tail = new_handle;
                    *self.key_to_node.get_mut(key.as_str()).unwrap() = new_handle;
                }
            }
        } else {
            let rc_key = Rc::<str>::from(key);

            if let Some(first_node) = self.nodes.get_mut(self.head) {
                if first_node.value == 0 {
                    first_node.keys.insert(Rc::clone(&rc_key));
                } else {
                    let handle = self.allocate_node(Rc::clone(&rc_key), 0, INVALID_HANDLE, self.head);

                    self.nodes[self.head].prev = handle;
                    self.head = handle;
                }
            } else {
                let handle = self.allocate_node(Rc::clone(&rc_key), 0, INVALID_HANDLE, INVALID_HANDLE);

                self.head = handle;
                self.tail = handle;
            }

            self.key_to_node.insert(rc_key, self.head);
        }
    }

    fn dec(&mut self, key: String) {
        if let Some(&handle) = self.key_to_node.get(key.as_str()) {
            let node = &mut self.nodes[handle];
            let value = node.value;
            let prev_handle = node.prev;
            let next_handle = node.next;

            if value == 0 {
                node.keys.remove(key.as_str());

                if node.keys.is_empty() {
                    self.head = next_handle;

                    if let Some(next_node) = self.nodes.get_mut(next_handle) {
                        next_node.prev = prev_handle;
                    } else {
                        self.tail = prev_handle;
                    }

                    self.free_node(handle);
                }

                self.key_to_node.remove(key.as_str());
            } else if node.keys.len() == 1 {
                if let Some(prev_node) = self.nodes.get(prev_handle) {
                    if prev_node.value + 1 == value {
                        let rc_key = self.nodes[handle].keys.drain().next().unwrap();
                        let prev_node = &mut self.nodes[prev_handle];

                        prev_node.keys.insert(rc_key);
                        prev_node.next = next_handle;

                        if let Some(next_node) = self.nodes.get_mut(next_handle) {
                            next_node.prev = prev_handle;
                        } else {
                            self.tail = prev_handle;
                        }

                        *self.key_to_node.get_mut(key.as_str()).unwrap() = prev_handle;

                        self.free_node(handle);
                    } else {
                        self.nodes[handle].value -= 1;
                    }
                } else {
                    self.nodes[handle].value -= 1;
                }
            } else {
                let rc_key = self.nodes[handle].keys.take(key.as_str()).unwrap();

                if let Some(prev_node) = self.nodes.get_mut(prev_handle) {
                    if prev_node.value + 1 == value {
                        prev_node.keys.insert(rc_key);

                        *self.key_to_node.get_mut(key.as_str()).unwrap() = prev_handle;
                    } else {
                        let new_handle = self.allocate_node(rc_key, value - 1, prev_handle, handle);

                        self.nodes[handle].prev = new_handle;
                        self.nodes[prev_handle].next = new_handle;
                        *self.key_to_node.get_mut(key.as_str()).unwrap() = new_handle;
                    }
                } else {
                    let new_handle = self.allocate_node(rc_key, value - 1, prev_handle, handle);

                    self.nodes[handle].prev = new_handle;
                    self.head = new_handle;
                    *self.key_to_node.get_mut(key.as_str()).unwrap() = new_handle;
                }
            }
        }
    }

    fn get_max_key(&self) -> String {
        self.nodes
            .get(self.tail)
            .map_or_else(String::new, |node| node.keys.iter().next().unwrap().to_string())
    }

    fn get_min_key(&self) -> String {
        self.nodes
            .get(self.head)
            .map_or_else(String::new, |node| node.keys.iter().next().unwrap().to_string())
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #432](https://leetcode.cn/problems/all-oone-data-structure/description/) · [LeetCode #432](https://leetcode.com/problems/all-oone-data-structure/description/)。
