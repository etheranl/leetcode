# [3331. 修改后子树的大小 (Find Subtree Sizes After Changes)](https://leetcode.cn/problems/find-subtree-sizes-after-changes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/find-subtree-sizes-after-changes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-subtree-sizes-after-changes/description/) | 源码：[JavaScript](./3331%20Find%20Subtree%20Sizes%20After%20Changes.js) · [Go](./3331%20Find%20Subtree%20Sizes%20After%20Changes.go) · [Rust](./3331%20Find%20Subtree%20Sizes%20After%20Changes.rs)

## 题目描述

<p>给你一棵 <code>n</code>&nbsp;个节点且根节点为编号 0 的树，节点编号为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;。这棵树用一个长度为&nbsp;<code>n</code>&nbsp;的数组&nbsp;<code>parent</code>&nbsp;表示，其中&nbsp;<code>parent[i]</code>&nbsp;是第 <code>i</code>&nbsp;个节点的父亲节点的编号。由于节点 0 是根，<code>parent[0] == -1</code>&nbsp;。</p>

<p>给你一个长度为 <code>n</code>&nbsp;的字符串&nbsp;<code>s</code>&nbsp;，其中&nbsp;<code>s[i]</code>&nbsp;是节点 <code>i</code>&nbsp;对应的字符。</p>

<p>对于节点编号从 <code>1</code>&nbsp;到 <code>n - 1</code>&nbsp;的每个节点 <code>x</code>&nbsp;，我们 <strong>同时</strong> 执行以下操作 <strong>一次</strong>&nbsp;：</p>

<ul>
	<li>找到距离节点 <code>x</code>&nbsp;<strong>最近</strong>&nbsp;的祖先节点 <code>y</code>&nbsp;，且&nbsp;<code>s[x] == s[y]</code>&nbsp;。</li>
	<li>如果节点 <code>y</code>&nbsp;不存在，那么不做任何修改。</li>
	<li>否则，将节点 <code>x</code>&nbsp;与它父亲节点之间的边 <strong>删除</strong>&nbsp;，在 <code>x</code>&nbsp;与 <code>y</code>&nbsp;之间连接一条边，使&nbsp;<code>y</code>&nbsp;变为 <code>x</code>&nbsp;新的父节点。</li>
</ul>

<p>请你返回一个长度为 <code>n</code>&nbsp;的数组&nbsp;<code>answer</code>&nbsp;，其中&nbsp;<code>answer[i]</code>&nbsp;是 <strong>最终</strong>&nbsp;树中，节点 <code>i</code>&nbsp;为根的 <span data-keyword="subtree">子树</span> 的 <strong>大小</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>parent = [-1,0,0,1,1,1], s = "abaabc"</span></p>

<p><span class="example-io"><b>输出：</b>[6,3,1,1,1,1]</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/graphex1drawio.png" style="width: 230px; height: 277px;" /></p>

<p>节点 3 的父节点从节点 1 变为节点 0 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>parent = [-1,0,4,0,1], s = "abbba"</span></p>

<p><span class="example-io"><b>输出：</b>[5,2,1,1,1]</span></p>

<p><b>解释：</b></p>

<p><img alt="" src="./images/exgraph2drawio.png" style="width: 160px; height: 308px;" /></p>

<p>以下变化会同时发生：</p>

<ul>
	<li>节点 4 的父节点从节点 1 变为节点 0 。</li>
	<li>节点 2 的父节点从节点 4 变为节点 1 。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == parent.length == s.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li>对于所有的&nbsp;<code>i &gt;= 1</code>&nbsp;，都有&nbsp;<code>0 &lt;= parent[i] &lt;= n - 1</code>&nbsp;。</li>
	<li><code>parent[0] == -1</code></li>
	<li><code>parent</code>&nbsp;表示一棵合法的树。</li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每个节点可改挂到最近的、字母相同的祖先之下。 $n \le 10^5$，不能先显式改边再另做一遍子树统计。
