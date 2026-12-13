# [3327. 判断 DFS 字符串是否是回文串 (Check if DFS Strings Are Palindromes)](https://leetcode.cn/problems/check-if-dfs-strings-are-palindromes/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`哈希表`、`字符串`、`哈希函数`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-dfs-strings-are-palindromes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-dfs-strings-are-palindromes/description/) · [源码文件](./3327%20Check%20if%20DFS%20Strings%20Are%20Palindromes.js)

## 题目描述

<p>给你一棵 <code>n</code>&nbsp;个节点的树，树的根节点为 0 ，<code>n</code>&nbsp;个节点的编号为 <code>0</code>&nbsp;到 <code>n - 1</code>&nbsp;。这棵树用一个长度为 <code>n</code>&nbsp;的数组 <code>parent</code>&nbsp;表示，其中&nbsp;<code>parent[i]</code>&nbsp;是节点 <code>i</code>&nbsp;的父节点。由于节点 0 是根节点，所以&nbsp;<code>parent[0] == -1</code>&nbsp;。</p>

<p>给你一个长度为 <code>n</code>&nbsp;的字符串 <code>s</code>&nbsp;，其中&nbsp;<code>s[i]</code>&nbsp;是节点 <code>i</code>&nbsp;对应的字符。</p>

<p>一开始你有一个空字符串&nbsp;<code>dfsStr</code>&nbsp;，定义一个递归函数&nbsp;<code>dfs(int x)</code>&nbsp;，它的输入是节点 <code>x</code>&nbsp;，并依次执行以下操作：</p>

<ul>
	<li>按照 <strong>节点编号升序</strong>&nbsp;遍历 <code>x</code>&nbsp;的所有孩子节点 <code>y</code>&nbsp;，并调用&nbsp;<code>dfs(y)</code>&nbsp;。</li>
	<li>将 字符 <code>s[x]</code>&nbsp;添加到字符串&nbsp;<code>dfsStr</code>&nbsp;的末尾。</li>
</ul>

<p><b>注意，</b>所有递归函数 <code>dfs</code>&nbsp;都共享全局变量 <code>dfsStr</code>&nbsp;。</p>

<p>你需要求出一个长度为 <code>n</code>&nbsp;的布尔数组&nbsp;<code>answer</code>&nbsp;，对于&nbsp;<code>0</code>&nbsp;到 <code>n - 1</code>&nbsp;的每一个下标 <code>i</code>&nbsp;，你需要执行以下操作：</p>

<ul>
	<li>清空字符串&nbsp;<code>dfsStr</code>&nbsp;并调用&nbsp;<code>dfs(i)</code>&nbsp;。</li>
	<li>如果结果字符串&nbsp;<code>dfsStr</code>&nbsp;是一个 <span data-keyword="palindrome-string">回文串</span>&nbsp;，<code>answer[i]</code>&nbsp;为&nbsp;<code>true</code>&nbsp;，否则&nbsp;<code>answer[i]</code>&nbsp;为&nbsp;<code>false</code>&nbsp;。</li>
</ul>

<p>请你返回数组&nbsp;<code>answer</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/tree1drawio.png" style="width: 240px; height: 256px;" /></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>parent = [-1,0,0,1,1,2], s = "aababa"</span></p>

<p><span class="example-io"><b>输出：</b>[true,true,false,true,true,true]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>调用&nbsp;<code>dfs(0)</code>&nbsp;，得到字符串&nbsp;<code>dfsStr = "abaaba"</code>&nbsp;，是一个回文串。</li>
	<li>调用&nbsp;<code>dfs(1)</code>&nbsp;，得到字符串<code>dfsStr = "aba"</code>&nbsp;，是一个回文串。</li>
	<li>调用 <code>dfs(2)</code> ，得到字符串<code>dfsStr = "ab"</code>&nbsp;，<strong>不</strong>&nbsp;是回文串。</li>
	<li>调用 <code>dfs(3)</code> ，得到字符串<code>dfsStr = "a"</code>&nbsp;，是一个回文串。</li>
	<li>调用 <code>dfs(4)</code> ，得到字符串&nbsp;<code>dfsStr = "b"</code>&nbsp;，是一个回文串。</li>
	<li>调用 <code>dfs(5)</code> ，得到字符串&nbsp;<code>dfsStr = "a"</code>&nbsp;，是一个回文串。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/tree2drawio-1.png" style="width: 260px; height: 167px;" /></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>parent = [-1,0,0,0,0], s = "aabcb"</span></p>

<p><strong>输出：</strong><span class="example-io">[true,true,true,true,true]</span></p>

<p><strong>解释：</strong></p>

