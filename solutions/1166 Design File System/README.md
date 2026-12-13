# [1166. 设计文件系统 (Design File System) 🔒](https://leetcode.cn/problems/design-file-system/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`字典树`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/design-file-system/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-file-system/description/) | 源码：[JavaScript](./1166%20Design%20File%20System.js) · [Go](./1166%20Design%20File%20System.go) · [Rust](./1166%20Design%20File%20System.rs)

## 题目描述

<p>你需要设计一个文件系统，你可以创建新的路径并将它们与不同的值关联。</p>

<p>路径的格式是一个或多个连接在一起的字符串，形式为：&nbsp;<code>/</code> ，后面跟着一个或多个小写英文字母。例如， <code>" /leetcode"</code> 和 <code>"/leetcode/problems"</code> 是有效路径，而空字符串 <code>""</code> 和 <code>"/"</code> 不是。</p>

<p>实现 <code>FileSystem</code> 类:</p>

<ul>
	<li><meta charset="UTF-8" /><code>bool createPath(string path, int value)</code>&nbsp;创建一个新的&nbsp;<code>path</code> ，并在可能的情况下关联一个 <code>value</code> ，然后返回 <code>true</code> 。如果路径<strong>已经存在</strong>或其父路径<strong>不存在</strong>，则返回&nbsp;<code>false</code>&nbsp;。</li>
	<li>&nbsp;<code>int get(string path)</code> 返回与 <code>path</code> 关联的值，如果路径不存在则返回 <code>-1</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong> 
["FileSystem","create","get"]
[[],["/a",1],["/a"]]
<strong>输出：</strong> 
[null,true,1]
<strong>解释：</strong> 
FileSystem fileSystem = new FileSystem();

fileSystem.create("/a", 1); // 返回 true
fileSystem.get("/a"); // 返回 1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong> 
["FileSystem","createPath","createPath","get","createPath","get"]
[[],["/leet",1],["/leet/code",2],["/leet/code"],["/c/d",1],["/c"]]
<strong>输出：</strong> 
[null,true,true,2,false,-1]
<strong>解释：</strong>
FileSystem fileSystem = new FileSystem();

fileSystem.createPath("/leet", 1); // 返回 true
fileSystem.createPath("/leet/code", 2); // 返回 true
fileSystem.get("/leet/code"); // 返回 2
fileSystem.createPath("/c/d", 1); // 返回 false 因为父路径 "/c" 不存在。
fileSystem.get("/c"); // 返回 -1 因为该路径不存在。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>对两个函数的调用次数加起来小于等于&nbsp;<meta charset="UTF-8" /><code>10<sup>4</sup></code>&nbsp;</li>
	<li><code>2 &lt;= path.length &lt;= 100</code></li>
	<li><code>1 &lt;= value &lt;= 10<sup>9</sup></code>&nbsp;</li>
</ul>

## 解题思路（中文）

### 方法一：前缀树

> **思考**
>
> 路径按 `/` 分段，创建时父路径必须已存在且本路径尚未创建，查询则沿段下行。前缀树以路径段为边：插入时除最后一段外均须已有孩子，最后一段不能已存在；查找任一段缺失即返回 $-1$。哈希孩子使每段查找为期望常数。

我们可以使用前缀树来存储路径，每个节点存储一个值，表示该节点对应的路径的值。

定义前缀树的节点结构如下：

- `children`：子节点，使用哈希表存储，键为子节点的路径，值为子节点的引用；
- `v`：当前节点对应的路径的值。

定义前缀树的方法如下：

- `insert(w, v)`：插入路径 $w$，并将其对应的值设为 $v$。如果路径 $w$ 已经存在或其父路径不存在，则返回 `false`，否则返回 `true`。时间复杂度为 $O(|w|)$，其中 $|w|$ 为路径 $w$ 的长度；
- `search(w)`：返回路径 $w$ 对应的值。如果路径 $w$ 不存在，则返回 $-1$。时间复杂度为 $O(|w|)$。

时间复杂度 $O(\sum_{w \in W}|w|)$，空间复杂度 $O(\sum_{w \in W}|w|)$。其中 $W$ 为所有插入的路径的集合。

## Solution Explanation (English)

### Solution 1: Trie

> **Thinking**
>
> Paths split on `/`. Create requires the parent to exist and the path to be new; get walks the segments. A trie stores segments as edges: insert demands every prefix child except the last, and rejects a duplicate last segment; get returns $-1$ if any segment is missing. Hash children make each hop expected constant time.

We can use a trie to store the paths, where each node stores a value, representing the value of the path corresponding to the node.

The structure of the trie node is defined as follows:

- `children`: Child nodes, stored in a hash table, where the key is the path of the child node, and the value is the reference to the child node.
- `v`: The value of the path corresponding to the current node.

