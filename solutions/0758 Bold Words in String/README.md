# [758. 字符串中的加粗单词 (Bold Words in String) 🔒](https://leetcode.cn/problems/bold-words-in-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`哈希表`、`字符串`、`字符串匹配`、`AC 自动机`
>
> [力扣中文题面](https://leetcode.cn/problems/bold-words-in-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/bold-words-in-string/description/) · [源码文件](./758%20Bold%20Words%20in%20String.js)

## 题目描述

<p>给定一个关键词集合&nbsp;<code>words</code> 和一个字符串&nbsp;<code>s</code>，将所有 <code>s</code> 中出现的关键词&nbsp;<code>words[i]</code>&nbsp;加粗。所有在标签&nbsp;<code>&lt;b&gt;</code>&nbsp;和&nbsp;<code>&lt;b&gt;</code>&nbsp;中的字母都会加粗。</p>

<p>加粗后返回 <code>s</code> 。返回的字符串需要使用尽可能少的标签，当然标签应形成有效的组合。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> words = ["ab","bc"], s = "aabcd"
<strong>输出:</strong> "a&lt;b&gt;abc&lt;/b&gt;d"
<strong>解释: </strong>注意返回 <code>"a&lt;b&gt;a&lt;b&gt;b&lt;/b&gt;c&lt;/b&gt;d"</code> 会使用更多的标签，因此是错误的。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> words = ["ab","cb"], s = "aabcd"
<strong>输出:</strong> "a&lt;b&gt;ab&lt;/b&gt;cd"
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 500</code></li>
	<li><code>0 &lt;= words.length &lt;= 50</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 10</code></li>
	<li><code>s</code>&nbsp;和&nbsp;<code>words[i]</code>&nbsp;由小写英文字母组成</li>
</ul>

<p>&nbsp;</p>

<p><strong>注：</strong>此题与「616 - 给字符串添加加粗标签」相同 - <a href="https://leetcode.cn/problems/add-bold-tag-in-string/">https://leetcode.cn/problems/add-bold-tag-in-string/</a></p>

## 解题思路（中文）

### 方法一：前缀树 + 区间合并

> **思考**
>
> 把 $s$ 中出现过的词典单词加上粗体标签，重叠或相邻的区间要合并。单词可用字典树一次扫出全部出现区间。
>
> 从每个起点沿字典树走，走到词尾就记录 $[i,j]$。再按左端扫描，能与当前段相连或重叠则扩右端，否则封段。
>
> 最后按合并后的区间在原串中插入 `<b>` 与 `</b>`。

相似题目：

- [1065. 字符串的索引对](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1065.Index%20Pairs%20of%20a%20String/README.md)
- [616. 给字符串添加加粗标签](https://github.com/doocs/leetcode/blob/main/solution/0600-0699/0616.Add%20Bold%20Tag%20in%20String/README.md)

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Wrap every occurrence of a dictionary word in bold tags, merging overlaps and adjacent runs. A trie finds all hits in one sweep.
>
> From each start, walk the trie and record $[i,j]$ at each word-end. Then merge intervals that touch or overlap.
>
> Emit `<b>`/`</b>` around the merged spans while copying $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入关键词 words 与字符串 s"]) --> A["用前缀树或子串匹配找出 words 在 s 中所有区间"]
    A --> B["按左端排序并合并重叠或相邻的加粗区间"]
    B --> C["扫描原串在合并区间起止处插入加粗起止标记"]
    C --> Z(["返回加粗后的字符串"])
```

## 代码实现 / Implementation

> 源码：[758 Bold Words in String.js](./758%20Bold%20Words%20in%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/bold-words-in-string/description/
 */

/**
 * @param {string[]} words
 * @param {string} s
 * @return {string}
 */
var boldWords = function(words, s) {
  const boldIntervals = [];

  for (const word of words) {
    let start = s.indexOf(word);
    while (start !== -1) {
      boldIntervals.push([start, start + word.length]);
      start = s.indexOf(word, start + 1);
    }
  }

  if (!boldIntervals.length) return s;

  boldIntervals.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

  const mergedIntervals = [];
  let [currentStart, currentEnd] = boldIntervals[0];

  for (let i = 1; i < boldIntervals.length; i++) {
    const [nextStart, nextEnd] = boldIntervals[i];
    if (nextStart <= currentEnd) {
      currentEnd = Math.max(currentEnd, nextEnd);
    } else {
      mergedIntervals.push([currentStart, currentEnd]);
      [currentStart, currentEnd] = [nextStart, nextEnd];
    }
  }
  mergedIntervals.push([currentStart, currentEnd]);

  let result = '';
  let lastEnd = 0;
  for (const [start, end] of mergedIntervals) {
    result += s.slice(lastEnd, start) + '<b>' + s.slice(start, end) + '</b>';
    lastEnd = end;
  }

  result += s.slice(lastEnd);

  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #758](https://leetcode.cn/problems/bold-words-in-string/description/) · [LeetCode #758](https://leetcode.com/problems/bold-words-in-string/description/)。
