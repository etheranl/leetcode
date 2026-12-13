# [4077. 前缀树中的最小逆序对数目 (Minimize Inversions in a Prefix Tree)](https://leetcode.cn/problems/minimize-inversions-in-a-prefix-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字典树`、`动态规划`、`位掩码`、`位运算`、`树`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-inversions-in-a-prefix-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-inversions-in-a-prefix-tree/description/) | 源码：[JavaScript](./4077%20Minimize%20Inversions%20in%20a%20Prefix%20Tree.js) · [Go](./4077%20Minimize%20Inversions%20in%20a%20Prefix%20Tree.go) · [Rust](./4077%20Minimize%20Inversions%20in%20a%20Prefix%20Tree.rs)

## 题目描述

<p>给你一个包含 <code>n</code> 个&nbsp;<strong>互不相同&nbsp;</strong>字符串的数组 <code>words</code>，这些字符串仅由从 <code>'a'</code> 到 <code>'j'</code> 的小写英文字母组成。另给你一个整数数组 <code>target</code>，其中每个从 0 到 <code>n - 1</code> 的下标都恰好出现一次。</p>

<p>利用 <code>words</code> 构建一棵&nbsp;<strong>前缀树&nbsp;</strong>：</p>

<ul>
	<li>根节点表示空字符串 <code>""</code>。</li>
	<li>每个其他节点表示单词中一个不同的非空前缀。一个节点的父节点是通过移除其最后一个字符后得到的前缀。</li>
	<li>表示完整单词 <code>words[i]</code> 的节点被标记为下标 <code>i</code>。被标记的节点也可以拥有子节点。</li>
</ul>

<p>你可以&nbsp;<strong>独立地&nbsp;</strong>选择&nbsp;<strong>每个节点</strong>&nbsp;内子节点的访问顺序。但不能改变哪个节点是子节点的父节点。</p>

<p>从根节点开始遍历前缀树。在访问一个节点时，若该节点被标记，则先记录它的下标。然后按照选定的顺序访问它的子节点，在移动到下一个子节点之前，先完成对当前子节点树的遍历。这是一种&nbsp;<strong>先序遍历&nbsp;</strong>。</p>

<p>记录标记的下标构成一个长度为 <code>n</code> 的数组 <code>traversal</code>。设 <code>pos[i]</code> 为下标 <code>i</code> 在 <code>target</code> 中的位置。</p>

<p>一个&nbsp;<strong>逆序对&nbsp;</strong>是一对位置 <code>(a, b)</code>，满足 <code>0 &lt;= a &lt; b &lt; n</code> 且 <code>pos[traversal[a]] &gt; pos[traversal[b]]</code>。</p>

<p>返回在所有子节点顺序的选择下，<strong>可能达到的最小逆序对数量</strong>。</p>

<p>字符串的&nbsp;<strong>前缀&nbsp;</strong>是指通过从该字符串的末尾移除零个或多个字符而获得的字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><img src="./images/screenshot-2026-03-04-at-55332pm.png" style="width: 264px; height: 250px;" /></p>