The methods of the trie are defined as follows:

- `insert(w, v)`: Insert the path $w$ and set its corresponding value to $v$. If the path $w$ already exists or its parent path does not exist, return `false`, otherwise return `true`. The time complexity is $O(|w|)$, where $|w|$ is the length of the path $w$.
- `search(w)`: Return the value corresponding to the path $w$. If the path $w$ does not exist, return $-1$. The time complexity is $O(|w|)$.

The time complexity is $O(\sum_{w \in W}|w|)$, and the space complexity is $O(\sum_{w \in W}|w|)$, where $W$ is the set of all inserted paths.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 Trie 根节点, children 为哈希表"]) --> A{"当前调用的操作?"}
    A -->|"createPath"| B{"父路径均存在且末段未创建?"}
    B -->|"是"| C(["新建末段节点存值并返回 true"])
    B -->|"否"| D(["创建失败返回 false"])
    A -->|"get"| E["按 / 分段沿 children 逐层查找"]
    E --> F{"完整路径存在?"}
    F -->|"是"| G(["返回节点值 v"])
    F -->|"否"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1166 Design File System.js](./1166%20Design%20File%20System.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-file-system/description/
 */

class Trie {
    children;
    v;
    constructor(v){
        this.children = new Map();
        this.v = v;
    }
    insert(w, v) {
        let node = this;
        const ps = w.split('/').slice(1);
        for(let i = 0; i < ps.length - 1; ++i){
            const p = ps[i];
            if (!node.children.has(p)) {
                return false;
            }
            node = node.children.get(p);
        }
        if (node.children.has(ps[ps.length - 1])) {
            return false;
        }
        node.children.set(ps[ps.length - 1], new Trie(v));
        return true;
    }
    search(w) {
        let node = this;
        const ps = w.split('/').slice(1);
        for (const p of ps){
            if (!node.children.has(p)) {
                return -1;
            }
            node = node.children.get(p);
        }
        return node.v;
    }
}
class FileSystem {
    trie;
    constructor(){
        this.trie = new Trie(-1);
    }
    createPath(path, value) {
        return this.trie.insert(path, value);
    }
    get(path) {
        return this.trie.search(path);
    }
}
```

### Go

> 源码：[1166 Design File System.go](./1166%20Design%20File%20System.go)

```go
// @desc see:https://leetcode.com/problems/design-file-system/description/

type trie struct {
	children map[string]*trie
	v        int
}

func newTrie(v int) *trie {
	return &trie{map[string]*trie{}, v}
}

func (t *trie) insert(w string, v int) bool {
	node := t
	ps := strings.Split(w, "/")
	for _, p := range ps[1 : len(ps)-1] {
		if _, ok := node.children[p]; !ok {
			return false
		}
		node = node.children[p]
	}
	if _, ok := node.children[ps[len(ps)-1]]; ok {
		return false
	}
	node.children[ps[len(ps)-1]] = newTrie(v)
	return true
}

func (t *trie) search(w string) int {
	node := t
	ps := strings.Split(w, "/")
	for _, p := range ps[1:] {
		if _, ok := node.children[p]; !ok {
			return -1
		}
		node = node.children[p]
	}
	return node.v
}

type FileSystem struct {
	trie *trie
}

func Constructor() FileSystem {
	return FileSystem{trie: newTrie(-1)}
}

func (this *FileSystem) CreatePath(path string, value int) bool {
	return this.trie.insert(path, value)
}

func (this *FileSystem) Get(path string) int {
	return this.trie.search(path)
}

/**
 * Your FileSystem object will be instantiated and called as such:
 * obj := Constructor();
 * param_1 := obj.CreatePath(path,value);
 * param_2 := obj.Get(path);
 */
```

### Rust

> 源码：[1166 Design File System.rs](./1166%20Design%20File%20System.rs)

```rust
// @desc see:https://leetcode.com/problems/design-file-system/description/

use std::collections::HashMap;

#[derive(Default)]
struct FileSystem {
    paths: HashMap<String, i32>,
}

impl FileSystem {
    fn new() -> Self {
        FileSystem {
            paths: HashMap::new(),
        }
    }

    fn create_path(&mut self, path: String, value: i32) -> bool {
        let index = path.rfind('/').unwrap();
        let parent = &path[0..index];
        if !self.paths.contains_key(&path) && (parent.is_empty() || self.paths.contains_key(parent))
        {
            self.paths.insert(path, value);
            true
        } else {
            false
        }
    }

    fn get(&self, path: String) -> i32 {
        *self.paths.get(&path).unwrap_or(&-1)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1166](https://leetcode.cn/problems/design-file-system/description/) · [LeetCode #1166](https://leetcode.com/problems/design-file-system/description/)。
