# [3383. 施法所需最低符文数量 (Minimum Runes to Add to Cast Spell) 🔒](https://leetcode.cn/problems/minimum-runes-to-add-to-cast-spell/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`拓扑排序`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-runes-to-add-to-cast-spell/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-runes-to-add-to-cast-spell/description/) · [源码文件](./3383%20Minimum%20Runes%20to%20Add%20to%20Cast%20Spell.js)

## 题目描述

<p>Alice 刚刚从巫师学校毕业，并且希望施展一个魔法咒语来庆祝。魔法咒语包含某些需要集中魔力的焦点，其中一些焦点含有作为咒语能量源的魔法水晶。焦点可以通过 <strong>有向符文</strong>&nbsp;进行连接，这些符文将魔力流从一个焦点传输到另一个焦点。</p>

<p>给定一个整数&nbsp;<code>n</code>&nbsp;表示焦点的数量，以及一个整数数组&nbsp;<code>crystals</code>，其中&nbsp;<code>crystals[i]</code>&nbsp;表示有魔法水晶的焦点。同时给定两个整数数组&nbsp;<code>flowFrom</code> 和&nbsp;<code>flowTo</code>，表示存在的 <strong>有向符文</strong>。第&nbsp;<code>i<sup>th</sup></code>&nbsp;个符文允许魔力流从焦点&nbsp;<code>flowFrom[i]</code>&nbsp;传输到焦点&nbsp;<code>flowTo[i]</code>。</p>

<p>你需要找到 Alice 必须添加到她的咒语中的定向符文数量，使得每个焦点要么：</p>

<ul>
	<li><strong>包含</strong>&nbsp;一个魔法水晶。</li>
	<li>从其它焦点&nbsp;<strong>接收</strong>&nbsp;魔力流。</li>
</ul>

<p>返回她所需要添加的 <strong>最少</strong>&nbsp;有向符文数量。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 6, crystals = [0], flowFrom = [0,1,2,3], flowTo = [1,2,3,0]</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><b>解释：</b></p>

<p><img alt="" src="./images/runesexample0.png" style="width: 250px; height: 252px;" /></p>

<p>添加两个有向符文：</p>

<ul>
	<li>从焦点 0 到焦点 4。</li>
	<li>从焦点 0 到焦点 5。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 7, crystals = [3,5], flowFrom = [0,1,2,3,5], flowTo = [1,2,0,4,6]</span></p>

<p><span class="example-io"><b>输出：</b>1</span></p>

<p><b>解释：</b></p>

<p><img alt="" src="./images/runesexample1.png" style="width: 250px; height: 250px;" /></p>

<p>添加从焦点 4 到焦点 2 的有向符文。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= crystals.length &lt;= n</code></li>
	<li><code>0 &lt;= crystals[i] &lt;= n - 1</code></li>
	<li><code>1 &lt;= flowFrom.length == flowTo.length &lt;= min(2 * 10<sup>5</sup>, (n * (n - 1)) / 2)</code></li>
	<li><code>0 &lt;= flowFrom[i], flowTo[i] &lt;= n - 1</code></li>
	<li><code>flowFrom[i] != flowTo[i]</code></li>
	<li>所有的有向符文 <strong>互不相同</strong>。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 有向图中晶体已点亮其可达点，问最少再加几条从「已亮」出发的边，使全图可达。 $n \le 10^5$，先把已亮闭包 BFS 掉。
>
> 剩余点按 DFS 完成序倒序处理，相当于在缩点后的 DAG 上从汇点往回看源。
>
> 每个尚未被照亮的完成序节点需要一条新符文，再 BFS 扩大闭包。这样每条新边都连接一个尚未覆盖的弱连通源。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Crystals already light their reachable set. We want the fewest extra runes from a lit node that light the whole digraph. With $n \le 10^5$ we first BFS the lit closure.
>
> The remaining nodes are processed in reverse DFS finishing order, i.e. sources of the residual DAG first.
>
> Each still-dark node in that order needs one new rune; a BFS then extends the closure. Every added edge therefore covers a new residual source.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点数 n、晶体 crystals 与有向边"]) --> A["从所有晶体出发 BFS 标记初始可达点"]
    A --> B["对其余未访问点做 DFS 记录逆后续表"]
    B --> C["按完成序逆序枚举每个点 u"]
    C --> D{"u 尚未被标记可达?"}
    D -->|"是"| E["新增 1 枚符文并从 u 启动 BFS 扩展闭包"]
    D -->|"否"| C
    E --> Z(["返回最少新增符文数"])
```

## 代码实现 / Implementation

> 源码：[3383 Minimum Runes to Add to Cast Spell.js](./3383%20Minimum%20Runes%20to%20Add%20to%20Cast%20Spell.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-runes-to-add-to-cast-spell/description/
 */

function minRunesToAdd(n, crystals, flowFrom, flowTo) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for(let i = 0; i < flowFrom.length; i++){
        const a = flowFrom[i], b = flowTo[i];
        g[a].push(b);
    }
    const vis = Array(n).fill(0);
    for (const x of crystals){
        vis[x] = 1;
    }
    const bfs = (q)=>{
        while(q.length > 0){
            const a = q.shift();
            for (const b of g[a]){
                if (vis[b] === 1) continue;
                vis[b] = 1;
                q.push(b);
            }
        }
    };
    const seq = [];
    const dfs = (a)=>{
        vis[a] = 2;
        for (const b of g[a]){
            if (vis[b] > 0) continue;
            dfs(b);
        }
        seq.push(a);
    };
    bfs(crystals);
    for(let i = 0; i < n; i++){
        if (vis[i] === 0) {
            dfs(i);
        }
    }
    seq.reverse();
    let ans = 0;
    for (const i of seq){
        if (vis[i] === 2) {
            bfs([
                i
            ]);
            vis[i] = 1;
            ans++;
        }
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3383](https://leetcode.cn/problems/minimum-runes-to-add-to-cast-spell/description/) · [LeetCode #3383](https://leetcode.com/problems/minimum-runes-to-add-to-cast-spell/description/)。
