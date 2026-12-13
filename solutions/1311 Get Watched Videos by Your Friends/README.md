# [1311. 获取你好友已观看的视频 (Get Watched Videos by Your Friends)](https://leetcode.cn/problems/get-watched-videos-by-your-friends/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`图`、`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/get-watched-videos-by-your-friends/description/) · [LeetCode 英文题面](https://leetcode.com/problems/get-watched-videos-by-your-friends/description/) | 源码：[JavaScript](./1311%20Get%20Watched%20Videos%20by%20Your%20Friends.js) · [Go](./1311%20Get%20Watched%20Videos%20by%20Your%20Friends.go) · [Rust](./1311%20Get%20Watched%20Videos%20by%20Your%20Friends.rs)

## 题目描述

<p>有&nbsp;<code>n</code> 个人，每个人都有一个&nbsp; <code>0</code>&nbsp;到&nbsp;<code>n-1</code>&nbsp;的唯一&nbsp;<em>id</em>&nbsp;。</p>

<p>给你数组 <code>watchedVideos</code>&nbsp; 和&nbsp;<code>friends</code>&nbsp;，其中&nbsp;<code>watchedVideos[i]</code>&nbsp; 和&nbsp;<code>friends[i]</code>&nbsp;分别表示&nbsp;<code>id = i</code>&nbsp;的人观看过的视频列表和他的好友列表。</p>

<p>Level&nbsp;<strong>1</strong>&nbsp;的视频包含所有你好友观看过的视频，level&nbsp;<strong>2</strong>&nbsp;的视频包含所有你好友的好友观看过的视频，以此类推。一般的，Level 为 <strong>k</strong>&nbsp;的视频包含所有从你出发，最短距离为&nbsp;<strong>k</strong>&nbsp;的好友观看过的视频。</p>

<p>给定你的&nbsp;<code>id</code>&nbsp; 和一个&nbsp;<code>level</code>&nbsp;值，请你找出所有指定 <code>level</code> 的视频，并将它们按观看频率升序返回。如果有频率相同的视频，请将它们按字母顺序从小到大排列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/leetcode_friends_1.png" style="height: 179px; width: 129px;"></strong></p>

<pre><strong>输入：</strong>watchedVideos = [[&quot;A&quot;,&quot;B&quot;],[&quot;C&quot;],[&quot;B&quot;,&quot;C&quot;],[&quot;D&quot;]], friends = [[1,2],[0,3],[0,3],[1,2]], id = 0, level = 1
<strong>输出：</strong>[&quot;B&quot;,&quot;C&quot;] 
<strong>解释：</strong>
你的 id 为 0（绿色），你的朋友包括（黄色）：
id 为 1 -&gt; watchedVideos = [&quot;C&quot;]&nbsp;
id 为 2 -&gt; watchedVideos = [&quot;B&quot;,&quot;C&quot;]&nbsp;
你朋友观看过视频的频率为：
B -&gt; 1&nbsp;
C -&gt; 2
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/leetcode_friends_2.png" style="height: 179px; width: 129px;"></strong></p>

<pre><strong>输入：</strong>watchedVideos = [[&quot;A&quot;,&quot;B&quot;],[&quot;C&quot;],[&quot;B&quot;,&quot;C&quot;],[&quot;D&quot;]], friends = [[1,2],[0,3],[0,3],[1,2]], id = 0, level = 2
<strong>输出：</strong>[&quot;D&quot;]
<strong>解释：</strong>
你的 id 为 0（绿色），你朋友的朋友只有一个人，他的 id 为 3（黄色）。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == watchedVideos.length ==&nbsp;friends.length</code></li>
	<li><code>2 &lt;= n&nbsp;&lt;= 100</code></li>
	<li><code>1 &lt;=&nbsp;watchedVideos[i].length &lt;= 100</code></li>
	<li><code>1 &lt;=&nbsp;watchedVideos[i][j].length &lt;= 8</code></li>
	<li><code>0 &lt;= friends[i].length &lt; n</code></li>
	<li><code>0 &lt;= friends[i][j]&nbsp;&lt; n</code></li>
	<li><code>0 &lt;= id &lt; n</code></li>
	<li><code>1 &lt;= level &lt; n</code></li>
	<li>如果&nbsp;<code>friends[i]</code> 包含&nbsp;<code>j</code>&nbsp;，那么&nbsp;<code>friends[j]</code> 包含&nbsp;<code>i</code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 需要恰好 $\textit{level}$ 跳的好友所看视频，并按出现次数、名称排序。沿好友关系盲目深搜难以卡在精确层数，也容易重复访问。从 $id$ 做 $\textit{level}$ 轮广度优先，第 $\textit{level}$ 轮结束时队列里恰为该层好友。
