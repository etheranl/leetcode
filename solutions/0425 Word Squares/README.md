# [425. 单词方块 (Word Squares) 🔒](https://leetcode.cn/problems/word-squares/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`字符串`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/word-squares/description/) · [LeetCode 英文题面](https://leetcode.com/problems/word-squares/description/) · [源码文件](./425%20Word%20Squares.js)

## 题目描述

<p>给定一个单词集合&nbsp;<code>words</code> <strong>（没有重复）</strong>，找出并返回其中所有的 <a href="https://en.wikipedia.org/wiki/Word_square">单词方块</a><strong>&nbsp;</strong>。&nbsp;<code>words</code>&nbsp;中的同一个单词可以被 <strong>多次</strong> 使用。你可以按 <strong>任意顺序</strong> 返回答案。</p>

<p>一个单词序列形成了一个有效的 <strong>单词方块</strong> 的意思是指从第 <code>k</code> 行和第 <code>k</code> 列 &nbsp;<code>0 &lt;= k &lt; max(numRows, numColumns)</code> 来看都是相同的字符串。</p>

<ul>
	<li>例如，单词序列&nbsp;<code>["ball","area","lead","lady"]</code>&nbsp;形成了一个单词方块，因为每个单词从水平方向看和从竖直方向看都是相同的。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["area","lead","wall","lady","ball"]
<strong>输出:</strong> [["ball","area","lead","lady"],
["wall","area","lead","lady"]]
<strong>解释：</strong>
输出包含两个单词方块，输出的顺序不重要，只需要保证每个单词方块内的单词顺序正确即可。 
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["abat","baba","atan","atal"]
<strong>输出：</strong>[["baba","abat","baba","atal"],
["baba","abat","baba","atan"]]
<strong>解释：</strong>
输出包含两个单词方块，输出的顺序不重要，只需要保证每个单词方块内的单词顺序正确即可。 
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 1000</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 4</code></li>
	<li><code>words[i]</code>&nbsp;长度相同</li>
	<li><code>words[i]</code>&nbsp;只由小写英文字母组成</li>
	<li><code>words[i]</code>&nbsp;都 <strong>各不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：前缀树 + DFS

> **思考**
>
> 单词方块第 $k$ 行的前缀由已选各行的第 $k$ 列决定。对每个位置扫描全部单词会重复比较相同前缀。
>
> 把单词插入前缀树，并在路径节点上记录单词下标。DFS 填行：当前行号为已选行数，用各行该列字母拼出前缀，一次取出全部候选。
>
> 行数等于单词长度时收解。先建树再搜索，前缀查询从线性扫描变成沿树下降。

根据已添加单词确定下一个单词的前缀，继续进行搜索。

比如已经添加了两个单词 $\textit{ball}$ 和 $\textit{area}$，要添加下一个单词，我们首先要获取下一个单词的前缀，第一个字母是第一个单词的第三个位置 $l$，第二个字母是第二个单词的第三个位置 $e$，这样就构成了前缀 $le$。然后找出所有前缀为 $le$ 的单词，作为下一个单词。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Row $k$ of a word square is forced to start with the $k$-th letters of the rows already chosen. Scanning the whole list for that prefix repeats the same comparisons.
>
> Insert every word into a trie and store indices on the path. DFS fills rows: the prefix is those $k$-th letters, and a trie walk returns every candidate at once.
>
> A square is complete when the number of rows equals the word length. Building the trie first turns prefix search into a descent.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入等长单词数组 words"]) --> A["按所有前缀建立前缀哈希表或字典树"]
    A --> B["DFS 尝试填入第 row 行单词"]
    B --> C{"row 等于单词长度?"}
    C -->|"是"| D["将当前方块加入结果集并返回"]
    C -->|"否"| E["取已填各行第 row 列字符拼成前缀"]
    E --> F["遍历该前缀对应的候选单词并递归 row + 1"]
    F --> B
    B -->|"全部搜索完成"| Z(["返回所有单词方块"])
```

## 代码实现 / Implementation

> 源码：[425 Word Squares.js](./425%20Word%20Squares.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/word-squares/description/
 */

/**
 * @param {string[]} words
 * @return {string[][]}
 */
var wordSquares = function(words) {
  const result = [];
  const prefixMap = new Map();
  const wordLength = words[0].length;

  for (const word of words) {
    for (let i = 0; i < word.length; i++) {
      const prefix = word.slice(0, i);
      if (!prefixMap.has(prefix)) {
        prefixMap.set(prefix, []);
      }
      prefixMap.get(prefix).push(word);
    }
  }

  function buildSquare(currentSquare) {
    if (currentSquare.length === wordLength) {
      result.push([...currentSquare]);
      return;
    }

    const prefix = currentSquare
      .map(word => word[currentSquare.length])
      .join('');

    const candidates = prefixMap.get(prefix) || [];
    for (const candidate of candidates) {
      currentSquare.push(candidate);
      buildSquare(currentSquare);
      currentSquare.pop();
    }
  }

  for (const word of words) {
    buildSquare([word]);
  }

  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #425](https://leetcode.cn/problems/word-squares/description/) · [LeetCode #425](https://leetcode.com/problems/word-squares/description/)。
