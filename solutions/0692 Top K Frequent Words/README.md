# [692. 前K个高频单词 (Top K Frequent Words)](https://leetcode.cn/problems/top-k-frequent-words/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`哈希表`、`字符串`、`桶排序`、`计数`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/top-k-frequent-words/description/) · [LeetCode 英文题面](https://leetcode.com/problems/top-k-frequent-words/description/) · [源码文件](./692%20Top%20K%20Frequent%20Words.js)

## 题目描述

<p>给定一个单词列表&nbsp;<code>words</code>&nbsp;和一个整数 <code>k</code> ，返回前&nbsp;<code>k</code><em>&nbsp;</em>个出现次数最多的单词。</p>

<p>返回的答案应该按单词出现频率由高到低排序。如果不同的单词有相同出现频率， <strong>按字典顺序</strong> 排序。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> words = ["i", "love", "leetcode", "i", "love", "coding"], k = 2
<strong>输出:</strong> ["i", "love"]
<strong>解析:</strong> "i" 和 "love" 为出现次数最多的两个单词，均为2次。
    注意，按字母顺序 "i" 在 "love" 之前。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入:</strong> ["the", "day", "is", "sunny", "the", "the", "the", "sunny", "is", "is"], k = 4
<strong>输出:</strong> ["the", "is", "sunny", "day"]
<strong>解析:</strong> "the", "is", "sunny" 和 "day" 是出现次数最多的四个单词，
    出现次数依次为 4, 3, 2 和 1 次。
</pre>

<p>&nbsp;</p>

<p><strong>注意：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 500</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 10</code></li>
	<li><code>words[i]</code>&nbsp;由小写英文字母组成。</li>
	<li><code>k</code> 的取值范围是&nbsp;<code>[1, <strong>不同</strong> words[i] 的数量]</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>尝试以&nbsp;<code>O(n log k)</code> 时间复杂度和&nbsp;<code>O(n)</code> 空间复杂度解决。</p>

## 解题思路（中文）

### 方法一：哈希表 + 排序

> **思考**
>
> 要频率最高的 $k$ 个词，频率相同按字典序。堆可以 $O(n \log k)$，词数不大时全排序更直接。
>
> 计数后按 $(-\text{次数}, \text{单词})$ 排序，取前 $k$ 个键。

我们可以用一个哈希表 $\textit{cnt}$ 记录每一个单词出现的次数，然后对哈希表中的键值对按照值进行排序，如果值相同，按照键进行排序。

最后取出前 $k$ 个键即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为单词的个数。

## Solution Explanation (English)

### Solution 1: Hash Table + Sorting

> **Thinking**
>
> Return the $k$ most frequent words, breaking ties lexicographically. A heap is $O(n \log k)$, but a full sort is fine here.
>
> Count, sort keys by $(-\textit{count}, \textit{word})$, and take the first $k$.

We can use a hash table $\textit{cnt}$ to record the frequency of each word. Then, we sort the key-value pairs in the hash table by value, and if the values are the same, we sort by key.

Finally, we take the first $k$ keys.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the number of words.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词数组 words 与整数 k"]) --> A["使用哈希表 cnt 统计每个单词出现次数"]
    A --> B["提取所有不重复单词构成候选列表"]
    B --> C["按(-词频, 单词字典序)双关键字排序"]
    C --> D["截取排名前 k 个单词"]
    D --> Z(["返回高频单词列表"])
```

## 代码实现 / Implementation

> 源码：[692 Top K Frequent Words.js](./692%20Top%20K%20Frequent%20Words.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/top-k-frequent-words/description/
 */

/**
 * @param {string[]} words
 * @param {number} k
 * @return {string[]}
 */
function topKFrequent(words, k) {
    const cnt = new Map();
    for (const w of words){
        cnt.set(w, (cnt.get(w) || 0) + 1);
    }
    const ans = Array.from(cnt.keys());
    ans.sort((a, b)=>{
        return cnt.get(a) === cnt.get(b) ? a.localeCompare(b) : cnt.get(b) - cnt.get(a);
    });
    return ans.slice(0, k);
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #692](https://leetcode.cn/problems/top-k-frequent-words/description/) · [LeetCode #692](https://leetcode.com/problems/top-k-frequent-words/description/)。