>
> 再用计数表统计这些人所看视频，按 $(\textit{cnt}[v], v)$ 排序后输出名称。访问集合避免同一人进入多层。

我们可以使用广度优先搜索的方法，从 $id$ 出发，找到所有距离为 $\textit{level}$ 的好友，然后统计这些好友观看的视频。

具体地，我们可以使用一个队列 $q$ 来存储当前层的好友，初始时将 $id$ 加入队列 $q$ 中，用一个哈希表或者布尔数组 $\textit{vis}$ 来记录已经访问过的好友，然后进行 $\textit{level}$ 次循环，每次循环将队列中的所有好友出队，并将他们的好友加入队列，直到找到所有距禒为 $\textit{level}$ 的好友。

然后，我们使用一个哈希表 $\textit{cnt}$ 来统计这些好友观看的视频及其频率，最后将哈希表中的键值对按照频率升序排序，如果频率相同，则按照视频名称升序排序。最后返回排序后的视频名称列表。

时间复杂度 $O(n + m + v \log v)$，空间复杂度 $O(n + v)$。其中 $n$ 和 $m$ 分别是数组 $\textit{watchedVideos}$ 和 $\textit{friends}$ 的长度，而 $v$ 是所有好友观看的视频数量。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> We need videos watched by friends exactly $\textit{level}$ hops away, ordered by frequency then name. Unbounded DFS does not stop on a precise layer and revisits people. $\textit{level}$ rounds of BFS from $id$ leave exactly that layer in the queue.
>
> A counter tallies their videos; sorting by $(\textit{cnt}[v], v)$ produces the names. A visited set keeps a person from entering more than once.

We can use the Breadth-First Search (BFS) method to start from $id$ and find all friends at a distance of $\textit{level}$, then count the videos watched by these friends.

Specifically, we can use a queue $q$ to store the friends at the current level. Initially, add $id$ to the queue $q$. Use a hash table or a boolean array $\textit{vis}$ to record the friends that have already been visited. Then, perform $\textit{level}$ iterations, in each iteration dequeue all friends from the queue and enqueue their friends until all friends at distance $\textit{level}$ are found.

Next, we use a hash table $\textit{cnt}$ to count the videos watched by these friends and their frequencies. Finally, sort the key-value pairs in the hash table in ascending order by frequency, and if frequencies are the same, sort by video name in ascending order. Return the sorted list of video names.

