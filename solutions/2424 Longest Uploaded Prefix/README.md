# [2424. 最长上传前缀 (Longest Uploaded Prefix)](https://leetcode.cn/problems/longest-uploaded-prefix/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`并查集`、`设计`、`树状数组`、`线段树`、`哈希表`、`二分查找`、`有序集合`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-uploaded-prefix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-uploaded-prefix/description/) | 源码：[JavaScript](./2424%20Longest%20Uploaded%20Prefix.js) · [Go](./2424%20Longest%20Uploaded%20Prefix.go) · [Rust](./2424%20Longest%20Uploaded%20Prefix.rs)

## 题目描述

<p>给你一个&nbsp;<code>n</code>&nbsp;个视频的上传序列，每个视频编号为&nbsp;<code>1</code>&nbsp;到&nbsp;<code>n</code>&nbsp;之间的 <strong>不同</strong>&nbsp;数字，你需要依次将这些视频上传到服务器。请你实现一个数据结构，在上传的过程中计算 <strong>最长上传前缀</strong>&nbsp;。</p>

<p>如果&nbsp;<strong>闭区间</strong>&nbsp;<code>1</code>&nbsp;到&nbsp;<code>i</code>&nbsp;之间的视频全部都已经被上传到服务器，那么我们称 <code>i</code>&nbsp;是上传前缀。最长上传前缀指的是符合定义的 <code>i</code>&nbsp;中的 <strong>最大值</strong>&nbsp;。<br>
<br>
请你实现&nbsp;<code>LUPrefix</code>&nbsp;类：</p>

<ul>
	<li><code>LUPrefix(int n)</code>&nbsp;初始化一个 <code>n</code>&nbsp;个视频的流对象。</li>
	<li><code>void upload(int video)</code>&nbsp;上传&nbsp;<code>video</code>&nbsp;到服务器。</li>
	<li><code>int longest()</code>&nbsp;返回上述定义的 <strong>最长上传前缀</strong>&nbsp;的长度。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>
["LUPrefix", "upload", "longest", "upload", "longest", "upload", "longest"]
[[4], [3], [], [1], [], [2], []]
<strong>输出：</strong>
[null, null, 0, null, 1, null, 3]

<strong>解释：</strong>
LUPrefix server = new LUPrefix(4);   // 初始化 4个视频的上传流
server.upload(3);                    // 上传视频 3 。
server.longest();                    // 由于视频 1 还没有被上传，最长上传前缀是 0 。
server.upload(1);                    // 上传视频 1 。
server.longest();                    // 前缀 [1] 是最长上传前缀，所以我们返回 1 。
server.upload(2);                    // 上传视频 2 。
server.longest();                    // 前缀 [1,2,3] 是最长上传前缀，所以我们返回 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= video &lt;= 10<sup>5</sup></code></li>
	<li><code>video</code>&nbsp;中所有值 <strong>互不相同</strong>&nbsp;。</li>
	<li><code>upload</code> 和&nbsp;<code>longest</code>&nbsp;<strong>总调用</strong> 次数至多不超过&nbsp;<code>2 * 10<sup>5</sup></code>&nbsp;次。</li>
	<li>至少会调用&nbsp;<code>longest</code>&nbsp;一次。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 上传与查询各至多 $2\times 10^5$ 次，每次不能扫描 $[1,n]$。最长前缀是从 $1$ 起连续已上传的最大 $r$，新视频只有接到 $r+1$ 时才会推动 $r$。
>
> 用集合记录已上传编号，变量 $r$ 为当前前缀。上传后若 $r+1$ 已在集合中则循环递增。每个编号使 $r$ 前进至多一次，均摊 $O(1)$。

我们用变量 $r$ 记录当前的最长上传前缀，用数组或哈希表 $s$ 记录已经上传的视频。

