# [1500. 设计文件分享系统 (Design a File Sharing System) 🔒](https://leetcode.cn/problems/design-a-file-sharing-system/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`哈希表`、`数据流`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/design-a-file-sharing-system/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-a-file-sharing-system/description/) | 源码：[JavaScript](./1500%20Design%20a%20File%20Sharing%20System.js) · [Go](./1500%20Design%20a%20File%20Sharing%20System.go) · [Rust](./1500%20Design%20a%20File%20Sharing%20System.rs)

## 题目描述

<p>我们需要使用一套文件分享系统来分享一个非常大的文件，该文件由&nbsp;<code>m</code> 个从&nbsp;<code>1</code>&nbsp;到&nbsp;<code>m</code>&nbsp;编号的 <strong>文件块</strong> 组成。</p>

<p>当用户加入系统时，系统应为其注册&nbsp;<strong>一个独有&nbsp;</strong>的 ID。这个独有的 ID 应当被相应的用户使用&nbsp;<strong>一次</strong>，但是当用户离开系统时，其&nbsp;ID 应可以被（后续新注册的用户）<strong>再次使用</strong>。</p>

<p>用户可以请求文件中的某个指定的文件块，系统应当返回拥有这个文件块的所有用户的 ID。如果用户收到&nbsp;ID 的非空列表，就表示成功接收到请求的文件块。</p>

<p><br />
实现&nbsp;<code>FileSharing</code> 类：</p>

<ul>
	<li><code>FileSharing(int m)</code>&nbsp;初始化该对象，文件有&nbsp;<code>m</code> 个文件块。</li>
	<li><code>int join(int[] ownedChunks)</code>：一个新用户加入系统，并拥有文件的一些文件块。系统应当为该用户注册一个 ID，该 ID 应是未被其他用户占用的<strong>最小正整数</strong>。返回注册的 ID。</li>
	<li><code>void leave(int userID)</code>：ID 为&nbsp;<code>userID</code>&nbsp;的用户将离开系统，你不能再从该用户提取文件块了。</li>
	<li><code>int[] request(int userID, int chunkID)</code>：ID 为&nbsp;<code>userID</code>&nbsp;的用户请求编号为&nbsp;<code>chunkID</code>&nbsp;的文件块。返回拥有这个文件块的所有用户的 ID 所构成的列表或数组，按升序排列。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例:</strong></p>

<pre>
<strong>输入:</strong>
["FileSharing","join","join","join","request","request","leave","request","leave","join"]
[[4],[[1,2]],[[2,3]],[[4]],[1,3],[2,2],[1],[2,1],[2],[[]]]
<strong>输出:</strong>
[null,1,2,3,[2],[1,2],null,[],null,1]
<strong>解释:</strong>
FileSharing fileSharing = new FileSharing(4); // 我们用该系统分享由 4 个文件块组成的文件。

fileSharing.join([1, 2]);    // 一个拥有文件块 [1,2] 的用户加入系统，为其注册 id = 1 并返回 1。

fileSharing.join([2, 3]);    // 一个拥有文件块 [2,3] 的用户加入系统，为其注册 id = 2 并返回 2。

fileSharing.join([4]);       // 一个拥有文件块 [4] 的用户加入系统，为其注册 id = 3 并返回 3。

fileSharing.request(1, 3);   // id = 1 的用户请求第 3 个文件块，只有 id = 2 的用户拥有文件块，返回 [2] 。注意，现在用户 1 现拥有文件块 [1,2,3]。

fileSharing.request(2, 2);   // id = 2 的用户请求第 2 个文件块，id 为 [1,2] 的用户拥有该文件块，所以我们返回 [1,2] 。

fileSharing.leave(1);        // id = 1 的用户离开系统，其所拥有的所有文件块不再对其他用户可用。

fileSharing.request(2, 1);   // id = 2 的用户请求第 1 个文件块，系统中没有用户拥有该文件块，所以我们返回空列表 [] 。

fileSharing.leave(2);        // id = 2 的用户离开系统。

