# [720. 词典中最长的单词 (Longest Word in Dictionary)](https://leetcode.cn/problems/longest-word-in-dictionary/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-word-in-dictionary/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-word-in-dictionary/description/) · [源码文件](./720%20Longest%20Word%20in%20Dictionary.js)

## 题目描述

<p>给出一个字符串数组&nbsp;<code>words</code> 组成的一本英语词典。返回能够通过&nbsp;<code>words</code>&nbsp;中其它单词逐步添加一个字母来构造得到的&nbsp;<code>words</code> 中最长的单词。</p>

<p>若其中有多个可行的答案，则返回答案中字典序最小的单词。若无答案，则返回空字符串。</p>

<p>请注意，单词应该从左到右构建，每个额外的字符都添加到前一个单词的结尾。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["w","wo","wor","worl", "world"]
<strong>输出：</strong>"world"
<strong>解释：</strong> 单词"world"可由"w", "wo", "wor", 和 "worl"逐步添加一个字母组成。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["a", "banana", "app", "appl", "ap", "apply", "apple"]
<strong>输出：</strong>"apple"
<strong>解释：</strong>"apply" 和 "apple" 都能由词典中的单词组成。但是 "apple" 的字典序小于 "apply" 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 1000</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 30</code></li>
	<li>所有输入的字符串&nbsp;<code>words[i]</code>&nbsp;都只包含小写字母。</li>
</ul>

## 解题思路（中文）

### 方法一：字典树

> **思考**
>
> 要找能由词典中其他词每次加一个字母拼出的最长词，并列时取字典序最小者。词数与总长都不大，但若对每个词反复在集合里查全部前缀，比较与去重都容易写繁。
>
> 「每次加一个字母」等价于该词的每个前缀都是词典中的完整词。把全部词插入字典树后，沿路径检查每个节点是否都标了词尾，即可一次判断。
>
> 先建树再扫一遍单词，用 $\textit{search}$ 验证前缀链，同时按长度优先、同长取更小字典序更新答案。总时间与字符数成正比。

我们可以使用字典树来存储所有的单词，然后遍历所有的单词，判断当前单词是否可以由字典树中的其他单词逐步添加一个字母组成，找出满足条件的最长的，且字典序最小的单词。

时间复杂度 $O(L)$，空间复杂度 $O(L)$。其中 $L$ 是所有单词的长度之和。

## Solution Explanation (English)

### Solution 1: Trie

> **Thinking**
>
> We want the longest word that can be built by adding one letter at a time from other dictionary words, breaking ties lexicographically. The input is small, but checking every prefix in a set is easy to get messy.
>
> That condition is exactly: every prefix of the word is itself in the dictionary. After inserting all words into a trie, a walk that requires every node to be a word-end decides it in one pass.
>
> Build the trie, then scan each word with $\textit{search}$, keeping the longer word or the lexicographically smaller one of equal length. Time is linear in the total number of characters.

We can use a trie to store all the words, then traverse all the words to determine if the current word can be formed by adding one letter at a time from other words in the trie. Find the longest word that meets the condition and has the smallest lexicographical order.

The time complexity is $O(L)$, and the space complexity is $O(L)$, where $L$ is the sum of the lengths of all words.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词列表 words"]) --> A["构建字典树 Trie 并插入所有单词"]
    A --> B["遍历每个单词 w 并沿 Trie 检查路径"]
    B --> C{"w 的每个前缀节点都标有词尾?"}
    C -->|"是"| D["按长度更长或同长字典序更小更新 ans"]
    C -->|"否"| E["跳过当前单词"]
    D --> Z(["遍历结束返回 ans"])
    E --> Z
```

## 代码实现 / Implementation

> 源码：[720 Longest Word in Dictionary.js](./720%20Longest%20Word%20in%20Dictionary.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-word-in-dictionary/description/
 */

/**
 * @param {string[]} words
 * @return {string}
 */
var longestWord = function (words) {
    const trie = new Trie();
    for (const w of words) {
        trie.insert(w);
    }

    let ans = '';
    for (const w of words) {
        if (trie.search(w) && (ans.length < w.length || (ans.length === w.length && w < ans))) {
            ans = w;
        }
    }
    return ans;
};

class Trie {
    constructor() {
        this.children = Array(26).fill(null);
        this.isEnd = false;
    }

    insert(w) {
        let node = this;
        for (let i = 0; i < w.length; i++) {
            const idx = w.charCodeAt(i) - 'a'.charCodeAt(0);
            if (node.children[idx] === null) {
                node.children[idx] = new Trie();
            }
            node = node.children[idx];
        }
        node.isEnd = true;
    }

    search(w) {
        let node = this;
        for (let i = 0; i < w.length; i++) {
            const idx = w.charCodeAt(i) - 'a'.charCodeAt(0);
            if (node.children[idx] === null || !node.children[idx].isEnd) {
                return false;
            }
            node = node.children[idx];
        }
        return true;
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #720](https://leetcode.cn/problems/longest-word-in-dictionary/description/) · [LeetCode #720](https://leetcode.com/problems/longest-word-in-dictionary/description/)。
