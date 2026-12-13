# [1286. 字母组合迭代器 (Iterator for Combination)](https://leetcode.cn/problems/iterator-for-combination/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`字符串`、`回溯`、`迭代器`
>
> [力扣中文题面](https://leetcode.cn/problems/iterator-for-combination/description/) · [LeetCode 英文题面](https://leetcode.com/problems/iterator-for-combination/description/) · [源码文件](./1286%20Iterator%20for%20Combination.js)

## 题目描述

<p>请你设计一个迭代器类&nbsp;<code>CombinationIterator</code>&nbsp;，包括以下内容：</p>

<ul>
	<li><code>CombinationIterator(string characters, int combinationLength)</code>&nbsp;一个构造函数，输入参数包括：用一个&nbsp;<strong>有序且字符唯一&nbsp;</strong>的字符串&nbsp;<code>characters</code>（该字符串只包含小写英文字母）和一个数字&nbsp;<code>combinationLength</code>&nbsp;。</li>
	<li>函数&nbsp;<em><code>next()</code>&nbsp;</em>，按&nbsp;<strong>字典序&nbsp;</strong>返回长度为&nbsp;<code>combinationLength</code> 的下一个字母组合。</li>
	<li>函数&nbsp;<em><code>hasNext()</code>&nbsp;</em>，只有存在长度为&nbsp;<code>combinationLength</code> 的下一个字母组合时，才返回&nbsp;<code>true</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong>
["CombinationIterator", "next", "hasNext", "next", "hasNext", "next", "hasNext"]
[["abc", 2], [], [], [], [], [], []]
<strong>输出：</strong>
[null, "ab", true, "ac", true, "bc", false]
<strong>解释：
</strong>CombinationIterator iterator = new CombinationIterator("abc", 2); // 创建迭代器 iterator
iterator.next(); // 返回 "ab"
iterator.hasNext(); // 返回 true
iterator.next(); // 返回 "ac"
iterator.hasNext(); // 返回 true
iterator.next(); // 返回 "bc"
iterator.hasNext(); // 返回 false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= combinationLength &lt;=&nbsp;characters.length &lt;= 15</code></li>
	<li>&nbsp;<code>characters</code>&nbsp;中每个字符都 <strong>不同</strong></li>
	<li>每组测试数据最多对&nbsp;<code>next</code>&nbsp;和&nbsp;<code>hasNext</code>&nbsp;调用&nbsp;<code>10<sup>4</sup></code>次</li>
	<li>题目保证每次调用函数&nbsp;<code>next</code>&nbsp;时都存在下一个字母组合。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS 回溯

> **思考**
>
> 字符互异且长度不超过 $15$，组合数有限。预生成全部长度为 $\textit{combinationLength}$ 的组合后， $\textit{next}$/$\textit{hasNext}$ 只做下标移动。DFS 按从左到右选或不选，保证字典序。

我们通过 $\textit{DFS}$ 枚举，预处理生成所有长度为 $\textit{combinationLength}$ 的字符串，存放到 $cs$ 数组中。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Characters are distinct and length is at most $15$, so there are few combinations. Precomputing every string of length $\textit{combinationLength}$ makes $\textit{next}$/$\textit{hasNext}$ an index bump. DFS takes or skips each character left to right, which is lexicographic order.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 characters 与 combinationLength"]) --> A["DFS 按序枚举选或不选当前字符"]
    A --> B{"当前已选长度 = combinationLength?"}
    B -->|"是"| C["将组合串存入数组 cs 并返回"]
    B -->|"否"| D["继续向下递归枚举剩余字符"]
    D --> B
    C --> E["初始化指针 idx = 0"]
    E --> Z(["next() 返回 cs[idx++], hasNext() 判 idx 越界"])
```

## 代码实现 / Implementation

> 源码：[1286 Iterator for Combination.js](./1286%20Iterator%20for%20Combination.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/iterator-for-combination/description/
 */

/**
 * @param {string} characters
 * @param {number} combinationLength
 */
var CombinationIterator = function(characters, combinationLength) {
  this.chars = characters;
  this.length = combinationLength;
  this.indices = new Array(combinationLength).fill(0).map((_, i) => i);
  this.hasMore = true;
};

/**
 * @return {string}
 */
CombinationIterator.prototype.next = function() {
  const result = this.indices.map(i => this.chars[i]).join('');

  this.hasMore = false;
  for (let i = this.length - 1; i >= 0; i--) {
    if (this.indices[i] < this.chars.length - (this.length - i)) {
      this.indices[i]++;
      for (let j = i + 1; j < this.length; j++) {
        this.indices[j] = this.indices[j - 1] + 1;
      }
      this.hasMore = true;
      break;
    }
  }

  return result;
};

/**
 * @return {boolean}
 */
CombinationIterator.prototype.hasNext = function() {
  return this.hasMore;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1286](https://leetcode.cn/problems/iterator-for-combination/description/) · [LeetCode #1286](https://leetcode.com/problems/iterator-for-combination/description/)。