fileSharing.join([]);        // 一个不拥有任何文件块的用户加入系统，为其注册 id = 1 并返回 1 。注意，id 1 和 2 空闲，可以重新使用。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= m &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;=&nbsp;ownedChunks.length &lt;= min(100, m)</code></li>
	<li><code>1 &lt;= ownedChunks[i] &lt;= m</code></li>
	<li><code>ownedChunks</code> 的值是互不相同的。</li>
	<li><code>1 &lt;=&nbsp;chunkID &lt;= m</code></li>
	<li>当你<strong>正确地注册</strong>用户 ID 时，题目保证&nbsp;<code>userID</code>&nbsp;是系统中的一个已注册用户。</li>
	<li><code>join</code>、&nbsp;<code>leave</code>&nbsp;和&nbsp;<code>request</code>&nbsp;最多被调用&nbsp;<code>10<sup>4</sup></code>&nbsp;次。</li>
	<li>每次对&nbsp;<code>leave</code>&nbsp;的调用都有对应的对&nbsp;<code>join</code>&nbsp;的调用。</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<ul>
	<li>当系统以用户的 IP 地址而不是独有 ID 来识别用户，且用户断开连接后以相同 IP 重新连接系统时，会发生什么？</li>
	<li>当用户频繁加入并退出系统，且该用户不请求任何文件块时，你的解决方案仍然保持高效吗？</li>
	<li>当所有用户同时加入系统，请求所有文件并离开时，你的解决方案仍然保持高效吗？</li>
	<li>如果系统用于分享&nbsp;<code>n</code>&nbsp;个文件，其中第 &nbsp;<code>i</code>&nbsp;个文件由&nbsp;<code>m[i]</code>&nbsp;组成，你需要如何修改？</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 系统需要为每位用户分配未被占用的最小正整数编号，用户离开后该编号应可立即复用；同时要维护每名用户持有的文件块，并在请求时返回当前持有该块的全部用户。若每次加入都从 $1$ 起扫描空闲编号，则单次代价随历史用户数线性增长，在调用次数达 $10^4$、文件块数达 $10^5$ 时并不划算。
