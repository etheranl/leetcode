# [677. 键值映射 (Map Sum Pairs)](https://leetcode.cn/problems/map-sum-pairs/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`字典树`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/map-sum-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/map-sum-pairs/description/) | 源码：[JavaScript](./677%20Map%20Sum%20Pairs.js) · [Go](./677%20Map%20Sum%20Pairs.go) · [Rust](./677%20Map%20Sum%20Pairs.rs)

## 题目描述

<p>设计一个 map ，满足以下几点:</p>

<ul>
	<li>字符串表示键，整数表示值</li>
	<li>返回具有前缀等于给定字符串的键的值的总和</li>
</ul>

<p>实现一个 <code>MapSum</code> 类：</p>

<ul>
	<li><code>MapSum()</code> 初始化 <code>MapSum</code> 对象</li>
	<li><code>void insert(String key, int val)</code> 插入 <code>key-val</code> 键值对，字符串表示键 <code>key</code> ，整数表示值 <code>val</code> 。如果键 <code>key</code> 已经存在，那么原来的键值对&nbsp;<code>key-value</code>&nbsp;将被替代成新的键值对。</li>
	<li><code>int sum(string prefix)</code> 返回所有以该前缀 <code>prefix</code> 开头的键 <code>key</code> 的值的总和。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
["MapSum", "insert", "sum", "insert", "sum"]
[[], ["apple", 3], ["ap"], ["app", 2], ["ap"]]
<strong>输出：</strong>
[null, null, 3, null, 5]

<strong>解释：</strong>
MapSum mapSum = new MapSum();
mapSum.insert("apple", 3);  
mapSum.sum("ap");           // 返回 3 (<u>ap</u>ple = 3)
mapSum.insert("app", 2);    
mapSum.sum("ap");           // 返回 5 (<u>ap</u>ple + <u>ap</u>p = 3 + 2 = 5)
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= key.length, prefix.length &lt;= 50</code></li>
	<li><code>key</code> 和 <code>prefix</code> 仅由小写英文字母组成</li>
	<li><code>1 &lt;= val &lt;= 1000</code></li>
	<li>最多调用 <code>50</code> 次 <code>insert</code> 和 <code>sum</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 前缀树

> **思考**
>
> `sum(prefix)` 要所有以该前缀开头的键值之和，且 `insert` 会覆盖旧值。每次扫哈希表所有键是线性于键数。
>
> 字典树节点存子树值和。插入时把 $\Delta=\textit{val}-\text{旧值}$ 加到路径上；查询走到前缀节点即可。哈希表记下每个键的当前值以便算 $\Delta$。

我们用哈希表 $d$ 存放键值对，用前缀树 $t$ 存放键值对的前缀和。前缀树的每个节点包含两个信息：

- $\textit{val}$：以该节点为前缀的键值对的值的总和
- `children`：长度为 $26$ 的数组，存放该节点的子节点

插入键值对 $(\textit{key}, \textit{val})$ 时，我们先判断哈希表是否存在该键，如果存在，那么前缀树每个节点的 $\textit{val}$ 都要减去该键原来的值，然后再加上新的值。如果不存在，那么前缀树每个节点的 $\textit{val}$ 都要加上新的值。

查询前缀和时，我们从前缀树的根节点开始，遍历前缀字符串，如果当前节点的子节点中不存在该字符，那么说明前缀树中不存在该前缀，返回 $0$。否则，继续遍历下一个字符，直到遍历完前缀字符串，返回当前节点的 $\textit{val}$。

时间复杂度方面，插入键值对的时间复杂度为 $O(n)$，其中 $n$ 为键的长度。查询前缀和的时间复杂度为 $O(m)$，其中 $m$ 为前缀的长度。

空间复杂度 $O(nm \times C)$。其中 $n$ 和 $m$ 分别是键的数量以及键的最大长度；而 $C$ 是字符集的大小，本题中 $C = 26$。

## Solution Explanation (English)

### Solution 1: Hash Table + Trie

> **Thinking**
>
> `sum(prefix)` needs the total of keys with that prefix, and `insert` overwrites. Scanning every key is linear in the map size.
>
> Trie nodes store subtree sums. Insert adds $\Delta=\textit{val}-\textit{old}$ along the path; `sum` returns the node at the prefix. A hash map keeps the previous value.

We use a hash table $d$ to store key-value pairs and a trie $t$ to store the prefix sums of the key-value pairs. Each node in the trie contains two pieces of information:

- $\textit{val}$: the total sum of the values of the key-value pairs with this node as the prefix
- `children`: an array of length $26$ that stores the child nodes of this node

When inserting a key-value pair $(\textit{key}, \textit{val})$, we first check if the key exists in the hash table. If it does, the $\textit{val}$ of each node in the trie needs to subtract the original value of the key and then add the new value. If it does not exist, the $\textit{val}$ of each node in the trie needs to add the new value.

When querying the prefix sum, we start from the root node of the trie and traverse the prefix string. If the current node's child nodes do not contain the character, it means the prefix does not exist in the trie, and we return $0$. Otherwise, we continue to traverse the next character until we finish traversing the prefix string and return the $\textit{val}$ of the current node.

