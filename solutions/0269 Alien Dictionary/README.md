# [269. 火星词典 (Alien Dictionary) 🔒](https://leetcode.cn/problems/alien-dictionary/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`拓扑排序`、`数组`、`字符串`、`有向无环图`
>
> [力扣中文题面](https://leetcode.cn/problems/alien-dictionary/description/) · [LeetCode 英文题面](https://leetcode.com/problems/alien-dictionary/description/) · [源码文件](./269%20Alien%20Dictionary.js)

## 题目描述

<p>现有一种使用英语字母的火星语言，这门语言的字母顺序对你来说是未知的。</p>

<p>给你一个来自这种外星语言字典的字符串列表 <code>words</code> ，<code>words</code> 中的字符串已经 <strong>按这门新语言的<span data-keyword="lexicographically-smaller-string-alien">字典序</span>进行了排序</strong> 。</p>

<p>如果这种说法是错误的，并且给出的 <code>words</code> 不能对应任何字母的顺序，则返回 <code>""</code> 。</p>

<p>否则，返回一个按新语言规则的&nbsp;<strong>字典递增顺序 </strong>排序的独特字符串。如果有多个解决方案，则返回其中 <strong>任意一个</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["wrt","wrf","er","ett","rftt"]
<strong>输出：</strong>"wertf"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["z","x"]
<strong>输出：</strong>"zx"
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>words = ["z","x","z"]
<strong>输出：</strong>""
<strong>解释：</strong>不存在合法字母顺序，因此返回 <code>"" 。</code>
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 100</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 100</code></li>
	<li><code>words[i]</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：拓扑排序 + BFS

> **思考**
>
> 字典序由相邻单词的第一处不同字母给出有向边。后一词是前一词前缀、或出现反向边，则无合法序。
>
> 对出现过的字母做拓扑排序：入度为 $0$ 的入队，排出顺序即为字母序；排出个数不足则有环。

用数组 $g$ 记录在火星字典中的字母先后关系， $g[i][j] = \textit{true}$ 表示字母 $i + 'a'$ 在字母 $j + 'a'$ 的前面；用数组 $s$ 记录当前字典出现过的字母， $\textit{cnt}$ 表示出现过的字母数。

一个很简单的想法是遍历每一个单词，比较该单词和其后的所有单词，把所有的先后关系更新进数组 $g$，这样遍历时间复杂度为 $O(n^3)$；但是我们发现其实比较相邻的两个单词就可以了，比如 $a < b < c$ 则比较 $a < b$ 和 $b < c$， $a$ 和 $c$ 的关系便确定了。因此算法可以优化成比较相邻两个单词，时间复杂度为 $O(n^2)$。

出现矛盾的情况：

- $g[i][j]$ = $g[j][i]$ = $\textit{true}$；
- 后一个单词是前一个单词的前缀；
- 在拓扑排序后 $\textit{ans}$ 的长度小于统计到的字母个数。

拓扑排序：

- 统计所有出现的字母入度；
- 将所有入度为 $0$ 的字母加入队列；
- 当队列不空，出队并更新其他字母的入度，入度为 $0$ 则入队，同时出队时将当前字母加入 $\textit{ans}$ 的结尾；
- 得到的便是字母的拓扑序，也就是火星字典的字母顺序。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The alien order is a DAG whose edges come from the first differing letters of adjacent words. A later word that is a prefix of an earlier one, or a reverse edge, makes the order impossible.
>
> Topologically sort the letters that appear: enqueue indegree $0$, and the dequeue order is a valid alphabet. Too few letters means a cycle.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排序后的火星词表 words"]) --> A["收集所有出现字母建点并初始化入度为 0"]
    A --> B["比较相邻两词首个不同字符建有向边 u → v"]
    B --> C{"出现前长后短且前缀相同?"}
    C -->|"是"| F(["字典序非法, 返回空串"])
    C -->|"否"| D["将所有入度为 0 的字母入队做 BFS 拓扑排序"]
    D --> E["出队拼入结果并扣减邻接点入度, 归零则入队"]
    E --> G{"结果长度等于总字母数?"}
    G -->|"是"| Z(["返回字母序字符串"])
    G -->|"否"| F
```

## 代码实现 / Implementation

> 源码：[269 Alien Dictionary.js](./269%20Alien%20Dictionary.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/alien-dictionary/description/
 */

/**
 * @param {string[]} words
 * @return {string}
 */
var alienOrder = function(words) {
  const graph = new Map();
  const inDegree = new Map();

  for (const word of words) {
    for (const char of word) {
      if (!graph.has(char)) {
        graph.set(char, new Set());
        inDegree.set(char, 0);
      }
    }
  }

  for (let i = 1; i < words.length; i++) {
    const prev = words[i - 1];
    const curr = words[i];
    const minLen = Math.min(prev.length, curr.length);

    if (prev.length > curr.length && prev.startsWith(curr)) return '';

    for (let j = 0; j < minLen; j++) {
      if (prev[j] !== curr[j]) {
        if (!graph.get(prev[j]).has(curr[j])) {
          graph.get(prev[j]).add(curr[j]);
          inDegree.set(curr[j], inDegree.get(curr[j]) + 1);
        }
        break;
      }
    }
  }

  const queue = [];
  for (const [char, degree] of inDegree) {
    if (degree === 0) queue.push(char);
  }

  let result = '';
  while (queue.length) {
    const char = queue.shift();
    result += char;

    for (const next of graph.get(char)) {
      inDegree.set(next, inDegree.get(next) - 1);
      if (inDegree.get(next) === 0) queue.push(next);
    }
  }

  return result.length === graph.size ? result : '';
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #269](https://leetcode.cn/problems/alien-dictionary/description/) · [LeetCode #269](https://leetcode.com/problems/alien-dictionary/description/)。