<p><strong>输入：</strong> <span class="example-io">words = ["bad","bag","fig","fed"], target = [3,1,0,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>先访问根节点的 <code>"f"</code> 子节点，然后再访问 <code>"b"</code> 子节点。在 <code>"f"</code> 分支内部，先访问 <code>"fed"</code> 再访问 <code>"fig"</code>。在 <code>"b"</code> 分支内部，先访问 <code>"bag"</code> 再访问 <code>"bad"</code>。</p>

<p>这将产生 <code>traversal = [3,2,1,0]</code>：</p>

<table>
	<thead>
		<tr>
			<th>遍历位置</th>
			<th>单词下标</th>
			<th>单词</th>
			<th>在 target 中的位置</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>0</td>
			<td>3</td>
			<td><code>"fed"</code></td>
			<td>0</td>
		</tr>
		<tr>
			<td>1</td>
			<td>2</td>
			<td><code>"fig"</code></td>
			<td>3</td>
		</tr>
		<tr>
			<td>2</td>
			<td>1</td>
			<td><code>"bag"</code></td>
			<td>1</td>
		</tr>
		<tr>
			<td>3</td>
			<td>0</td>
			<td><code>"bad"</code></td>
			<td>2</td>
		</tr>
	</tbody>
</table>

<p>在 <code>target</code> 中的位置分别为 <code>[0,3,1,2]</code>。逆序对是&nbsp;<strong>遍历位置&nbsp;</strong>的对 <code>(1,2)</code> 和 <code>(1,3)</code>，因为 <code>3 &gt; 1</code> 且 <code>3 &gt; 2</code>。</p>

<p>没有任何子节点排序可以产生少于 2 个的逆序对。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">words = ["ab","ac","ba","bc"], target = [0,3,1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p>先访问根节点的 <code>"a"</code> 子节点，然后再访问 <code>"b"</code> 子节点。在这些分支内部，先访问 <code>"ab"</code> 再访问 <code>"ac"</code>，以及先访问 <code>"bc"</code> 再访问 <code>"ba"</code>。</p>

<p>这将产生 <code>traversal = [0,1,3,2]</code>：</p>

<table>
	<thead>
		<tr>
			<th>遍历位置</th>
			<th>单词下标</th>
			<th>单词</th>
			<th>在 target 中的位置</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>0</td>
			<td>0</td>
			<td><code>"ab"</code></td>
			<td>0</td>
		</tr>
		<tr>
			<td>1</td>
			<td>1</td>
			<td><code>"ac"</code></td>
			<td>2</td>
		</tr>
		<tr>
			<td>2</td>
			<td>3</td>
			<td><code>"bc"</code></td>
			<td>1</td>
		</tr>
		<tr>
			<td>3</td>
			<td>2</td>
			<td><code>"ba"</code></td>
			<td>3</td>
		</tr>
	</tbody>
</table>

<p>在 <code>target</code> 中的位置分别为 <code>[0,2,1,3]</code>。唯一的逆序对是&nbsp;<strong>遍历位置&nbsp;</strong>的对 <code>(1,2)</code>，因为 <code>2 &gt; 1</code>。</p>

<p>没有任何子节点排序可以产生 0 个逆序对。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == words.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= words[i].length &lt;= 20</code></li>
	<li><code>words[i]</code> 仅包含从 <code>'a'</code> 到 <code>'j'</code> 的小写英文字母</li>
	<li>所有 <code>words[i]</code> 都是&nbsp;<strong>唯一&nbsp;</strong>的</li>
	<li><code>0 &lt;= target[i] &lt;= n - 1</code></li>
	<li><code>target</code> 是 0 到 <code>n - 1</code> 整数的一个排列</li>
</ul>

## 解题思路（中文）

### 方法一：字典树 + 状压动态规划 + 归并

> **思考**
>
> 先把每个单词下标 $i$ 映射为它在 $\textit{target}$ 中的位置 $\textit{pos}[i]$。任意两个单词在先序遍历中的相对顺序，完全由它们在前缀树上的最近公共祖先 $u$ 决定：
>
> - 若其中一个单词就在节点 $u$ 自身，先序遍历必然先访问 $u$ 再访问其所有子树，这部分逆序对数目是固定的，与子节点排序无关；
> - 若两个单词分别位于 $u$ 的不同子树 $v_a$ 和 $v_b$ 中，它们的相对顺序仅取决于在节点 $u$ 处是先访问 $v_a$ 还是先访问 $v_b$，与其他节点处的排序完全独立！
>
> 因此可以对每个前缀树节点独立求解最优子节点排列。字符集仅有 `'a'` 到 `'j'` 共 $K = 10$ 个字母，每个节点至多 $10$ 个子节点，正好用状压 DP 求最小跨子树逆序对，同时自底向上归并维护每个子树有序的 $\textit{pos}$ 列表。

具体实现步骤如下：

1. **映射与建树**：构造数组 $\textit{pos}$，满足 $\textit{pos}[\textit{target}[i]] = i$。使用一维定长数组 $\textit{trie}$（步长 $\textit{STRIDE} = 11$，前 $10$ 位存 `'a'..'j'` 子节点编号，第 $10$ 位存完整单词下标）插入所有单词。由于新分配的子节点编号严格大于父节点编号，倒序枚举 $u$ 从 $\textit{nodeCount} - 1$ 到 $0$ 即可无递归完成自底向上的后序遍历。
2. **计算跨子树逆序对与状压 DP**：收集节点 $u$ 所有非空子节点对应的有序列表 $\textit{lists}$（同时清空 $\textit{merged}[v]$ 释放内存）。若子节点数 $m \ge 2$：
   - 对每对子节点 $(a, b)$（$a < b$），利用两个有序数组做双指针扫描，算出 $a$ 排在 $b$ 前面时的逆序对数 $\textit{cost}[a][b]$，由于所有 $\textit{pos}$ 值互异，反方向即为 $\textit{cost}[b][a] = |L_a| \cdot |L_b| - \textit{cost}[a][b]$。
   - 令 $\textit{dp}[\textit{mask}]$ 表示已安排子集 $\textit{mask}$ 对应子节点的最小跨子树逆序对数，$\textit{costTotal}[\textit{mask}][c] = \sum_{a \in \textit{mask}} \textit{cost}[a][c]$ 表示将子节点 $c$ 接在集合 $\textit{mask}$ 之后新增的逆序对数。利用 `low = mask & -mask` 在 $O(m)$ 内递推出 $\textit{costTotal}[\textit{mask}]$，再枚举最后一个访问的子节点 $c \in \textit{mask}$：
     $$\textit{dp}[\textit{mask}] = \min_{c \in \textit{mask}} \big(\textit{dp}[\textit{mask} \setminus \{c\}] + \textit{costTotal}[\textit{mask} \setminus \{c\}][c]\big)$$
   - 将 $\textit{dp}[2^m - 1]$ 累加到 $\textit{result}$。
3. **归并与祖先固定贡献**：若当前节点 $u$ 标记了单词 $\textit{idx}$，将单元素数组 $[\textit{pos}[\textit{idx}]]$ 也加入 $\textit{lists}$。通过两两归并 $\textit{mergeLists}$ 得到 $u$ 子树的整体有序列表 $\textit{merged}[u]$。若 $u$ 有标记单词，用二分查找 $\textit{lowerBound}(\textit{merged}[u], \textit{pos}[\textit{idx}])$ 统计子树中严格小于 $\textit{pos}[\textit{idx}]$ 的元素个数，即 $u$ 作为祖先产生的固定逆序对数，累加至 $\textit{result}$。

时间复杂度 $O(S \cdot K + n \cdot 2^K + n \log n)$，空间复杂度 $O(S \cdot K + K \cdot 2^K)$。其中 $n$ 是单词数量，$S = \sum |\textit{words}[i]|$ 是所有单词的总长度，$K = 10$ 是字符集大小（前缀树中分支节点满足 $\sum (m_u - 1) \le n - 1$，故所有节点状压 DP 的总耗时为 $O(n \cdot 2^K)$）。

## Solution Explanation (English)

### Solution 1: Trie + Bitmask DP + Merging

> **Thinking**
>
> First map each word index $i$ to its position $\textit{pos}[i]$ in $\textit{target}$. The relative order of any two words in a preorder traversal is completely determined by their lowest common ancestor $u$ in the trie:
>
> - If one of the words is located at node $u$ itself, preorder traversal necessarily visits $u$ before all of its subtrees, so the number of inversions from such pairs is fixed and independent of child ordering;
> - If the two words reside in different subtrees $v_a$ and $v_b$ of $u$, their relative order depends solely on whether $v_a$ or $v_b$ is visited first at node $u$, completely independent of the ordering choices at any other node!
>
> Therefore, we can solve for the optimal child ordering independently at each trie node. The alphabet consists only of the $K = 10$ letters `'a'` through `'j'`, so each node has at most $10$ children—ideal for bitmask DP to find the minimum cross-subtree inversions, while merging sorted $\textit{pos}$ lists bottom-up for each subtree.

The implementation proceeds in three steps:

1. **Mapping and Trie Construction**: Build the array $\textit{pos}$ satisfying $\textit{pos}[\textit{target}[i]] = i$. Insert all words into a flat fixed-stride array $\textit{trie}$ (with $\textit{STRIDE} = 11$, where the first $10$ slots store child node IDs for `'a'..'j'` and slot $10$ stores the complete word index). Because newly allocated child IDs are strictly greater than their parent IDs, iterating $u$ in reverse from $\textit{nodeCount} - 1$ down to $0$ performs a bottom-up postorder traversal without recursion.
2. **Cross-Subtree Inversions and Bitmask DP**: Collect the sorted lists $\textit{lists}$ for all non-empty children of node $u$ (and clear $\textit{merged}[v]$ to free memory). If the number of children $m \ge 2$:
   - For each pair of children $(a, b)$ ($a < b$), use a two-pointer scan over their two sorted arrays to compute the inversion count $\textit{cost}[a][b]$ when $a$ precedes $b$. Since all $\textit{pos}$ values are distinct, the reverse direction is $\textit{cost}[b][a] = |L_a| \cdot |L_b| - \textit{cost}[a][b]$.
   - Let $\textit{dp}[\textit{mask}]$ denote the minimum cross-subtree inversions after arranging the subset $\textit{mask}$ of children, and let $\textit{costTotal}[\textit{mask}][c] = \sum_{a \in \textit{mask}} \textit{cost}[a][c]$ be the additional inversions when placing child $c$ after the set $\textit{mask}$. Compute $\textit{costTotal}[\textit{mask}]$ in $O(m)$ via `low = mask & -mask`, then iterate over the last child $c \in \textit{mask}$:
     $$\textit{dp}[\textit{mask}] = \min_{c \in \textit{mask}} \big(\textit{dp}[\textit{mask} \setminus \{c\}] + \textit{costTotal}[\textit{mask} \setminus \{c\}][c]\big)$$
   - Add $\textit{dp}[2^m - 1]$ to $\textit{result}$.
3. **Merging and Fixed Ancestor Contribution**: If node $u$ marks a word $\textit{idx}$, also append the single-element array $[\textit{pos}[\textit{idx}]]$ to $\textit{lists}$. Pairwise merge $\textit{lists}$ via $\textit{mergeLists}$ to obtain the overall sorted list $\textit{merged}[u]$ for $u$'s subtree. If $u$ has a marked word, use binary search $\textit{lowerBound}(\textit{merged}[u], \textit{pos}[\textit{idx}])$ to count elements in the subtree strictly smaller than $\textit{pos}[\textit{idx}]$—the fixed inversions contributed by $u$ as an ancestor—and add this count to $\textit{result}$.

The time complexity is $O(S \cdot K + n \cdot 2^K + n \log n)$, and the space complexity is $O(S \cdot K + K \cdot 2^K)$, where $n$ is the number of words, $S = \sum |\textit{words}[i]|$ is the total length of all words, and $K = 10$ is the alphabet size (branching nodes in the trie satisfy $\sum (m_u - 1) \le n - 1$, so the total bitmask DP time across all nodes is $O(n \cdot 2^K)$).

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 words 与 target"]) --> A["建立单词下标到 target 位置 pos[i] 映射"]
    A --> B["将全部单词插入前缀树 Trie"]
    B --> C["后序遍历节点 u 收集自身及子树词位列表"]
    C --> D["预处理任意两子树的交叉逆序对矩阵 inv[a][b]"]
    D --> E["状压 DP 枚举子节点排列求最小逆序代价"]
    E --> F["合并已排序词位列表并返回子树总最小逆序数"]
    F --> Z(["返回根节点最小逆序对数目"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4077 Minimize Inversions in a Prefix Tree.js](./4077%20Minimize%20Inversions%20in%20a%20Prefix%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-inversions-in-a-prefix-tree/description/
 */

/**
 * @param {string[]} words
 * @param {number[]} target
 * @return {number}
 */
var minInversions = function(words, target) {
  const K = 10;
  const STRIDE = 11;
  const n = words.length;
  const pos = new Int32Array(n);
  for (let i = 0; i < n; i++) pos[target[i]] = i;

  let maxNodes = 1;
  for (let i = 0; i < n; i++) maxNodes += words[i].length;
  const trie = new Int32Array(maxNodes * STRIDE).fill(-1);
  let nodeCount = 1;

  for (let i = 0; i < n; i++) {
    const w = words[i];
    let curr = 0;
    for (let j = 0; j < w.length; j++) {
      const c = w.charCodeAt(j) - 97;
      let next = trie[curr * STRIDE + c];
      if (next === -1) {
        next = nodeCount++;
        trie[curr * STRIDE + c] = next;
      }
      curr = next;
    }
    trie[curr * STRIDE + K] = i;
  }

  function mergeTwo(a, b) {
    const res = new Int32Array(a.length + b.length);
    let i = 0, j = 0, k = 0;
    while (i < a.length && j < b.length) {
      res[k++] = a[i] < b[j] ? a[i++] : b[j++];
    }
    while (i < a.length) res[k++] = a[i++];
    while (j < b.length) res[k++] = b[j++];
    return res;
  }

  function mergeLists(lists) {
    if (lists.length === 0) return new Int32Array(0);
    let cur = lists;
    while (cur.length > 1) {
      const next = [];
      for (let i = 0; i < cur.length; i += 2) {
        next.push(i + 1 < cur.length ? mergeTwo(cur[i], cur[i + 1]) : cur[i]);
      }
      cur = next;
    }
    return cur[0];
  }

  function lowerBound(arr, x) {
    let lo = 0, hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (arr[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }

  const cost = new Int32Array(K * K);
  const dp = new Int32Array(1 << K);
  const costTotal = new Int32Array((1 << K) * K);
  const merged = new Array(nodeCount);
  let result = 0;

  for (let u = nodeCount - 1; u >= 0; u--) {
    const base = u * STRIDE;
    const lists = [];
    for (let c = 0; c < K; c++) {
      const v = trie[base + c];
      if (v !== -1) {
        lists.push(merged[v]);
        merged[v] = null;
      }
    }
    const m = lists.length;
    if (m >= 2) {
      for (let a = 0; a < m; a++) {
        const la = lists[a];
        for (let b = a + 1; b < m; b++) {
          const lb = lists[b];
          let cnt = 0, j = 0;
          for (let i = 0; i < la.length; i++) {
            const x = la[i];
            while (j < lb.length && lb[j] < x) j++;
            cnt += j;
          }
          cost[a * m + b] = cnt;
          cost[b * m + a] = la.length * lb.length - cnt;
        }
      }
      const total = 1 << m;
      dp[0] = 0;
      for (let c = 0; c < m; c++) costTotal[c] = 0;
      for (let mask = 1; mask < total; mask++) {
        const low = mask & -mask;
        const a = 31 - Math.clz32(low);
        const prev = mask ^ low;
        const maskOff = mask * m;
        const prevOff = prev * m;
        const aOff = a * m;
        for (let c = 0; c < m; c++) {
          costTotal[maskOff + c] = costTotal[prevOff + c] + cost[aOff + c];
        }
        let mn = 2147483647;
        for (let c = 0; c < m; c++) {
          if (mask & (1 << c)) {
            const p = mask ^ (1 << c);
            const val = dp[p] + costTotal[p * m + c];
            if (val < mn) mn = val;
          }
        }
        dp[mask] = mn;
      }
      result += dp[total - 1];
    }
    const idx = trie[base + K];
    if (idx !== -1) {
      lists.push(Int32Array.of(pos[idx]));
    }
    merged[u] = mergeLists(lists);
    if (idx !== -1) {
      result += lowerBound(merged[u], pos[idx]);
    }
  }
  return result;
};
```

### Go

> 源码：[4077 Minimize Inversions in a Prefix Tree.go](./4077%20Minimize%20Inversions%20in%20a%20Prefix%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/minimize-inversions-in-a-prefix-tree/description/

import (
	"math"
	"slices"
	"sort"
)
// 计算 a 在 b 左侧时，a 和 b 之间的逆序对个数
// a 和 b 已经升序排序
func calcInversions(a, b []int) (inv int) {
	n, m := len(a), len(b)
	i, j := 0, 0
	for i < n && j < m {
		if a[i] > b[j] {
			// a 的子数组 [i, n-1] 中的数都大于 b[j] 
			inv += n - i
			j++
		} else {
			i++
		}
	}
	return
}

func minInversions(words []string, target []int) (ans int) {
	n := len(target)
	pos := make([]int, n)
	for i, x := range target {
		pos[x] = i
	}

	// 创建前缀树（字典树）
	type node struct {
		son [10]*node
		pos int
	}
	root := &node{}
	for i, word := range words {
		cur := root
		for _, ch := range word {
			ch -= 'a'
			if cur.son[ch] == nil {
				cur.son[ch] = &node{}
			}
			cur = cur.son[ch]
		}
		// 对于不是 word 的节点，pos 是 0
		cur.pos = pos[i] + 1 // +1，与 pos = 0 的节点区分开
	}

	// 返回 node 子树的 pos 列表（已从小到大排序）
	var dfs func(*node) []int
	dfs = func(node *node) []int {
		a := [][]int{}
		for _, son := range node.son {
			if son != nil {
				a = append(a, dfs(son))
			}
		}

		// 预处理逆序对个数
		m := len(a)
		inv := make([][]int, m)
		for i, p := range a {
			inv[i] = make([]int, m)
			for j, q := range a {
				if j != i {
					inv[i][j] = calcInversions(p, q)
				}
			}
		}

		u := 1 << m
		sumInv := make([][]int, m)
		for j := range sumInv {
			sum := make([]int, u)
			for i := range m {
				highBit := 1 << i
				for mask, s := range sum[:highBit] {
					sum[highBit|mask] = s + inv[i][j]
				}
			}
			sumInv[j] = sum
		}

		f := make([]int, u)
		for i := 1; i < u; i++ {
			f[i] = math.MaxInt
		}
		for s, fs := range f { // 之前选的下标集合是 s
			// 在 s 的右边添加 j
			for j := range m {
				if s>>j&1 == 0 {
					f[s|1<<j] = min(f[s|1<<j], fs+sumInv[j][s])
				}
			}
		}
		ans += f[u-1]

		res := []int{}
		curPos := node.pos
		if curPos > 0 {
			res = append(res, curPos)
		}
		for _, sub := range a {
			if curPos > 0 {
				// curPos 与子树之间的逆序对个数
				ans += sort.SearchInts(sub, curPos)
			}
			res = append(res, sub...)
		}

		slices.Sort(res)
		return res
	}
	dfs(root)

	return
}
```

### Rust

> 源码：[4077 Minimize Inversions in a Prefix Tree.rs](./4077%20Minimize%20Inversions%20in%20a%20Prefix%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-inversions-in-a-prefix-tree/description/

impl Solution {
    pub fn min_inversions(words: Vec<String>, target: Vec<i32>) -> i32 {
        struct Node {
            son: [Option<usize>; 10],
            pos: i32,
        }

        fn calc_inversions(a: &[i32], b: &[i32]) -> i32 {
            let (n, m) = (a.len(), b.len());
            let (mut i, mut j, mut inv) = (0usize, 0usize, 0i32);
            while i < n && j < m {
                if a[i] > b[j] {
                    inv += (n - i) as i32;
                    j += 1;
                } else {
                    i += 1;
                }
            }
            inv
        }

        fn dfs(u_idx: usize, nodes: &[Node], ans: &mut i32) -> Vec<i32> {
            let mut a: Vec<Vec<i32>> = Vec::new();
            for son in nodes[u_idx].son {
                if let Some(child_idx) = son {
                    a.push(dfs(child_idx, nodes, ans));
                }
            }

            let m = a.len();
            let mut inv = vec![vec![0i32; m]; m];
            for i in 0..m {
                for j in 0..m {
                    if j != i {
                        inv[i][j] = calc_inversions(&a[i], &a[j]);
                    }
                }
            }

            let u = 1usize << m;
            let mut sum_inv = vec![vec![0i32; u]; m];
            for j in 0..m {
                for i in 0..m {
                    let high_bit = 1usize << i;
                    for mask in 0..high_bit {
                        sum_inv[j][high_bit | mask] = sum_inv[j][mask] + inv[i][j];
                    }
                }
            }

            let mut f = vec![i32::MAX / 4; u];
            f[0] = 0;
            for s in 0..u {
                let fs = f[s];
                for j in 0..m {
                    if ((s >> j) & 1) == 0 {
                        let ns = s | (1usize << j);
                        f[ns] = f[ns].min(fs + sum_inv[j][s]);
                    }
                }
            }
            *ans += f[u - 1];

            let mut res = Vec::new();
            let cur_pos = nodes[u_idx].pos;
            if cur_pos > 0 {
                res.push(cur_pos);
            }
            for sub in a {
                if cur_pos > 0 {
                    *ans += sub.partition_point(|&x| x < cur_pos) as i32;
                }
                res.extend_from_slice(&sub);
            }

            res.sort_unstable();
            res
        }

        let n = target.len();
        let mut pos = vec![0i32; n];
        for (i, &x) in target.iter().enumerate() {
            pos[x as usize] = i as i32;
        }

        let mut nodes = vec![Node { son: [None; 10], pos: 0 }];
        for (i, word) in words.iter().enumerate() {
            let mut cur = 0usize;
            for &b in word.as_bytes() {
                let ch = (b - b'a') as usize;
                let nxt = if let Some(idx) = nodes[cur].son[ch] {
                    idx
                } else {
                    let idx = nodes.len();
                    nodes.push(Node { son: [None; 10], pos: 0 });
                    nodes[cur].son[ch] = Some(idx);
                    idx
                };
                cur = nxt;
            }
            nodes[cur].pos = pos[i] + 1;
        }

        let mut ans = 0i32;
        dfs(0, &nodes, &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Go 题解实现参考自 [EndlessCheng/codeforces-go](https://github.com/EndlessCheng/codeforces-go)。
- 题目来源：[力扣中文 #4077](https://leetcode.cn/problems/minimize-inversions-in-a-prefix-tree/description/) · [LeetCode #4077](https://leetcode.com/problems/minimize-inversions-in-a-prefix-tree/description/)。