In terms of time complexity, the time complexity of inserting a key-value pair is $O(n)$, where $n$ is the length of the key. The time complexity of querying the prefix sum is $O(m)$, where $m$ is the length of the prefix.

The space complexity is $O(nm \times C)$, where $n$ and $m$ are the number of keys and the maximum length of the keys, respectively; and $C$ is the size of the character set, which is $26$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["调用 insert 或 sum"]) --> A{"操作类型?"}
    A -->|"insert(key, val)"| B["查哈希表计算增量 delta = val - oldVal"]
    B --> C["更新哈希表并将 key 在 Trie 路径上节点值均加 delta"]
    A -->|"sum(prefix)"| D["沿 Trie 逐字符匹配 prefix"]
    D --> E{"前缀路径存在?"}
    E -->|"否"| F(["返回 0"])
    E -->|"是"| G(["返回前缀末尾节点存储的累加和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[677 Map Sum Pairs.js](./677%20Map%20Sum%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/map-sum-pairs/description/
 */

class Trie {
    constructor() {
        this.children = new Array(26);
        this.val = 0;
    }

    insert(w, x) {
        let node = this;
        for (const c of w) {
            const i = c.charCodeAt(0) - 97;
            if (!node.children[i]) {
                node.children[i] = new Trie();
            }
            node = node.children[i];
            node.val += x;
        }
    }

    search(w) {
        let node = this;
        for (const c of w) {
            const i = c.charCodeAt(0) - 97;
            if (!node.children[i]) {
                return 0;
            }
            node = node.children[i];
        }
        return node.val;
    }
}

var MapSum = function () {
    this.d = new Map();
    this.t = new Trie();
};

/**
 * @param {string} key
 * @param {number} val
 * @return {void}
 */
MapSum.prototype.insert = function (key, val) {
    const x = val - (this.d.get(key) ?? 0);
    this.d.set(key, val);
    this.t.insert(key, x);
};

/**
 * @param {string} prefix
 * @return {number}
 */
MapSum.prototype.sum = function (prefix) {
    return this.t.search(prefix);
};

/**
 * Your MapSum object will be instantiated and called as such:
 * var obj = new MapSum()
 * obj.insert(key,val)
 * var param_2 = obj.sum(prefix)
 */
```

### Go

> 源码：[677 Map Sum Pairs.go](./677%20Map%20Sum%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/map-sum-pairs/description/

type trie struct {
	children [26]*trie
	val      int
}

func (t *trie) insert(w string, x int) {
	for _, c := range w {
		c -= 'a'
		if t.children[c] == nil {
			t.children[c] = &trie{}
		}
		t = t.children[c]
		t.val += x
	}
}

func (t *trie) search(w string) int {
	for _, c := range w {
		c -= 'a'
		if t.children[c] == nil {
			return 0
		}
		t = t.children[c]
	}
	return t.val
}

type MapSum struct {
	d map[string]int
	t *trie
}

func Constructor() MapSum {
	return MapSum{make(map[string]int), &trie{}}
}

func (this *MapSum) Insert(key string, val int) {
	x := val - this.d[key]
	this.d[key] = val
	this.t.insert(key, x)
}

func (this *MapSum) Sum(prefix string) int {
	return this.t.search(prefix)
}

/**
 * Your MapSum object will be instantiated and called as such:
 * obj := Constructor();
 * obj.Insert(key,val);
 * param_2 := obj.Sum(prefix);
 */
```

### Rust

> 源码：[677 Map Sum Pairs.rs](./677%20Map%20Sum%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/map-sum-pairs/description/

struct Trie {
    children: Vec<Option<Box<Trie>>>,
    val: i32,
}

impl Trie {
    fn new() -> Self {
        Trie {
            children: (0..26).map(|_| None).collect(),
            val: 0,
        }
    }

    fn insert(&mut self, w: &str, x: i32) {
        let mut node = self;
        for c in w.chars() {
            let idx = (c as usize) - ('a' as usize);
            if node.children[idx].is_none() {
                node.children[idx] = Some(Box::new(Trie::new()));
            }
            node = node.children[idx].as_mut().unwrap();
            node.val += x;
        }
    }

    fn search(&self, w: &str) -> i32 {
        let mut node = self;
        for c in w.chars() {
            let idx = (c as usize) - ('a' as usize);
            if node.children[idx].is_none() {
                return 0;
            }
            node = node.children[idx].as_ref().unwrap();
        }
        node.val
    }
}

struct MapSum {
    d: std::collections::HashMap<String, i32>,
    trie: Trie,
}

impl MapSum {
    fn new() -> Self {
        MapSum {
            d: std::collections::HashMap::new(),
            trie: Trie::new(),
        }
    }

    fn insert(&mut self, key: String, val: i32) {
        let x = val - self.d.get(&key).unwrap_or(&0);
        self.d.insert(key.clone(), val);
        self.trie.insert(&key, x);
    }

    fn sum(&self, prefix: String) -> i32 {
        self.trie.search(&prefix)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #677](https://leetcode.cn/problems/map-sum-pairs/description/) · [LeetCode #677](https://leetcode.com/problems/map-sum-pairs/description/)。
