# [126. 单词接龙 II (Word Ladder II)](https://leetcode.cn/problems/word-ladder-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`哈希表`、`字符串`、`回溯`、`双向搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/word-ladder-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/word-ladder-ii/description/) · [源码文件](./126%20Word%20Ladder%20II.js)

## 题目描述

<p>按字典&nbsp;<code>wordList</code> 完成从单词 <code>beginWord</code> 到单词 <code>endWord</code> 转化，一个表示此过程的 <strong>转换序列</strong> 是形式上像 <code>beginWord -&gt; s<sub>1</sub> -&gt; s<sub>2</sub> -&gt; ... -&gt; s<sub>k</sub></code> 这样的单词序列，并满足：</p>

<div class="original__bRMd">
<div>
<ul>
	<li>每对相邻的单词之间仅有单个字母不同。</li>
	<li>转换过程中的每个单词 <code>s<sub>i</sub></code>（<code>1 &lt;= i &lt;= k</code>）必须是字典&nbsp;<code>wordList</code> 中的单词。注意，<code>beginWord</code> 不必是字典 <code>wordList</code> 中的单词。</li>
	<li><code>s<sub>k</sub> == endWord</code></li>
</ul>

<p>给你两个单词 <code>beginWord</code> 和 <code>endWord</code> ，以及一个字典 <code>wordList</code> 。请你找出并返回所有从 <code>beginWord</code> 到 <code>endWord</code> 的 <strong>最短转换序列</strong> ，如果不存在这样的转换序列，返回一个空列表。每个序列都应该以单词列表<em> </em><code>[beginWord, s<sub>1</sub>, s<sub>2</sub>, ..., s<sub>k</sub>]</code> 的形式返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]
<strong>输出：</strong>[["hit","hot","dot","dog","cog"],["hit","hot","lot","log","cog"]]
<strong>解释：</strong>存在 2 种最短的转换序列：
"hit" -&gt; "hot" -&gt; "dot" -&gt; "dog" -&gt; "cog"
"hit" -&gt; "hot" -&gt; "lot" -&gt; "log" -&gt; "cog"
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]
<strong>输出：</strong>[]
<strong>解释：</strong>endWord "cog" 不在字典 wordList 中，所以不存在符合要求的转换序列。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= beginWord.length &lt;= 5</code></li>
	<li><code>endWord.length == beginWord.length</code></li>
	<li><code>1 &lt;= wordList.length &lt;= 500</code></li>
	<li><code>wordList[i].length == beginWord.length</code></li>
	<li><code>beginWord</code>、<code>endWord</code> 和 <code>wordList[i]</code> 由小写英文字母组成</li>
	<li><code>beginWord != endWord</code></li>
	<li><code>wordList</code> 中的所有单词 <strong>互不相同</strong></li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一

> **思考**
>
> 不但要最短变换序列，还要列出全部最短路径。单词最长 $5$，词表不超过 $500$，最短路层数有限，但路径条数可能很多。
>
> 单向 BFS 按层扩展，同时记下每个词的前驱集合：只有与当前层距离相等的边才收入，以保证路径最短。到达终点后，从终点沿前驱回溯即可还原所有最短序列。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need every shortest transformation, not just the length. Words have length at most $5$ and the list at most $500$, so the BFS depth is small, but the number of paths can be large.
>
> Unidirectional BFS expands level by level and records each word's predecessors. Only edges that keep the current distance are stored, so every recorded path is shortest. After the end word is reached, walk the predecessor sets backward to list them all.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 beginWord, endWord 与词表"]) --> A["初始化词集 words 与前驱映射 parents"]
    A --> B["BFS 按层扩展并只记录最短层前驱边"]
    B --> C{"本层首次触达 endWord 或队列空?"}
    C -->|"队列空未达"| F(["返回空列表"])
    C -->|"继续下层"| B
    C -->|"已触达"| D["从 endWord 沿 parents 回溯还原路径"]
    D --> Z(["返回全部最短转换序列"])
```

## 代码实现 / Implementation

> 源码：[126 Word Ladder II.js](./126%20Word%20Ladder%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/word-ladder-ii/description/
 */

/**
 * @param {string} beginWord
 * @param {string} endWord
 * @param {string[]} wordList
 * @return {string[][]}
 */
var findLadders = function (beginWord, endWord, wordList) {
  const words = new Set(wordList);
  if (!words.has(endWord)) return [];
  const parents = new Map();
  let level = new Set([beginWord]), found = false;
  while (level.size && !found) {
    const next = new Set();
    for (const word of level) words.delete(word);
    for (const word of level) {
      const chars = word.split('');
      for (let i = 0; i < chars.length; i++) {
        const original = chars[i];
        for (let c = 97; c <= 122; c++) {
          chars[i] = String.fromCharCode(c);
          const candidate = chars.join('');
          if (!words.has(candidate)) continue;
          if (candidate === endWord) found = true;
          next.add(candidate);
          if (!parents.has(candidate)) parents.set(candidate, []);
          parents.get(candidate).push(word);
        }
        chars[i] = original;
      }
    }
    level = next;
  }
  if (!found) return [];
  const result = [], path = [endWord];
  const backtrack = (word) => {
    if (word === beginWord) {
      result.push(path.slice().reverse());
      return;
    }
    for (const parent of parents.get(word)) {
      path.push(parent);
      backtrack(parent);
      path.pop();
    }
  };
  backtrack(endWord);
  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #126](https://leetcode.cn/problems/word-ladder-ii/description/) · [LeetCode #126](https://leetcode.com/problems/word-ladder-ii/description/)。
