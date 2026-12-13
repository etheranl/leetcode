# [1625. 执行操作后字典序最小的字符串 (Lexicographically Smallest String After Applying Operations)](https://leetcode.cn/problems/lexicographically-smallest-string-after-applying-operations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/lexicographically-smallest-string-after-applying-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lexicographically-smallest-string-after-applying-operations/description/) · [源码文件](./1625%20Lexicographically%20Smallest%20String%20After%20Applying%20Operations.js)

## 题目描述

<p>给你一个字符串 <code>s</code> 以及两个整数 <code>a</code> 和 <code>b</code> 。其中，字符串 <code>s</code> 的长度为偶数，且仅由数字 <code>0</code> 到 <code>9</code> 组成。</p>

<p>你可以在 <code>s</code> 上按任意顺序多次执行下面两个操作之一：</p>

<ul>
	<li>累加：将&nbsp; <code>a</code> 加到 <code>s</code> 中所有下标为奇数的元素上（<strong>下标从 0 开始</strong>）。当数字超过 <code>9</code> 时，从 <code>0</code> 重新循环计算。例如，<code>s = "3456"</code> 且 <code>a = 5</code>，则执行此操作后 <code>s</code> 变成 <code>"3951"</code>。</li>
	<li>轮转：将 <code>s</code> 向右轮转 <code>b</code> 位。例如，<code>s = "3456"</code> 且 <code>b = 1</code>，则执行此操作后 <code>s</code> 变成 <code>"6345"</code>。</li>
</ul>

<p>请你返回在 <code>s</code> 上执行上述操作任意次后可以得到的 <strong>字典序最小</strong> 的字符串。</p>

<p>如果两个字符串长度相同，那么字符串 <code>a</code> 字典序比字符串 <code>b</code> 小可以这样定义：在 <code>a</code> 和 <code>b</code> 出现不同的第一个位置上，字符串 <code>a</code> 中的字符出现在字母表中的时间早于 <code>b</code> 中的对应字符。例如，<code>"0158”</code> 字典序比 <code>"0190"</code> 小，因为不同的第一个位置是在第三个字符，显然 <code>'5'</code> 出现在 <code>'9'</code> 之前。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "5525", a = 9, b = 2
<strong>输出：</strong>"2050"
<strong>解释：</strong>执行操作如下：
初态："5525"
轮转："2555"
累加："2454"
累加："2353"
轮转："5323"
累加："5222"
累加："5121"
轮转："2151"
累加："2050"​​​​​
无法获得字典序小于 "2050" 的字符串。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "74", a = 5, b = 1
<strong>输出：</strong>"24"
<strong>解释：</strong>执行操作如下：
初态："74"
轮转："47"
累加："42"
轮转："24"​​​​​
无法获得字典序小于 "24" 的字符串。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "0011", a = 4, b = 2
<strong>输出：</strong>"0011"
<strong>解释：</strong>无法获得字典序小于 "0011" 的字符串。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 100</code></li>
	<li><code>s.length</code> 是偶数</li>
	<li><code>s</code> 仅由数字 <code>0</code> 到 <code>9</code> 组成</li>
	<li><code>1 &lt;= a &lt;= 9</code></li>
	<li><code>1 &lt;= b &lt;= s.length - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 累加与轮转可反复施加，状态图的每个结点至多两条出边。字符串长度不超过 $100$ 且仅含数字，可达状态远小于 $10^{100}$，可用 BFS 穷尽。
>
> 从 $s$ 出发，对奇数位统一加 $a$（模 $10$）以及右旋 $b$ 位，用集合去重，遍历中维护字典序最小串。

本题数据规模较小，我们可以使用 BFS 暴力搜索所有可能的状态，然后取字典序最小的状态即可。

## Solution Explanation (English)

### Solution 1: BFS

> **Thinking**
>
> Add and rotate generate a graph with out-degree two. Length is at most $100$ and the alphabet is digits, so the reachable set is small enough for BFS.
>
> From $s$, add $a$ (mod $10$) on odd indices and rotate right by $b$, deduplicate with a set, and keep the lexicographically smallest string seen.

Since the data scale of this problem is relatively small, we can use BFS to brute-force search all possible states and then take the lexicographically smallest state.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 s, 加数 a, 轮转 b"]) --> A["队列 q 与去重集合 vis 初始放入 s, ans = s"]
    A --> B{"队列 q 非空?"}
    B -->|"是"| C["出队串 cur 并尝试更新最小字典序 ans"]
    C --> D["生成操作1串 t1: 奇数位加 a 模 10"]
    D --> E["生成操作2串 t2: 整体右旋 b 位"]
    E --> F["将未在 vis 中出现的新串入队并记入 vis"]
    F --> B
    B -->|"否"| Z(["返回最小字符串 ans"])
```

## 代码实现 / Implementation

> 源码：[1625 Lexicographically Smallest String After Applying Operations.js](./1625%20Lexicographically%20Smallest%20String%20After%20Applying%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-applying-operations/description/
 */

/**
 * @param {string} s
 * @param {number} a
 * @param {number} b
 * @return {string}
 */
function findLexSmallestString(s, a, b) {
    const q = [
        s
    ];
    const vis = new Set([
        s
    ]);
    let ans = s;
    let i = 0;
    while(i < q.length){
        s = q[i++];
        if (ans > s) {
            ans = s;
        }
        const t1 = s.split('').map((c, j)=>j & 1 ? String((Number(c) + a) % 10) : c).join('');
        const t2 = s.slice(-b) + s.slice(0, -b);
        for (const t of [
            t1,
            t2
        ]){
            if (!vis.has(t)) {
                vis.add(t);
                q.push(t);
            }
        }
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1625](https://leetcode.cn/problems/lexicographically-smallest-string-after-applying-operations/description/) · [LeetCode #1625](https://leetcode.com/problems/lexicographically-smallest-string-after-applying-operations/description/)。
