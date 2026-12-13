# [244. 最短单词距离 II (Shortest Word Distance II) 🔒](https://leetcode.cn/problems/shortest-word-distance-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-word-distance-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-word-distance-ii/description/) · [源码文件](./244%20Shortest%20Word%20Distance%20II.js)

## 题目描述

<p>请设计一个类，使该类的构造函数能够接收一个字符串数组。然后再实现一个方法，该方法能够分别接收两个单词<em>，</em>并返回列表中这两个单词之间的最短距离。</p>

<p>实现&nbsp;<code>WordDistanc</code>&nbsp;类:</p>

<ul>
	<li><code>WordDistance(String[] wordsDict)</code>&nbsp;用字符串数组 <code>wordsDict</code> 初始化对象。</li>
	<li><code>int shortest(String word1, String word2)</code>&nbsp;返回数组 <code>worddict</code> 中 <code>word1</code> 和 <code>word2</code> 之间的最短距离。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
["WordDistance", "shortest", "shortest"]
[[["practice", "makes", "perfect", "coding", "makes"]], ["coding", "practice"], ["makes", "coding"]]
<strong>输出:</strong>
[null, 3, 1]

<b>解释：</b>
WordDistance wordDistance = new WordDistance(["practice", "makes", "perfect", "coding", "makes"]);
wordDistance.shortest("coding", "practice"); // 返回 3
wordDistance.shortest("makes", "coding");    // 返回 1</pre>

<p>&nbsp;</p>

<p><strong>注意:</strong><meta charset="UTF-8" /></p>

<ul>
	<li><code>1 &lt;= wordsDict.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= wordsDict[i].length &lt;= 10</code></li>
	<li><code>wordsDict[i]</code>&nbsp;由小写英文字母组成</li>
	<li><code>word1</code>&nbsp;和&nbsp;<code>word2</code>&nbsp;在数组&nbsp;<code>wordsDict</code>&nbsp;中</li>
	<li><code>word1 != word2</code></li>
	<li>&nbsp;<code>shortest</code>&nbsp;操作次数不大于&nbsp;<code>5000</code>&nbsp;</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 双指针

> **思考**
>
> 查询会多次出现，每次扫全表偏慢。先把每个词的全部下标存入哈希表，查询时对两个有序下标列双指针求最小间距。

我们用哈希表 $d$ 存储每个单词在数组中出现的所有下标，然后用双指针 $i$ 和 $j$ 分别指向两个单词在数组中出现的下标列表 $a$ 和 $b$，每次更新下标差值的最小值，然后移动下标较小的指针，直到其中一个指针遍历完下标列表。

初始化的时间复杂度为 $O(n)$，其中 $n$ 为数组的长度。每次调用 $\textit{shortest}$ 方法的时间复杂度为 $O(m + n)$，其中 $m$ 为两个单词在数组中出现的下标列表的长度之和。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Many queries would rescan the whole list. Store every index of each word, then two-pointer the two sorted index lists for the minimum gap.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["构造 WordDistance 与查询 shortest"]) --> A["构造: 哈希表存每个单词的有序下标列表"]
    A --> B["查询: 取出 word1 与 word2 下标列表 A, B"]
    B --> C["初始化双指针 i = 0, j = 0 与 minDiff = +∞"]
    C --> D["更新 minDiff = min(minDiff, |A[i] - B[j]|)"]
    D --> E{"A[i] 小于 B[j] ?"}
    E -->|"是"| F["指针 i 右移一位"]
    E -->|"否"| G["指针 j 右移一位"]
    F --> D
    G --> D
    D --> Z(["任一列表扫完返回 minDiff"])
```

## 代码实现 / Implementation

> 源码：[244 Shortest Word Distance II.js](./244%20Shortest%20Word%20Distance%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-word-distance-ii/description/
 */

/**
 * @param {string[]} wordsDict
 */
var WordDistance = function(wordsDict) {
  this.wordIndices = new Map();
  for (let i = 0; i < wordsDict.length; i++) {
    if (!this.wordIndices.has(wordsDict[i])) {
      this.wordIndices.set(wordsDict[i], []);
    }
    this.wordIndices.get(wordsDict[i]).push(i);
  }
};

/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
WordDistance.prototype.shortest = function(word1, word2) {
  const indices1 = this.wordIndices.get(word1);
  const indices2 = this.wordIndices.get(word2);
  let minDistance = Infinity;
  let i = 0;
  let j = 0;

  while (i < indices1.length && j < indices2.length) {
    minDistance = Math.min(minDistance, Math.abs(indices1[i] - indices2[j]));
    if (indices1[i] < indices2[j]) {
      i++;
    } else {
      j++;
    }
  }

  return minDistance;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #244](https://leetcode.cn/problems/shortest-word-distance-ii/description/) · [LeetCode #244](https://leetcode.com/problems/shortest-word-distance-ii/description/)。
