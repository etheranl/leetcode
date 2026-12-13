# [2374. 边积分最高的节点 (Node With Highest Edge Score)](https://leetcode.cn/problems/node-with-highest-edge-score/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/node-with-highest-edge-score/description/) · [LeetCode 英文题面](https://leetcode.com/problems/node-with-highest-edge-score/description/) | 源码：[JavaScript](./2374%20Node%20With%20Highest%20Edge%20Score.js) · [Go](./2374%20Node%20With%20Highest%20Edge%20Score.go) · [Rust](./2374%20Node%20With%20Highest%20Edge%20Score.rs)

## 题目描述

<p>给你一个有向图，图中有 <code>n</code> 个节点，节点编号从 <code>0</code> 到 <code>n - 1</code> ，其中每个节点都 <strong>恰有一条</strong> 出边。</p>

<p>图由一个下标从 <strong>0</strong> 开始、长度为 <code>n</code> 的整数数组 <code>edges</code> 表示，其中 <code>edges[i]</code> 表示存在一条从节点 <code>i</code> 到节点 <code>edges[i]</code> 的 <strong>有向</strong> 边。</p>

<p>节点 <code>i</code> 的 <strong>边积分</strong> 定义为：所有存在一条指向节点 <code>i</code> 的边的节点的 <strong>编号</strong> 总和。</p>

<p>返回 <strong>边积分</strong> 最高的节点。如果多个节点的 <strong>边积分</strong> 相同，返回编号 <strong>最小</strong> 的那个。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img src="./images/image-20220620195403-1.png" style="width: 450px; height: 260px;">
<pre><strong>输入：</strong>edges = [1,0,0,0,0,7,7,5]
<strong>输出：</strong>7
<strong>解释：</strong>
- 节点 1、2、3 和 4 都有指向节点 0 的边，节点 0 的边积分等于 1 + 2 + 3 + 4 = 10 。
- 节点 0 有一条指向节点 1 的边，节点 1 的边积分等于 0 。
- 节点 7 有一条指向节点 5 的边，节点 5 的边积分等于 7 。
- 节点 5 和 6 都有指向节点 7 的边，节点 7 的边积分等于 5 + 6 = 11 。
节点 7 的边积分最高，所以返回 7 。
</pre>

<p><strong>示例 2：</strong></p>
<img src="./images/image-20220620200212-3.png" style="width: 150px; height: 155px;">
<pre><strong>输入：</strong>edges = [2,0,0,2]
<strong>输出：</strong>0
<strong>解释：
</strong>- 节点 1 和 2 都有指向节点 0 的边，节点 0 的边积分等于 1 + 2 = 3 。
- 节点 0 和 3 都有指向节点 2 的边，节点 2 的边积分等于 0 + 3 = 3 。
节点 0 和 2 的边积分都是 3 。由于节点 0 的编号更小，返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == edges.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= edges[i] &lt; n</code></li>
	<li><code>edges[i] != i</code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 边积分是指向该点的下标之和。 $n \le 10^5$，一次累加即可，并列取较小编号。
>
> 数组 $\textit{cnt}[j]$ 加上来源 $i$。边走边与当前最优比较，避免第二遍扫描。

我们定义一个长度为 $n$ 的数组 $\textit{cnt}$，其中 $\textit{cnt}[i]$ 表示节点 $i$ 的边积分，初始时所有元素均为 $0$。定义一个答案变量 $\textit{ans}$，初始时为 $0$。

接下来，我们遍历数组 $\textit{edges}$，对于每个节点 $i$，以及它的出边节点 $j$，我们更新 $\textit{cnt}[j]$ 为 $\textit{cnt}[j] + i$。如果 $\textit{cnt}[\textit{ans}] < \textit{cnt}[j]$ 或者 $\textit{cnt}[\textit{ans}] = \textit{cnt}[j]$ 且 $j < \textit{ans}$，我们更新 $\textit{ans}$ 为 $j$。

最后，返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{edges}$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Traversal

> **Thinking**
>
> A node’s edge score is the sum of indices that point to it. $n \le 10^5$, so one accumulation suffices; ties take the smaller index.
>
> Add source $i$ into $\textit{cnt}[j]$ and compare with the current best on the fly, avoiding a second scan.

We define an array $\textit{cnt}$ of length $n$, where $\textit{cnt}[i]$ represents the edge score of node $i$. Initially, all elements are $0$. We also define an answer variable $\textit{ans}$, initially set to $0$.

Next, we traverse the array $\textit{edges}$. For each node $i$ and its outgoing edge node $j$, we update $\textit{cnt}[j]$ to $\textit{cnt}[j] + i$. If $\textit{cnt}[\textit{ans}] < \textit{cnt}[j]$ or $\textit{cnt}[\textit{ans}] = \textit{cnt}[j]$ and $j < \textit{ans}$, we update $\textit{ans}$ to $j$.

Finally, return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{edges}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入出边数组 edges"]) --> A["初始化积分数组 cnt 与最优节点 ans = 0"]
    A --> B["遍历节点 i, 令目标点 j = edges[i]"]
    B --> C["累加积分 cnt[j] += i"]
    C --> D{"cnt[j] 大于 cnt[ans], 或相等且 j 小于 ans?"}
    D -->|"是"| E["更新最优节点 ans = j"]
    D -->|"否"| B
    E --> B
    B -->|"遍历结束"| Z(["返回积分最高节点 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2374 Node With Highest Edge Score.js](./2374%20Node%20With%20Highest%20Edge%20Score.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/node-with-highest-edge-score/description/
 */

/**
 * @param {number[]} edges
 * @return {number}
 */
function edgeScore(edges) {
    const n = edges.length;
    const cnt = Array(n).fill(0);
    let ans = 0;
    for(let i = 0; i < n; ++i){
        const j = edges[i];
        cnt[j] += i;
        if (cnt[ans] < cnt[j] || cnt[ans] === cnt[j] && j < ans) {
            ans = j;
        }
    }
    return ans;
}
```

### Go

> 源码：[2374 Node With Highest Edge Score.go](./2374%20Node%20With%20Highest%20Edge%20Score.go)

```go
// @desc see:https://leetcode.com/problems/node-with-highest-edge-score/description/

func edgeScore(edges []int) (ans int) {
	cnt := make([]int, len(edges))
	for i, j := range edges {
		cnt[j] += i
		if cnt[ans] < cnt[j] || (cnt[ans] == cnt[j] && j < ans) {
			ans = j
		}
	}
	return
}
```

### Rust

> 源码：[2374 Node With Highest Edge Score.rs](./2374%20Node%20With%20Highest%20Edge%20Score.rs)

```rust
// @desc see:https://leetcode.com/problems/node-with-highest-edge-score/description/

impl Solution {
    pub fn edge_score(edges: Vec<i32>) -> i32 {
        let n = edges.len();
        let mut cnt = vec![0_i64; n];
        let mut ans = 0;

        for (i, &j) in edges.iter().enumerate() {
            let j = j as usize;
            cnt[j] += i as i64;
            if cnt[ans] < cnt[j] || (cnt[ans] == cnt[j] && j < ans) {
                ans = j;
            }
        }

        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2374](https://leetcode.cn/problems/node-with-highest-edge-score/description/) · [LeetCode #2374](https://leetcode.com/problems/node-with-highest-edge-score/description/)。
