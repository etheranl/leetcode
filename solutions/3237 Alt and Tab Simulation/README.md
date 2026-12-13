# [3237. Alt 和 Tab 模拟 (Alt and Tab Simulation) 🔒](https://leetcode.cn/problems/alt-and-tab-simulation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/alt-and-tab-simulation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/alt-and-tab-simulation/description/) | 源码：[JavaScript](./3237%20Alt%20and%20Tab%20Simulation.js) · [Go](./3237%20Alt%20and%20Tab%20Simulation.go) · [Rust](./3237%20Alt%20and%20Tab%20Simulation.rs)

## 题目描述

<p>有&nbsp;<code>n</code>&nbsp;个编号从&nbsp; <code>1</code> 到&nbsp;<code>n</code>&nbsp;的打开的窗口，我们想要模拟使用&nbsp;alt + tab 键在窗口之间导航。</p>

<p>给定数组&nbsp;<code>windows</code>&nbsp;包含窗口的初始顺序（第一个元素在最前面，最后一个元素在最后面）。</p>

<p>同时给定数组&nbsp;<code>queries</code>&nbsp;表示每一次查询中，编号为&nbsp;<code>queries[i]</code>&nbsp;的窗口被切换到最前面。</p>

<p>返回&nbsp;<code>windows</code>&nbsp;数组的最后状态。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>windows = [1,2,3], queries = [3,3,2]</span></p>

<p><strong>输出：</strong><span class="example-io">[2,3,1]</span></p>

<p><strong>解释：</strong></p>

<p>以下是每次查询后的 windows 数组：</p>

<ul>
	<li>初始顺序：<code>[1,2,3]</code></li>
	<li>第一次查询后：<code>[<u><strong>3</strong></u>,1,2]</code></li>
	<li>第二次查询后：<code>[<u><strong>3</strong></u>,1,2]</code></li>
	<li>最后一次查询后：<code>[<u><strong>2</strong></u>,3,1]</code></li>
</ul>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>windows = [1,4,2,3], queries = [4,1,3]</span></p>

<p><span class="example-io"><b>输出：</b>[3,1,4,2]</span></p>

<p><strong>解释：</strong></p>

<p>以下是每次查询后的 windows 数组：</p>

<ul>
	<li>初始顺序：<code>[1,4,2,3]</code></li>
	<li>第一次查询后：<code>[<u><strong>4</strong></u>,1,2,3]</code></li>
	<li>第二次查询后：<code>[<u><strong>1</strong></u>,4,2,3]</code></li>
	<li>最后一次查询后：<code>[<u><strong>3</strong></u>,1,4,2]</code></li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == windows.length &lt;= 10<sup>5</sup></code></li>
	<li><code>windows</code> 是&nbsp;<code>[1, n]</code>&nbsp;的一个排列。</li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries[i] &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 逆序遍历

> **思考**
>
> 每次查询把窗口提到最前。 $n,q\le 10^5$，若每次把元素移到数组头部则总时间平方。最终顺序由「最后一次被提到的先后」决定，越后的查询越靠前。
>
> 逆序扫查询，用集合去重后依次写入答案，再把从未出现的原窗口按原序接在后面。每个窗口至多入队一次。

根据题目描述，越是后面的查询，越是出现在最前面的位置。因此，我们可以逆序遍历 $\textit{queries}$ 数组，用一个哈希表 $s$ 记录已经出现过的窗口。对于每一个查询，如果当前窗口不在哈希表中，我们将其加入答案数组，并将其加入哈希表中。最后，我们再次遍历 $\textit{windows}$ 数组，将不在哈希表中的窗口加入答案数组。

时间复杂度 $O(n + m)$，空间复杂度 $O(m)$。其中 $n$ 和 $m$ 分别为 $\textit{windows}$ 和 $\textit{queries}$ 数组的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Reverse Traversal

> **Thinking**
>
> Each query brings a window to the front. $n,q\le 10^5$, so moving an element to the head of an array each time is quadratic. The final order is the last-bring-to-front order: later queries sit further left.
>
> Scan queries backward, append each unseen id, then append original windows that never appeared. Each window is enqueued at most once.

According to the problem description, the later the query, the earlier it appears in the result. Therefore, we can traverse the $\textit{queries}$ array in reverse order, using a hash table $s$ to record the windows that have already appeared. For each query, if the current window is not in the hash table, we add it to the answer array and also add it to the hash table. Finally, we traverse the $\textit{windows}$ array again, adding the windows that are not in the hash table to the answer array.

The time complexity is $O(n + m)$, and the space complexity is $O(m)$, where $n$ and $m$ are the lengths of the $\textit{windows}$ and $\textit{queries}$ arrays, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入初始 windows 与查询 queries"]) --> A["初始化布尔标记 s 与结果数组 ans"]
    A --> B["从后往前逆序遍历 queries[i]"]
    B --> C{"窗口 q 是否未在 s 中出现?"}
    C -->|"是"| D["标记 s[q] = true 并加入 ans"]
    C -->|"否"| B
    D --> B
    B -->|"查询遍历完"| E["顺序遍历 windows 将未标记窗口追加至 ans"]
    E --> Z(["返回最终窗口顺序 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3237 Alt and Tab Simulation.js](./3237%20Alt%20and%20Tab%20Simulation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/alt-and-tab-simulation/description/
 */

function simulationResult(windows, queries) {
    const n = windows.length;
    const s = Array(n + 1).fill(false);
    const ans = [];
    for(let i = queries.length - 1; i >= 0; i--){
        const q = queries[i];
        if (!s[q]) {
            s[q] = true;
            ans.push(q);
        }
    }
    for (const w of windows){
        if (!s[w]) {
            ans.push(w);
        }
    }
    return ans;
}
```

### Go

> 源码：[3237 Alt and Tab Simulation.go](./3237%20Alt%20and%20Tab%20Simulation.go)

```go
// @desc see:https://leetcode.com/problems/alt-and-tab-simulation/description/

func simulationResult(windows []int, queries []int) (ans []int) {
	n := len(windows)
	s := make([]bool, n+1)
	for i := len(queries) - 1; i >= 0; i-- {
		q := queries[i]
		if !s[q] {
			s[q] = true
			ans = append(ans, q)
		}
	}
	for _, w := range windows {
		if !s[w] {
			ans = append(ans, w)
		}
	}
	return
}
```

### Rust

> 源码：[3237 Alt and Tab Simulation.rs](./3237%20Alt%20and%20Tab%20Simulation.rs)

```rust
// @desc see:https://leetcode.com/problems/alt-and-tab-simulation/description/

impl Solution {
    pub fn simulation_result(windows: Vec<i32>, queries: Vec<i32>) -> Vec<i32> {
        let n = windows.len();
        let mut seen = vec![false; n + 1];
        let mut ans = Vec::with_capacity(n);
        for &q in queries.iter().rev() {
            let idx = q as usize;
            if !seen[idx] {
                seen[idx] = true;
                ans.push(q);
            }
        }
        for w in windows {
            if !seen[w as usize] {
                ans.push(w);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3237](https://leetcode.cn/problems/alt-and-tab-simulation/description/) · [LeetCode #3237](https://leetcode.com/problems/alt-and-tab-simulation/description/)。
