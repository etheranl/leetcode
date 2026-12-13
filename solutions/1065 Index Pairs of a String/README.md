# [1065. 字符串的索引对 (Index Pairs of a String) 🔒](https://leetcode.cn/problems/index-pairs-of-a-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`字符串`、`排序`、`AC 自动机`
>
> [力扣中文题面](https://leetcode.cn/problems/index-pairs-of-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/index-pairs-of-a-string/description/) · [源码文件](./1065%20Index%20Pairs%20of%20a%20String.js)

## 题目描述

<p>给出&nbsp;<strong>字符串 </strong><code>text</code> 和&nbsp;<strong>字符串列表</strong> <code>words</code>, 返回所有的索引对 <code>[i, j]</code> 使得子字符串 <code>text[i]...text[j]</code>（包括&nbsp;<code>i</code>&nbsp;和&nbsp;<code>j</code>）属于字符串列表 <code>words</code>。</p>

<p>按顺序返回索引对 <code>[i, j]</code>（即，按它们的第一个坐标进行排序，如果相同，则按它们的第二个坐标对它们进行排序）。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入: </strong>text = "thestoryofleetcodeandme", words = ["story","fleet","leetcode"]
<strong>输出: </strong>[[3,7],[9,13],[10,17]]
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入: </strong>text = "ababa", words = ["aba","ab"]
<strong>输出: </strong>[[0,1],[0,2],[2,3],[2,4]]
<strong>解释: 
</strong>注意，返回的配对可以有交叉，比如，"aba" 既在 [0,2] 中也在 [2,4] 中
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= text.length &lt;= 100</code></li>
	<li><code>1 &lt;= words.length &lt;= 20</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 50</code></li>
	<li><code>text</code>&nbsp;和&nbsp;<code>words[i]</code>&nbsp;都只包含小写字母。</li>
	<li>保证 <code>words</code> 中的字符串无重复。</li>
</ul>

## 解题思路（中文）

### 方法一：暴力枚举

> **思考**
>
> 对 $\textit{text}$ 每个子串查询是否落在单词表中。文本与单词都不长，把单词放入集合后枚举全部 $[i,j]$ 切片即可。
>
> 集合给出 $O(1)$ 平均查询，按下标序枚举自然有序。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Every substring of $\textit{text}$ can be tested against the word list. Both sides are short, so a set of words plus all slices $[i,j]$ is enough.
>
> The set answers in expected constant time, and enumerating indices already yields sorted pairs.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 text 与 words"]) --> A["将 words 存入哈希集合 wordSet"]
    A --> B["双层循环按序枚举子串起止下标 [i, j]"]
    B --> C{"text[i..j] 在 wordSet 中?"}
    C -->|"是"| D["将 [i, j] 加入结果列表"]
    C -->|"否"| B
    D -->|"继续枚举"| B
    B -->|"枚举结束"| Z(["返回有序索引对列表"])
```

## 代码实现 / Implementation

> 源码：[1065 Index Pairs of a String.js](./1065%20Index%20Pairs%20of%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/index-pairs-of-a-string/description/
 */

/**
 * @param {string} text
 * @param {string[]} words
 * @return {number[][]}
 */
var indexPairs = function(text, words) {
  const result = [];
  const wordSet = new Set(words);

  for (let i = 0; i < text.length; i++) {
    for (let j = i; j < text.length; j++) {
      const substring = text.slice(i, j + 1);
      if (wordSet.has(substring)) {
        result.push([i, j]);
      }
    }
  }

  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1065](https://leetcode.cn/problems/index-pairs-of-a-string/description/) · [LeetCode #1065](https://leetcode.com/problems/index-pairs-of-a-string/description/)。