>
> 一次 DFS 即可：用栈 $d[c]$ 记录字母 $c$ 的祖先链。回溯前若存在更近的同字母祖先，则把当前子树大小加到该祖先上，否则加到父节点。
>
> 后序保证 $\textit{ans}[i]$ 已含全部后代；弹栈后祖先链恢复，互不干扰。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A node may be reattached under its nearest ancestor with the same letter. With $n \le 10^5$ we should not rebuild the edge list and then recount subtrees.
>
> One DFS is enough: stacks $d[c]$ store ancestors of letter $c$. Before returning, we add the current subtree size to the previous same-letter ancestor if it exists, otherwise to the parent.
>
> Post-order ensures $\textit{ans}[i]$ already includes every descendant; popping the stack restores the ancestor chain.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入父数组 parent 与字母串 s"]) --> A["建树邻接表，初始化 ans 全 1 及 26 个字母祖先栈 d"]
    A --> B["DFS 进入节点 u 时将其压入对应字母栈 d[s[u]]"]
    B --> C["递归计算 u 的所有子节点子树大小"]
    C --> D["回溯前查 d[s[u]]：若存在更近同字母祖先 p 则选 p，否则选原父节点"]
    D --> E["将 ans[u] 累加至所选目标父节点的 ans"]
    E --> F["从栈 d[s[u]] 弹出 u 恢复现场"]
    F --> Z(["DFS 结束返回子树大小数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3331 Find Subtree Sizes After Changes.js](./3331%20Find%20Subtree%20Sizes%20After%20Changes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-subtree-sizes-after-changes/description/
 */

/**
 * @param {number[]} parent
 * @param {string} s
 * @return {number[]}
 */
function findSubtreeSizes(parent, s) {
    const n = parent.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    const d = Array.from({
        length: 26
    }, ()=>[]);
    for(let i = 1; i < n; ++i){
        g[parent[i]].push(i);
    }
    const ans = Array(n).fill(1);
    const dfs = (i, fa)=>{
        const idx = s.charCodeAt(i) - 97;
        d[idx].push(i);
        for (const j of g[i]){
            dfs(j, i);
        }
        const k = d[idx].length > 1 ? d[idx].at(-2) : fa;
        if (k >= 0) {
            ans[k] += ans[i];
        }
        d[idx].pop();
    };
    dfs(0, -1);
    return ans;
}
```

### Go

> 源码：[3331 Find Subtree Sizes After Changes.go](./3331%20Find%20Subtree%20Sizes%20After%20Changes.go)

```go
// @desc see:https://leetcode.com/problems/find-subtree-sizes-after-changes/description/

func findSubtreeSizes(parent []int, s string) []int {
	n := len(s)
	g := make([][]int, n)
	for i := 1; i < n; i++ {
		g[parent[i]] = append(g[parent[i]], i)
	}
	d := [26][]int{}
	ans := make([]int, n)
	var dfs func(int, int)
	dfs = func(i, fa int) {
		ans[i] = 1
		idx := int(s[i] - 'a')
		d[idx] = append(d[idx], i)
		for _, j := range g[i] {
			dfs(j, i)
		}
		k := fa
		if len(d[idx]) > 1 {
			k = d[idx][len(d[idx])-2]
		}
		if k != -1 {
			ans[k] += ans[i]
		}
		d[idx] = d[idx][:len(d[idx])-1]
	}
	dfs(0, -1)
	return ans
}
```

### Rust

> 源码：[3331 Find Subtree Sizes After Changes.rs](./3331%20Find%20Subtree%20Sizes%20After%20Changes.rs)

```rust
// @desc see:https://leetcode.com/problems/find-subtree-sizes-after-changes/description/

impl Solution {
    pub fn find_subtree_sizes(parent: Vec<i32>, s: String) -> Vec<i32> {
        let s = s.as_bytes();
        let n = s.len();
        let mut g = vec![Vec::new(); n];
        for i in 1..n {
            g[parent[i] as usize].push(i);
        }

        let mut d: [Vec<usize>; 26] = Default::default();
        let mut ans = vec![0i32; n];
        let mut stack = vec![(0usize, -1isize, false)];

        while let Some((u, fa, visited)) = stack.pop() {
            let idx = (s[u] - b'a') as usize;
            if !visited {
                ans[u] = 1;
                d[idx].push(u);
                stack.push((u, fa, true));
                for &v in g[u].iter().rev() {
                    stack.push((v, u as isize, false));
                }
            } else {
                let k = if d[idx].len() > 1 {
                    d[idx][d[idx].len() - 2] as isize
                } else {
                    fa
                };
                if k != -1 {
                    ans[k as usize] += ans[u];
                }
                d[idx].pop();
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3331](https://leetcode.cn/problems/find-subtree-sizes-after-changes/description/) · [LeetCode #3331](https://leetcode.com/problems/find-subtree-sizes-after-changes/description/)。
