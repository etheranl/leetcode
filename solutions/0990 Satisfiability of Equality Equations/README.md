# [990. 等式方程的可满足性 (Satisfiability of Equality Equations)](https://leetcode.cn/problems/satisfiability-of-equality-equations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`并查集`、`图`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/satisfiability-of-equality-equations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/satisfiability-of-equality-equations/description/) · [源码文件](./990%20Satisfiability%20of%20Equality%20Equations.js)

## 题目描述

<p>给定一个由表示变量之间关系的字符串方程组成的数组，每个字符串方程 <code>equations[i]</code> 的长度为 <code>4</code>，并采用两种不同的形式之一：<code>&quot;a==b&quot;</code> 或&nbsp;<code>&quot;a!=b&quot;</code>。在这里，a 和 b 是小写字母（不一定不同），表示单字母变量名。</p>

<p>只有当可以将整数分配给变量名，以便满足所有给定的方程时才返回&nbsp;<code>true</code>，否则返回 <code>false</code>。&nbsp;</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>[&quot;a==b&quot;,&quot;b!=a&quot;]
<strong>输出：</strong>false
<strong>解释：</strong>如果我们指定，a = 1 且 b = 1，那么可以满足第一个方程，但无法满足第二个方程。没有办法分配变量同时满足这两个方程。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>[&quot;b==a&quot;,&quot;a==b&quot;]
<strong>输出：</strong>true
<strong>解释：</strong>我们可以指定 a = 1 且 b = 1 以满足满足这两个方程。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>[&quot;a==b&quot;,&quot;b==c&quot;,&quot;a==c&quot;]
<strong>输出：</strong>true
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>[&quot;a==b&quot;,&quot;b!=c&quot;,&quot;c==a&quot;]
<strong>输出：</strong>false
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>[&quot;c==c&quot;,&quot;b==d&quot;,&quot;x!=z&quot;]
<strong>输出：</strong>true
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li><code>1 &lt;= equations.length &lt;= 500</code></li>
	<li><code>equations[i].length == 4</code></li>
	<li><code>equations[i][0]</code> 和&nbsp;<code>equations[i][3]</code>&nbsp;是小写字母</li>
	<li><code>equations[i][1]</code> 要么是&nbsp;<code>&#39;=&#39;</code>，要么是&nbsp;<code>&#39;!&#39;</code></li>
	<li><code>equations[i][2]</code>&nbsp;是&nbsp;<code>&#39;=&#39;</code></li>
</ol>

## 解题思路（中文）

### 方法一

> **思考**
>
> 若干形如 $a = b$ / $a \ne b$ 的方程，判断能否同时成立。相等具有传递性，应先全部合并。并查集处理所有 `==`，再检查每条 `!=` 的两端是否已在同一连通块；若是则矛盾。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A set of $a = b$ / $a \ne b$ equations must be simultaneously possible. Equality is transitive, so those edges should be united first. Union-find merges every `==`, then each `!=` is checked; if both sides share a component, the system is impossible.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入方程数组 equations"]) --> A["初始化 26 个小写字母并查集"]
    A --> B["遍历所有 == 方程并合并两端连通块"]
    B --> C["遍历所有 != 方程"]
    C --> D{"两端 find(a) 等于 find(b)?"}
    D -->|"是"| E(["存在矛盾返回 false"])
    D -->|"否"| C
    C -->|"检查完成"| Z(["返回 true"])
```

## 代码实现 / Implementation

> 源码：[990 Satisfiability of Equality Equations.js](./990%20Satisfiability%20of%20Equality%20Equations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/satisfiability-of-equality-equations/description/
 */

class UnionFind {
    parent;
    constructor(){
        this.parent = Array.from({
            length: 26
        }).map((_, i)=>i);
    }
    find(index) {
        if (this.parent[index] === index) {
            return index;
        }
        this.parent[index] = this.find(this.parent[index]);
        return this.parent[index];
    }
    union(index1, index2) {
        this.parent[this.find(index1)] = this.find(index2);
    }
}
/**
 * @param {string[]} equations
 * @return {boolean}
 */
function equationsPossible(equations) {
    const uf = new UnionFind();
    for (const [a, s, _, b] of equations){
        if (s === '=') {
            const index1 = a.charCodeAt(0) - 'a'.charCodeAt(0);
            const index2 = b.charCodeAt(0) - 'a'.charCodeAt(0);
            uf.union(index1, index2);
        }
    }
    for (const [a, s, _, b] of equations){
        if (s === '!') {
            const index1 = a.charCodeAt(0) - 'a'.charCodeAt(0);
            const index2 = b.charCodeAt(0) - 'a'.charCodeAt(0);
            if (uf.find(index1) === uf.find(index2)) {
                return false;
            }
        }
    }
    return true;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #990](https://leetcode.cn/problems/satisfiability-of-equality-equations/description/) · [LeetCode #990](https://leetcode.com/problems/satisfiability-of-equality-equations/description/)。
