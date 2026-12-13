# [320. 列举单词的全部缩写 (Generalized Abbreviation) 🔒](https://leetcode.cn/problems/generalized-abbreviation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`字符串`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/generalized-abbreviation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/generalized-abbreviation/description/) · [源码文件](./320%20Generalized%20Abbreviation.js)

## 题目描述

<p>单词的 <strong>广义缩写词</strong> 可以通过下述步骤构造：先取任意数量的 <strong>不重叠、不相邻</strong> 的<span data-keyword="substring-nonempty">子字符串</span>，再用它们各自的长度进行替换。</p>

<ul>
	<li>例如，<code>"abcde"</code> 可以缩写为：
    <ul>
    	<li><code>"a3e"</code>（<code>"bcd"</code> 变为 <code>"3"</code> ）</li>
    	<li><code>"1bcd1"</code>（<code>"a"</code> 和 <code>"e"</code> 都变为 <code>"1"</code>）<meta charset="UTF-8" /></li>
    	<li><code>"5"</code>&nbsp;(<code>"abcde"</code>&nbsp;变为&nbsp;<code>"5"</code>)</li>
    	<li><code>"abcde"</code>&nbsp;(没有子字符串被代替)</li>
    </ul>
    </li>
    <li>然而，这些缩写是 <strong>无效的</strong> ：
    <ul>
    	<li><code>"23"</code>（<code>"ab"</code> 变为 <code>"2"</code> ，<code>"cde"</code> 变为 <code>"3"</code> ）是无效的，因为被选择的字符串是相邻的</li>
    	<li><meta charset="UTF-8" /><code>"22de"</code>&nbsp;(<code>"ab"</code> 变为&nbsp;<code>"2"</code>&nbsp;，&nbsp;<code>"bc"</code>&nbsp;变为&nbsp;<code>"2"</code>) &nbsp;是无效的，因为被选择的字符串是重叠的</li>
    </ul>
    </li>
</ul>

<p>给你一个字符串&nbsp;<code>word</code> ，返回&nbsp;<em>一个由</em>&nbsp;<code>word</code> 的<em>所有可能 <strong>广义缩写词</strong> 组成的列表</em>&nbsp;。按 <strong>任意顺序</strong> 返回答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>word = "word"
<strong>输出：</strong>["4","3d","2r1","2rd","1o2","1o1d","1or1","1ord","w3","w2d","w1r1","w1rd","wo2","wo1d","wor1","word"]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>word = "a"
<strong>输出：</strong>["1","a"]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= word.length &lt;= 15</code></li>
	<li><code>word</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 每个字符可保留或并入一段连续省略的数字。 $n\le 15$，全部方案可枚举。
>
> $\textit{dfs}(i)$ 处理后缀：要么保留 $\textit{word}[i]$ 再递归，要么把 $[i,j)$ 收成数字并接上 $\textit{word}[j]$（若还有）与更短后缀。空后缀返回 $[""]$ 作为拼接基底。

我们设计一个函数 $\textit{dfs}(i)$，表示对于字符串 $\textit{word}[i:]$，返回其所有可能的缩写。

函数 $\textit{dfs}(i)$ 的执行逻辑如下：

如果 $i \geq n$，说明已经处理完了字符串 $\textit{word}$，直接返回一个空字符串组成的列表。

否则，我们可以选择保留 $\textit{word}[i]$，然后对 $\textit{dfs}(i + 1)$ 返回的列表中的每个字符串前面添加 $\textit{word}[i]$，将得到的结果添加到答案中。

我们也可以选择删除 $\textit{word}[i]$ 及其后面的若干个字符，假设我们删除了 $\textit{word}[i..j)$，那么第 $j$ 个字符不删除，然后对 $\textit{dfs}(j + 1)$ 返回的列表中的每个字符串前面添加 $j - i$，将得到的结果添加到答案中。

最后，我们在主函数中调用 $\textit{dfs}(0)$ 即可。

时间复杂度 $O(n 2^n)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $\textit{word}$ 的长度。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Each letter is kept or folded into a run of omitted counts. $n\le 15$, so every scheme is enumerable.
>
> $\textit{dfs}(i)$ handles the suffix: keep $\textit{word}[i]$ and recurse, or collapse $[i,j)$ into a number and append $\textit{word}[j]$ (if any) plus the rest. The empty suffix returns $[""]$ as the join base.

We design a function $\textit{dfs}(i)$, which returns all possible abbreviations for the string $\textit{word}[i:]$.

The execution logic of the function $\textit{dfs}(i)$ is as follows:

If $i \geq n$, it means that the string $\textit{word}$ has been processed, and we directly return a list composed of an empty string.

Otherwise, we can choose to keep $\textit{word}[i]$, and then add $\textit{word}[i]$ to the front of each string in the list returned by $\textit{dfs}(i + 1)$, and add the obtained result to the answer.

We can also choose to delete $\textit{word}[i]$ and some characters after it. Suppose we delete $\textit{word}[i..j)$, then the $j$ th character is not deleted, and then add $j - i$ to the front of each string in the list returned by $\textit{dfs}(j + 1)$, and add the obtained result to the answer.

Finally, we call $\textit{dfs}(0)$ in the main function.

The time complexity is $O(n 2^n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $\textit{word}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词 word"]) --> A["递归 dfs(i) 生成后缀 word[i:] 的全部缩写"]
    A --> B{"i ≥ word.length?"}
    B -->|"是"| C(["返回 [空串]"])
    B -->|"否"| D["分支一: 保留 word[i] 并拼接 dfs(i+1)"]
    D --> E["分支二: 枚举将 word[i..j-1] 缩为数字 (j-i) 再接 word[j] 与 dfs(j+1)"]
    E --> Z(["合并返回全部缩写列表"])
```

## 代码实现 / Implementation

> 源码：[320 Generalized Abbreviation.js](./320%20Generalized%20Abbreviation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/generalized-abbreviation/description/
 */

function generateAbbreviations(word) {
    const n = word.length;
    const dfs = (i)=>{
        if (i >= n) {
            return [
                ''
            ];
        }
        const ans = [];
        for (const s of dfs(i + 1)){
            ans.push(word[i] + s);
        }
        for(let j = i + 1; j <= n; ++j){
            for (const s of dfs(j + 1)){
                ans.push((j - i).toString() + (j < n ? word[j] : '') + s);
            }
        }
        return ans;
    };
    return dfs(0);
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #320](https://leetcode.cn/problems/generalized-abbreviation/description/) · [LeetCode #320](https://leetcode.com/problems/generalized-abbreviation/description/)。