The time complexity is $O(n + m + v \log v)$, and the space complexity is $O(n + v)$, where $n$ and $m$ are the lengths of the arrays $\textit{watchedVideos}$ and $\textit{friends}$, respectively, and $v$ is the total number of videos watched by all friends.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 watchedVideos, friends, id, level"]) --> A["id 入队并标记 vis, 执行 level 轮 BFS"]
    A --> B["每轮仅将未访问好友入队并标记 vis"]
    B --> C["level 轮后队列即为目标层好友"]
    C --> D["哈希表统计这些好友观看视频的频次"]
    D --> E["按频次升序、名称字典序排序视频"]
    E --> Z(["返回排序后的视频名称列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1311 Get Watched Videos by Your Friends.js](./1311%20Get%20Watched%20Videos%20by%20Your%20Friends.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/get-watched-videos-by-your-friends/description/
 */

/**
 * @param {string[][]} watchedVideos
 * @param {number[][]} friends
 * @param {number} id
 * @param {number} level
 * @return {string[]}
 */
function watchedVideosByFriends(watchedVideos, friends, id, level) {
    let q = [
        id
    ];
    const n = friends.length;
    const vis = Array(n).fill(false);
    vis[id] = true;
    while(level-- > 0){
        const nq = [];
        for (const i of q){
            for (const j of friends[i]){
                if (!vis[j]) {
                    vis[j] = true;
                    nq.push(j);
                }
            }
        }
        q = nq;
    }
    const cnt = {};
    for (const i of q){
        for (const v of watchedVideos[i]){
            cnt[v] = (cnt[v] || 0) + 1;
        }
    }
    const ans = Object.keys(cnt);
    ans.sort((a, b)=>{
        if (cnt[a] === cnt[b]) {
            return a.localeCompare(b);
        }
        return cnt[a] - cnt[b];
    });
    return ans;
}
```

### Go

> 源码：[1311 Get Watched Videos by Your Friends.go](./1311%20Get%20Watched%20Videos%20by%20Your%20Friends.go)

```go
// @desc see:https://leetcode.com/problems/get-watched-videos-by-your-friends/description/

func watchedVideosByFriends(watchedVideos [][]string, friends [][]int, id int, level int) []string {
	q := []int{id}
	n := len(friends)
	vis := make([]bool, n)
	vis[id] = true
	for level > 0 {
		level--
		nextQ := []int{}
		for _, i := range q {
			for _, j := range friends[i] {
				if !vis[j] {
					vis[j] = true
					nextQ = append(nextQ, j)
				}
			}
		}
		q = nextQ
	}
	cnt := make(map[string]int)
	for _, i := range q {
		for _, v := range watchedVideos[i] {
			cnt[v]++
		}
	}
	ans := []string{}
	for key := range cnt {
		ans = append(ans, key)
	}
	sort.Slice(ans, func(i, j int) bool {
		if cnt[ans[i]] == cnt[ans[j]] {
			return ans[i] < ans[j]
		}
		return cnt[ans[i]] < cnt[ans[j]]
	})
	return ans
}
```

### Rust

> 源码：[1311 Get Watched Videos by Your Friends.rs](./1311%20Get%20Watched%20Videos%20by%20Your%20Friends.rs)

```rust
// @desc see:https://leetcode.com/problems/get-watched-videos-by-your-friends/description/

use std::collections::{HashMap, VecDeque};
use std::mem;

impl Solution {
    fn get_key(s: &str) -> u64 {
        let mut bytes = [0; 8];

        for (target, c) in bytes.iter_mut().zip(s.bytes()) {
            *target = c;
        }

        u64::from_be_bytes(bytes)
    }

    pub fn watched_videos_by_friends(
        watched_videos: Vec<Vec<String>>,
        friends: Vec<Vec<i32>>,
        id: i32,
        level: i32,
    ) -> Vec<String> {
        let mut watched_videos = watched_videos;
        let n = watched_videos.len();
        let id = id as usize;
        let mut queue = VecDeque::from([id]);
        let mut visited = vec![false; n];

        visited[id] = true;

        for _ in 0..level {
            for _ in 0..queue.len() {
                let current = queue.pop_front().unwrap();

                for &next in &friends[current] {
                    let next = next as usize;

                    if let visited_value @ false = &mut visited[next] {
                        *visited_value = true;

                        queue.push_back(next);
                    }
                }
            }

            if queue.is_empty() {
                break;
            }
        }

        let mut frequencies = HashMap::<_, u16>::new();
        let mut result = Vec::new();

        for friend in queue {
            for video in mem::take(&mut watched_videos[friend]) {
                frequencies
                    .entry(Self::get_key(&video))
                    .and_modify(|count| *count += 1)
                    .or_insert_with(|| {
                        result.push(video);

                        1
                    });
            }
        }

        result.sort_unstable_by_key(|video| {
            let key = Self::get_key(video);

            (frequencies[&key], key)
        });

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1311](https://leetcode.cn/problems/get-watched-videos-by-your-friends/description/) · [LeetCode #1311](https://leetcode.com/problems/get-watched-videos-by-your-friends/description/)。
