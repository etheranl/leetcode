# [1101. 彼此熟识的最早时间 (The Earliest Moment When Everyone Become Friends) 🔒](https://leetcode.cn/problems/the-earliest-moment-when-everyone-become-friends/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`并查集`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/the-earliest-moment-when-everyone-become-friends/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-earliest-moment-when-everyone-become-friends/description/) | 源码：[JavaScript](./1101%20The%20Earliest%20Moment%20When%20Everyone%20Become%20Friends.js) · [Go](./1101%20The%20Earliest%20Moment%20When%20Everyone%20Become%20Friends.go) · [Rust](./1101%20The%20Earliest%20Moment%20When%20Everyone%20Become%20Friends.rs)

## 题目描述

<p>在一个社交圈子当中，有&nbsp;<code>n</code>&nbsp;个人。每个人都有一个从&nbsp;<code>0</code> 到&nbsp;<code>n - 1</code>&nbsp;的唯一编号。我们有一份日志列表&nbsp;<code>logs</code>，其中&nbsp;<code>logs[i] = [timestamp<sub>i</sub>, x<sub>i</sub>, y<sub>i</sub>]</code>&nbsp;表示 <code>x<sub>i</sub></code>&nbsp;和&nbsp;<code>y<sub>i</sub></code>&nbsp;将在同一时间&nbsp;<code>timestamp<sub>i</sub></code><sub>&nbsp;</sub>成为朋友。</p>

<p>友谊是 <strong>相互</strong> 的。也就是说，如果 <code>a</code> 和 <code>b</code> 是朋友，那么&nbsp;<code>b</code>&nbsp;和 <code>a</code> 也是朋友。同样，如果 <code>a</code> 和 <code>b</code> 是朋友，或者&nbsp;<code>a</code> 是 <code>b</code> 朋友的朋友 ，那么 <code>a</code> 和 <code>b</code>&nbsp;认识。</p>

<p>返回圈子里所有人之间都认识的最早时间。如果找不到最早时间，就返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>logs = [[20190101,0,1],[20190104,3,4],[20190107,2,3],[20190211,1,5],[20190224,2,4],[20190301,0,3],[20190312,1,2],[20190322,4,5]], N = 6
<strong>输出：</strong>20190301
<strong>解释：</strong>
第一次结交发生在 timestamp = 20190101，0 和 1 成为好友，社交朋友圈如下 [0,1], [2], [3], [4], [5]。
第二次结交发生在 timestamp = 20190104，3 和 4 成为好友，社交朋友圈如下 [0,1], [2], [3,4], [5].
第三次结交发生在 timestamp = 20190107，2 和 3 成为好友，社交朋友圈如下 [0,1], [2,3,4], [5].
第四次结交发生在 timestamp = 20190211，1 和 5 成为好友，社交朋友圈如下 [0,1,5], [2,3,4].
第五次结交发生在 timestamp = 20190224，2 和 4 已经是好友了。
第六次结交发生在 timestamp = 20190301，0 和 3 成为好友，大家都互相熟识了。
</pre>

<p><strong class="example">示例 2:</strong></p>

<pre>
<strong>输入:</strong> logs = [[0,2,0],[1,0,1],[3,0,3],[4,1,2],[7,3,1]], n = 4
<strong>输出:</strong> 3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= logs.length &lt;= 10<sup>4</sup></code></li>
	<li><code>logs[i].length == 3</code></li>
	<li><code>0 &lt;= timestamp<sub>i</sub>&nbsp;&lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub>&nbsp;&lt;= n - 1</code></li>
	<li><code>x<sub>i</sub>&nbsp;!= y<sub>i</sub></code></li>
	<li><code>timestamp<sub>i</sub></code>&nbsp;中的所有时间戳&nbsp;<strong>均</strong><strong>不同</strong></li>
	<li>所有的对 <code>(xi, yi)</code> 在输入中最多出现一次</li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 并查集

> **思考**
>
> 问题等价于求最早时刻使 $n$ 人落在同一连通块。日志按时间乱序给出，因此须先按时间戳排序再依次处理。
>
> 每次结交若两人尚属不同集合，则用并查集合并并把连通块计数减一；查找与合并均可摊到近常数。计数减至 $1$ 时全体已互通，返回该条日志的时间；若扫完仍多于一块则返回 $-1$。

我们将所有的日志按照时间戳从小到大排序，然后遍历排序后的日志，利用并查集判断当前日志中的两个人是否已经是朋友，如果不是朋友，则将两个人合并成一个朋友圈，直到所有人都在一个朋友圈中，返回当前日志的时间戳。

如果遍历完所有日志，还没有所有人都在一个朋友圈中，则返回 $-1$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为日志的数量。

