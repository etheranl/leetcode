# [1627. 带阈值的图连通性 (Graph Connectivity With Threshold)](https://leetcode.cn/problems/graph-connectivity-with-threshold/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`并查集`、`数组`、`数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/graph-connectivity-with-threshold/description/) · [LeetCode 英文题面](https://leetcode.com/problems/graph-connectivity-with-threshold/description/) · [源码文件](./1627%20Graph%20Connectivity%20With%20Threshold.js)

## 题目描述

<p>有 <code>n</code> 座城市，编号从 <code>1</code> 到 <code>n</code> 。编号为 <code>x</code> 和 <code>y</code> 的两座城市直接连通的前提是： <code>x</code> 和 <code>y</code> 的公因数中，至少有一个 <strong>严格大于</strong> 某个阈值 <code>threshold</code> 。更正式地说，如果存在整数 <code>z</code> ，且满足以下所有条件，则编号 <code>x</code> 和 <code>y</code> 的城市之间有一条道路：</p>

<ul>
	<li><code>x % z == 0</code></li>
	<li><code>y % z == 0</code></li>
	<li><code>z > threshold</code></li>
</ul>

<p>给你两个整数 <code>n</code> 和 <code>threshold</code> ，以及一个待查询数组，请你判断每个查询<code> queries[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 指向的城市 <code>a<sub>i</sub></code> 和 <code>b<sub>i</sub></code> 是否连通（即，它们之间是否存在一条路径）。</p>

<p>返回数组 <code>answer</code> ，其中<code>answer.length == queries.length</code> 。如果第 <code>i</code> 个查询中指向的城市 <code>a<sub>i</sub></code> 和 <code>b<sub>i</sub></code> 连通，则 <code>answer[i]</code> 为 <code>true</code> ；如果不连通，则 <code>answer[i]</code> 为 <code>false</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1.jpg" style="width: 382px; height: 181px;" /></p>

<p> </p>

<pre>
<strong>输入：</strong>n = 6, threshold = 2, queries = [[1,4],[2,5],[3,6]]
<strong>输出：</strong>[false,false,true]
<strong>解释：</strong>每个数的因数如下：
1:   1
2:   1, 2
3:   1, <strong>3</strong>
4:   1, 2, <strong>4</strong>
5:   1, <strong>5</strong>
6:   1, 2, <strong>3</strong>, <strong>6</strong>
所有大于阈值的的因数已经加粗标识，只有城市 3 和 6 共享公约数 3 ，因此结果是： 
[1,4]   1 与 4 不连通
[2,5]   2 与 5 不连通
[3,6]   3 与 6 连通，存在路径 3--6
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/tmp.jpg" style="width: 532px; height: 302px;" /></p>

<p> </p>

<pre>
<strong>输入：</strong>n = 6, threshold = 0, queries = [[4,5],[3,4],[3,2],[2,6],[1,3]]
<strong>输出：</strong>[true,true,true,true,true]
<strong>解释：</strong>每个数的因数与上一个例子相同。但是，由于阈值为 0 ，所有的因数都大于阈值。因为所有的数字共享公因数 1 ，所以所有的城市都互相连通。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/ex3.jpg" style="width: 282px; height: 282px;" /></p>

<p> </p>

<pre>
<strong>输入：</strong>n = 5, threshold = 1, queries = [[4,5],[4,5],[3,2],[2,3],[3,4]]
<strong>输出：</strong>[false,false,false,false,false]
<strong>解释：</strong>只有城市 2 和 4 共享的公约数 2 严格大于阈值 1 ，所以只有这两座城市是连通的。
注意，同一对节点 [x, y] 可以有多个查询，并且查询 [x，y] 等同于查询 [y，x] 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 <= n <= 10<sup>4</sup></code></li>
	<li><code>0 <= threshold <= n</code></li>
	<li><code>1 <= queries.length <= 10<sup>5</sup></code></li>
	<li><code>queries[i].length == 2</code></li>
	<li><code>1 <= a<sub>i</sub>, b<sub>i</sub> <= cities</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
</ul>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> 两城连通当存在一条公约数大于 $\textit{threshold}$ 的边链。若对每对城市试 $\gcd$，询问与 $n$ 都可达 $10^4$ 量级时过慢。
>
> 大于阈值的每个 $z$ 会把它的倍数全部连在一起，预先按倍数连边即可覆盖全部直接边。
>
> 并查集在 $z \in (\textit{threshold}, n]$ 上把 $z,2z,3z,\ldots$ 合并，每个询问判断两点是否同根。

我们可以枚举 $z$ 以及 $z$ 的倍数，用并查集将它们连通起来。这样，对于每个查询 $[a, b]$，我们只需要判断 $a$ 和 $b$ 是否在同一个连通块中即可。

时间复杂度 $O(n(\alpha(n) + q) \log n)$，空间复杂度 $O(n)$。其中 $n$ 和 $q$ 分别是节点数和查询数，而 $\alpha$ 是阿克曼函数的反函数。

## Solution Explanation (English)

### Solution 1: Union-Find

> **Thinking**
>
> Two cities are connected if a path exists using edges whose $\gcd$ exceeds $\textit{threshold}$. Testing $\gcd$ on every pair is too slow when both $n$ and the number of queries are large.
>
> Each $z$ above the threshold links all of its multiples, so unioning along multiples covers every direct edge.
>
> A disjoint-set unions $z,2z,3z,\ldots$ for $z \in (\textit{threshold}, n]$, and each query tests whether the two cities share a root.

We can enumerate $z$ and its multiples, and use union-find to connect them. In this way, for each query $[a, b]$, we only need to determine whether $a$ and $b$ are in the same connected component.

The time complexity is $O(n(\alpha(n) + q) \log n)$, and the space complexity is $O(n)$, where $n$ and $q$ are the number of nodes and queries, respectively, and $\alpha$ is the inverse function of the Ackermann function.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, threshold 与 queries"]) --> A["初始化 1..n 的并查集"]
    A --> B["从 z = threshold + 1 枚举到 n"]
    B --> C["将 z 与倍数 2z, 3z... 在并查集中合并"]
    C --> D{"所有倍数合并完成?"}
    D -->|"否"| B
    D -->|"是"| E["对每个询问 [a, b] 判 find(a) 是否等于 find(b)"]
    E --> Z(["返回连通性布尔数组"])
```

## 代码实现 / Implementation

> 源码：[1627 Graph Connectivity With Threshold.js](./1627%20Graph%20Connectivity%20With%20Threshold.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/graph-connectivity-with-threshold/description/
 */

class UnionFind {
    p;
    size;
    constructor(n){
        this.p = Array(n).fill(0).map((_, i)=>i);
        this.size = Array(n).fill(1);
    }
    find(x) {
        if (this.p[x] !== x) {
            this.p[x] = this.find(this.p[x]);
        }
        return this.p[x];
    }
    union(a, b) {
        const [pa, pb] = [
            this.find(a),
            this.find(b)
        ];
        if (pa === pb) {
            return false;
        }
        if (this.size[pa] > this.size[pb]) {
            this.p[pb] = pa;
            this.size[pa] += this.size[pb];
        } else {
            this.p[pa] = pb;
            this.size[pb] += this.size[pa];
        }
        return true;
    }
}
/**
 * @param {number} n
 * @param {number} threshold
 * @param {number[][]} queries
 * @return {boolean[]}
 */
function areConnected(n, threshold, queries) {
    const uf = new UnionFind(n + 1);
    for(let a = threshold + 1; a <= n; ++a){
        for(let b = a * 2; b <= n; b += a){
            uf.union(a, b);
        }
    }
    return queries.map(([a, b])=>uf.find(a) === uf.find(b));
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1627](https://leetcode.cn/problems/graph-connectivity-with-threshold/description/) · [LeetCode #1627](https://leetcode.com/problems/graph-connectivity-with-threshold/description/)。