>
> 注意到尚未复用时编号单调递增，离开的编号构成一个可回收集合。为此用递增计数器发放新编号，用小根堆保存已释放编号，即可在对数时间内取出当前最小空闲值；再用哈希表记录「用户 $\to$ 文件块集合」。请求时遍历在线用户即可，在线人数与调用次数同阶，足以满足约束。若返回列表非空，请求方同时获得该文件块。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each join must receive the smallest unused positive id, and a left id must become reusable at once; we also track which chunks each user holds and, on request, return every user who currently owns that chunk. Scanning from $1$ on every join would cost linear time in the number of historical users, which is unattractive when there are up to $10^4$ calls and $m \le 10^5$.
>
> While no id has been recycled, new ids increase monotonically; freed ids form a reusable pool. An incrementing counter issues fresh ids and a min-heap stores released ones, so the smallest free id is available in logarithmic time. A hash map stores user $\to$ chunk set. A request scans currently online users, which is acceptable under the call limit; if the result is nonempty, the requester also receives that chunk.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化文件块数 m、小根堆 availableIds、映射表"]) --> A{"调用操作?"}
    A -->|"join"| B["若小根堆非空弹最小回收 ID，否则递增 nextId 并绑定块"]
    A -->|"leave"| C["从各块集合移除用户，将 userID 压入小根堆回收"]
    A -->|"request"| D["查块对应的在线用户升序返回，非空则将该用户加入该块"]
    B --> Z(["完成对应操作并输出结果"])
    C --> Z
    D --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1500 Design a File Sharing System.js](./1500%20Design%20a%20File%20Sharing%20System.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-a-file-sharing-system/description/
 */

/**
* @param {number} m
*/
var FileSharing = function(m) {
  this.chunkToUsers = new Array(m + 1).fill().map(() => new Set());
  this.userToChunks = new Map();
  this.availableIds = [];
  this.nextId = 1;
};

/**
* @param {number[]} ownedChunks
* @return {number}
*/
FileSharing.prototype.join = function(ownedChunks) {
  let userId;

  if (this.availableIds.length > 0) {
    userId = this.availableIds.sort((a, b) => a - b).shift();
  } else {
    userId = this.nextId++;
  }

  this.userToChunks.set(userId, new Set(ownedChunks));

  for (const chunk of ownedChunks) {
    this.chunkToUsers[chunk].add(userId);
  }

  return userId;
};

/**
* @param {number} userID
* @return {void}
*/
FileSharing.prototype.leave = function(userID) {
  const userChunks = this.userToChunks.get(userID);

  if (userChunks) {
    for (const chunk of userChunks) {
      this.chunkToUsers[chunk].delete(userID);
    }
    this.userToChunks.delete(userID);
    this.availableIds.push(userID);
  }
};

/**
* @param {number} userID
* @param {number} chunkID
* @return {number[]}
*/
FileSharing.prototype.request = function(userID, chunkID) {
  const usersWithChunk = Array.from(this.chunkToUsers[chunkID]).sort((a, b) => a - b);

  if (usersWithChunk.length > 0) {
    this.userToChunks.get(userID).add(chunkID);
    this.chunkToUsers[chunkID].add(userID);
  }

  return usersWithChunk;
};
```

### Go

> 源码：[1500 Design a File Sharing System.go](./1500%20Design%20a%20File%20Sharing%20System.go)

```go
// @desc see:https://leetcode.com/problems/design-a-file-sharing-system/description/

import (
	"container/heap"
	"sort"
)

type intMinHeap []int

func (h intMinHeap) Len() int            { return len(h) }
func (h intMinHeap) Less(i, j int) bool  { return h[i] < h[j] }
func (h intMinHeap) Swap(i, j int)       { h[i], h[j] = h[j], h[i] }
func (h *intMinHeap) Push(x interface{}) { *h = append(*h, x.(int)) }
func (h *intMinHeap) Pop() interface{} {
	old := *h
	n := len(old)
	x := old[n-1]
	*h = old[:n-1]
	return x
}

type FileSharing struct {
	chunkToUsers []map[int]struct{}
	userToChunks map[int]map[int]struct{}
	availableIds intMinHeap
	nextId       int
}

func Constructor(m int) FileSharing {
	chunkToUsers := make([]map[int]struct{}, m+1)
	for i := range chunkToUsers {
		chunkToUsers[i] = make(map[int]struct{})
	}
	return FileSharing{
		chunkToUsers: chunkToUsers,
		userToChunks: make(map[int]map[int]struct{}),
		nextId:       1,
	}
}

func (this *FileSharing) Join(ownedChunks []int) int {
	var userId int
	if len(this.availableIds) > 0 {
		userId = heap.Pop(&this.availableIds).(int)
	} else {
		userId = this.nextId
		this.nextId++
	}

	chunks := make(map[int]struct{}, len(ownedChunks))
	for _, chunk := range ownedChunks {
		chunks[chunk] = struct{}{}
		this.chunkToUsers[chunk][userId] = struct{}{}
	}
	this.userToChunks[userId] = chunks
	return userId
}

func (this *FileSharing) Leave(userID int) {
	chunks, ok := this.userToChunks[userID]
	if !ok {
		return
	}
	for chunk := range chunks {
		delete(this.chunkToUsers[chunk], userID)
	}
	delete(this.userToChunks, userID)
	heap.Push(&this.availableIds, userID)
}

func (this *FileSharing) Request(userID int, chunkID int) []int {
	usersSet := this.chunkToUsers[chunkID]
	usersWithChunk := make([]int, 0, len(usersSet))
	for uid := range usersSet {
		usersWithChunk = append(usersWithChunk, uid)
	}
	sort.Ints(usersWithChunk)

	if len(usersWithChunk) > 0 {
		if this.userToChunks[userID] == nil {
			this.userToChunks[userID] = make(map[int]struct{})
		}
		this.userToChunks[userID][chunkID] = struct{}{}
		this.chunkToUsers[chunkID][userID] = struct{}{}
	}

	return usersWithChunk
}
```

### Rust

> 源码：[1500 Design a File Sharing System.rs](./1500%20Design%20a%20File%20Sharing%20System.rs)

```rust
// @desc see:https://leetcode.com/problems/design-a-file-sharing-system/description/

use std::cmp::Reverse;
use std::collections::BTreeMap;
use std::collections::BinaryHeap;
use std::collections::HashSet;
use std::iter::FromIterator;

struct FileSharing {
    ids: BinaryHeap<Reverse<i32>>,
    files: BTreeMap<i32, HashSet<i32>>,
    m: i32,
}

impl FileSharing {
    fn new(m: i32) -> Self {
        let ids = BinaryHeap::new();
        let files = BTreeMap::new();
        FileSharing { ids, files, m }
    }

    fn join(&mut self, owned_chunks: Vec<i32>) -> i32 {
        let id: i32 = if let Some(Reverse(min)) = self.ids.pop() {
            min
        } else {
            self.files.len() as i32 + 1
        };
        let hs = HashSet::from_iter(owned_chunks);
        self.files.insert(id, hs);
        id
    }

    fn leave(&mut self, user_id: i32) {
        self.files.remove(&user_id);
        self.ids.push(Reverse(user_id));
    }

    fn request(&mut self, user_id: i32, chunk_id: i32) -> Vec<i32> {
        let mut res = vec![];
        for (&id, set) in &self.files {
            if set.contains(&chunk_id) {
                res.push(id);
            }
        }
        if !res.is_empty() {
            self.files.get_mut(&user_id).unwrap().insert(chunk_id);
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1500](https://leetcode.cn/problems/design-a-file-sharing-system/description/) · [LeetCode #1500](https://leetcode.com/problems/design-a-file-sharing-system/description/)。