## Solution Explanation (English)

### Solution 1: Sorting + Union-Find

> **Thinking**
>
> We need the earliest time when all $n$ people lie in one connected component. Logs arrive unordered, so sort them by timestamp and process in order.
>
> If the two people are still in different sets, union them and decrement the component count. Union-find makes the find/merge step nearly constant. When the count reaches $1$, everyone is connected and that timestamp is the answer; if logs run out first, return $-1$.

We sort all the logs in ascending order by timestamp, then traverse the sorted logs. Using a union-find set, we check whether the two people in the current log are already friends. If they are not friends, we merge them into one friend circle, until everyone is in one friend circle, then return the timestamp of the current log.

If we have traversed all the logs and not everyone is in one friend circle, then return $-1$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of logs.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 logs 与人数 n"]) --> A["初始化 n 人并查集，连通块数 blocks = n"]
    A --> B["将 logs 按时间戳 t 升序排序"]
    B --> C["遍历日志 (t, x, y)，查根 rx = find(x), ry = find(y)"]
    C --> D{"rx ≠ ry?"}
    D -->|"是"| E["合并集合并令 blocks 减 1"]
    E --> F{"blocks == 1?"}
    F -->|"是"| G(["全体已熟识，返回时间 t"])
    F -->|"否"| C
    D -->|"否"| C
    C -->|"遍历结束未全连通"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1101 The Earliest Moment When Everyone Become Friends.js](./1101%20The%20Earliest%20Moment%20When%20Everyone%20Become%20Friends.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/the-earliest-moment-when-everyone-become-friends/description/
 */

function earliestAcq(logs, n) {
    const p = Array(n).fill(0).map((_, i)=>i);
    const find = (x)=>{
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    logs.sort((a, b)=>a[0] - b[0]);
    for (const [t, x, y] of logs){
        const rx = find(x);
        const ry = find(y);
        if (rx !== ry) {
            p[rx] = ry;
            if (--n === 1) {
                return t;
            }
        }
    }
    return -1;
}
```

### Go

> 源码：[1101 The Earliest Moment When Everyone Become Friends.go](./1101%20The%20Earliest%20Moment%20When%20Everyone%20Become%20Friends.go)

```go
// @desc see:https://leetcode.com/problems/the-earliest-moment-when-everyone-become-friends/description/

func earliestAcq(logs [][]int, n int) int {
	sort.Slice(logs, func(i, j int) bool { return logs[i][0] < logs[j][0] })
	p := make([]int, n)
	for i := range p {
		p[i] = i
	}
	var find func(int) int
	find = func(x int) int {
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}
	for _, log := range logs {
		t, x, y := log[0], log[1], log[2]
		if find(x) == find(y) {
			continue
		}
		p[find(x)] = find(y)
		n--
		if n == 1 {
			return t
		}
	}
	return -1
}
```

### Rust

> 源码：[1101 The Earliest Moment When Everyone Become Friends.rs](./1101%20The%20Earliest%20Moment%20When%20Everyone%20Become%20Friends.rs)

```rust
// @desc see:https://leetcode.com/problems/the-earliest-moment-when-everyone-become-friends/description/

struct UnionFind {
    p: Vec<usize>,
    size: Vec<usize>,
}

impl UnionFind {
    fn new(n: usize) -> Self {
        let p: Vec<usize> = (0..n).collect();
        let size = vec![1; n];
        UnionFind { p, size }
    }

    fn find(&mut self, x: usize) -> usize {
        if self.p[x] != x {
            self.p[x] = self.find(self.p[x]);
        }
        self.p[x]
    }

    fn union(&mut self, a: usize, b: usize) -> bool {
        let pa = self.find(a);
        let pb = self.find(b);
        if pa == pb {
            false
        } else if self.size[pa] > self.size[pb] {
            self.p[pb] = pa;
            self.size[pa] += self.size[pb];
            true
        } else {
            self.p[pa] = pb;
            self.size[pb] += self.size[pa];
            true
        }
    }
}

impl Solution {
    pub fn earliest_acq(logs: Vec<Vec<i32>>, n: i32) -> i32 {
        let mut logs = logs;
        logs.sort_by(|a, b| a[0].cmp(&b[0]));
        let mut uf = UnionFind::new(n as usize);
        let mut n = n;
        for log in logs {
            let t = log[0];
            let x = log[1] as usize;
            let y = log[2] as usize;
            if uf.union(x, y) {
                n -= 1;
                if n == 1 {
                    return t;
                }
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1101](https://leetcode.cn/problems/the-earliest-moment-when-everyone-become-friends/description/) · [LeetCode #1101](https://leetcode.com/problems/the-earliest-moment-when-everyone-become-friends/description/)。
