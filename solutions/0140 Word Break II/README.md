# [140. 单词拆分 II (Word Break II)](https://leetcode.cn/problems/word-break-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字典树`、`记忆化`、`数组`、`哈希表`、`字符串`、`动态规划`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/word-break-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/word-break-ii/description/) · [源码文件](./140%20Word%20Break%20II.js)

## 题目描述

<p>给定一个字符串 <code>s</code> 和一个字符串字典<meta charset="UTF-8" />&nbsp;<code>wordDict</code>&nbsp;，在字符串<meta charset="UTF-8" />&nbsp;<code>s</code>&nbsp;中增加空格来构建一个句子，使得句子中所有的单词都在词典中。<strong>以任意顺序</strong> 返回所有这些可能的句子。</p>

<p><strong>注意：</strong>词典中的同一个单词可能在分段中被重复使用多次。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入:</strong>s = "catsanddog", wordDict = ["cat","cats","and","sand","dog"]
<strong>输出:</strong>["cats and dog","cat sand dog"]
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入:</strong>s = "pineapplepenapple", wordDict = ["apple","pen","applepen","pine","pineapple"]
<strong>输出:</strong>["pine apple pen apple","pineapple pen apple","pine applepen apple"]
<strong>解释:</strong> 注意你可以重复使用字典中的单词。
</pre>

<p><strong class="example">示例&nbsp;3：</strong></p>

<pre>
<strong>输入:</strong>s = "catsandog", wordDict = ["cats","dog","sand","and","cat"]
<strong>输出:</strong>[]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<p><meta charset="UTF-8" /></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 20</code></li>
	<li><code>1 &lt;= wordDict.length &lt;= 1000</code></li>
	<li><code>1 &lt;= wordDict[i].length &lt;= 10</code></li>
	<li><code>s</code>&nbsp;和&nbsp;<code>wordDict[i]</code>&nbsp;仅有小写英文字母组成</li>
	<li><code>wordDict</code>&nbsp;中所有字符串都 <strong>不同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：前缀树 + DFS

> **思考**
>
> 不但要能拆，还要列出全部句子。 $|s|\le 20$，方案数有限。把词插入前缀树后，从当前后缀枚举下一个词结束位置，命中则递归剩余部分，把词序列拼成句子。树用于快速判断前缀是否成词。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We must list every sentence, not only decide feasibility. $|s|\le 20$, so the number of partitions is manageable. After inserting words into a trie, try every next word ending in the current suffix; on a hit, recurse on the rest and join the pieces. The trie tests prefixes quickly.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与词典 wordDict"]) --> A["词典入 Set(或建 Trie) 并初始化记忆表 memo"]
    A --> B["调用递归 build(start)"]
    B --> C{"start 到达末尾或已命中 memo?"}
    C -->|"命中"| D(["返回空串列表或缓存结果"])
    C -->|"未命中"| E["枚举结束位置 end 检验 s[start..end) 是否成词"]
    E --> F["成词则递归 build(end) 并拼接句子供记忆"]
    F --> Z(["返回所有合法句子列表"])
```

## 代码实现 / Implementation

> 源码：[140 Word Break II.js](./140%20Word%20Break%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/word-break-ii/description/
 */

/**
 * @param {string} s
 * @param {string[]} wordDict
 * @return {string[]}
 */
var wordBreak = function (s, wordDict) {
  const words = new Set(wordDict), memo = new Map();
  const build = (start) => {
    if (start === s.length) return [''];
    if (memo.has(start)) return memo.get(start);
    const sentences = [];
    for (let end = start + 1; end <= s.length; end++) {
      const word = s.slice(start, end);
      if (!words.has(word)) continue;
      for (const rest of build(end)) sentences.push(rest ? word + ' ' + rest : word);
    }
    memo.set(start, sentences);
    return sentences;
  };
  return build(0);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #140](https://leetcode.cn/problems/word-break-ii/description/) · [LeetCode #140](https://leetcode.com/problems/word-break-ii/description/)。