每次上传视频 `video` 时，将 `s[video]` 置为 `true`，然后循环判断 `s[r + 1]` 是否为 `true`，如果是，则更新 $r$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为视频总数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Up to $2\times 10^5$ uploads and queries forbid scanning $[1,n]$ each time. The longest prefix is the largest $r$ such that $1..r$ are all uploaded; only uploading $r+1$ can extend it.
>
> Store uploaded ids in a set and keep $r$. After an upload, increment $r$ while $r+1$ is present. Each id advances $r$ at most once, so the extra work is linear overall.

We use a variable $r$ to record the current longest prefix of uploaded videos, and an array or hash table $s$ to record the videos that have been uploaded.

Each time a video is uploaded, we set `s[video]` to `true`, then loop to check whether `s[r + 1]` is `true`. If it is, we update $r$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the total number of videos.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化状态数组 uploaded 与前缀指针 prefix = 0"]) --> A{"调用接口方法?"}
    A -->|"upload(video)"| B["标记 uploaded[video] = 1"]
    B --> C{"下一视频 uploaded[prefix + 1] 已上传?"}
    C -->|"是"| D["前缀指针 prefix 自增 1"]
    D --> C
    C -->|"否"| E(["完成上传更新"])
    A -->|"longest()"| F(["直接返回当前 prefix"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2424 Longest Uploaded Prefix.js](./2424%20Longest%20Uploaded%20Prefix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-uploaded-prefix/description/
 */

/**
 * @param {number} n
 */
var LUPrefix = function(n) {
  this.uploaded = new Uint8Array(n + 2);
  this.prefix = 0;
};

/** 
 * @param {number} video
 * @return {void}
 */
LUPrefix.prototype.upload = function(video) {
  this.uploaded[video] = 1;
  while (this.uploaded[this.prefix + 1]) {
    this.prefix++;
  }
};

/**
 * @return {number}
 */
LUPrefix.prototype.longest = function() {
  return this.prefix;
};
```

### Go

> 源码：[2424 Longest Uploaded Prefix.go](./2424%20Longest%20Uploaded%20Prefix.go)

```go
// @desc see:https://leetcode.com/problems/longest-uploaded-prefix/description/

type LUPrefix struct {
	r int
	s []bool
}

func Constructor(n int) LUPrefix {
	return LUPrefix{0, make([]bool, n+1)}
}

func (this *LUPrefix) Upload(video int) {
	this.s[video] = true
	for this.r+1 < len(this.s) && this.s[this.r+1] {
		this.r++
	}
}

func (this *LUPrefix) Longest() int {
	return this.r
}

/**
 * Your LUPrefix object will be instantiated and called as such:
 * obj := Constructor(n);
 * obj.Upload(video);
 * param_2 := obj.Longest();
 */
```

### Rust

> 源码：[2424 Longest Uploaded Prefix.rs](./2424%20Longest%20Uploaded%20Prefix.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-uploaded-prefix/description/

pub struct LUPrefix {
    states: Box<[i32]>,
}

impl LUPrefix {
    fn new(n: i32) -> Self {
        Self {
            states: vec![0; n.cast_unsigned() as usize].into_boxed_slice(),
        }
    }

    fn upload(&mut self, video: i32) {
        let video = video.cast_unsigned() as usize;

        let (start, end) = match (
            self.states.get(video.wrapping_sub(2)).filter(|&&x| x != 0),
            self.states.get(video).filter(|&&x| x != 0),
        ) {
            (None, None) => (video, video),
            (None, Some(&end)) => (video, end as usize),
            (Some(&start), None) => (start as usize, video),
            (Some(&start), Some(&end)) => (start as usize, end as usize),
        };

        self.states[start - 1] = end as _;
        self.states[end - 1] = start as _;
    }

    fn longest(&self) -> i32 {
        self.states[0]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2424](https://leetcode.cn/problems/longest-uploaded-prefix/description/) · [LeetCode #2424](https://leetcode.com/problems/longest-uploaded-prefix/description/)。