<p>每一次调用&nbsp;<code>dfs(x)</code>&nbsp;都得到一个回文串。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == parent.length == s.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li>对于所有&nbsp;<code>i &gt;= 1</code>&nbsp;，都有&nbsp;<code>0 &lt;= parent[i] &lt;= n - 1</code>&nbsp;。</li>
	<li><code>parent[0] == -1</code></li>
	<li><code>parent</code>&nbsp;表示一棵合法的树。</li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS + 字符串哈希

> **思考**
>
> 每个子树的 $\textit{dfsStr}$ 是一段连续区间，需判断其是否回文。 $n \le 10^5$，不能对每个节点再扫描一遍字符串。
>
> 一次 DFS 按遍历顺序写出整棵树的 $\textit{dfsStr}$，并记下每个节点对应的 $[l, r]$。
>
> 对正串与反串分别建哈希后， $O(1)$ 比较区间前半与反串对应前半是否相等，即可判断回文。

我们可以使用深度优先搜索（DFS）来遍历树，将整棵树的 $\textit{dfsStr}$ 求出来，顺便求出每个节点的区间 $[l, r]$。

然后我们使用字符串哈希的方法，分别求出 $\textit{dfsStr}$ 和 $\textit{dfsStr}$ 的逆序串的哈希值，判断是否是回文串。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: DFS + String Hashing

> **Thinking**
>
> The $\textit{dfsStr}$ of a subtree is a contiguous segment, and we must test whether it is a palindrome. With $n \le 10^5$ we cannot rescan the string at every node.
>
> One DFS writes the whole-tree $\textit{dfsStr}$ and records the interval $[l, r]$ of each node.
>
> Hashes of the string and of its reverse let us compare the first half of $[l, r]$ with the corresponding half of the reverse in $O(1)$, which decides palindromicity.

We can use Depth-First Search (DFS) to traverse the tree and compute the entire $\textit{dfsStr}$, while also determining the interval $[l, r]$ for each node.

Then, we use string hashing to compute the hash values of both $\textit{dfsStr}$ and the reverse of $\textit{dfsStr}$ to check if it is a palindrome.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入父节点数组 parent 与字符串 s"]) --> A["建树并按子节点升序做后序 DFS 生成 dfsStr"]
    A --> B["记录每个子树 u 在 dfsStr 中的区间 [start[u], end[u]]"]
    B --> C["分别为 dfsStr 正串和反转串构造多项式滚动哈希"]
    C --> D["遍历节点 u，计算正串与反串对应区间的哈希值"]
    D --> E{"两区间哈希值相等?"}
    E -->|"是"| F["标记 answer[u] = true"]
    E -->|"否"| G["标记 answer[u] = false"]
    F --> Z(["返回布尔数组 answer"])
    G --> Z
```

## 代码实现 / Implementation

> 源码：[3327 Check if DFS Strings Are Palindromes.js](./3327%20Check%20if%20DFS%20Strings%20Are%20Palindromes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-dfs-strings-are-palindromes/description/
 */

/**
 * @param {number[]} parent
 * @param {string} s
 * @return {boolean[]}
 */
var findAnswer = function(parent, s) {
  const n = s.length;
  const g = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) {
    g[parent[i]].push(i);
  }

  const start = new Int32Array(n);
  const end = new Int32Array(n);
  const dfsChars = new Int32Array(n);
  const stack = new Int32Array(n);
  const childIdx = new Int32Array(n);

  let sp = 1;
  let timer = 0;
  stack[0] = 0;
  start[0] = 0;

  while (sp > 0) {
    const u = stack[sp - 1];
    const ci = childIdx[u];
    const children = g[u];
    if (ci < children.length) {
      childIdx[u] = ci + 1;
      const v = children[ci];
      start[v] = timer;
      stack[sp++] = v;
    } else {
      sp--;
      dfsChars[timer] = s.charCodeAt(u);
      end[u] = timer;
      timer++;
    }
  }

  const m = 2 * n + 3;
  const t = new Int32Array(m);
  t[0] = 1;
  t[m - 1] = 2;
  for (let i = 0; i < n; i++) {
    t[2 * i + 2] = dfsChars[i];
  }

  const rad = new Int32Array(m);
  let center = 0;
  let right = 0;
  for (let i = 1; i < m - 1; i++) {
    if (i < right) {
      const mirror = 2 * center - i;
      rad[i] = Math.min(right - i, rad[mirror]);
    }
    while (t[i + rad[i] + 1] === t[i - rad[i] - 1]) {
      rad[i]++;
    }
    if (i + rad[i] > right) {
      center = i;
      right = i + rad[i];
    }
  }

  const ans = new Array(n);
  for (let i = 0; i < n; i++) {
    const l = start[i];
    const r = end[i];
    ans[i] = rad[l + r + 2] >= r - l + 1;
  }
  return ans;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3327](https://leetcode.cn/problems/check-if-dfs-strings-are-palindromes/description/) · [LeetCode #3327](https://leetcode.com/problems/check-if-dfs-strings-are-palindromes/description/)。
