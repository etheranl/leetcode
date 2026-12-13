# [192. 统计词频 (Word Frequency)](https://leetcode.cn/problems/word-frequency/description/)

> **难度**：中等 (`Medium`) | **分类**：`Shell` | **标签**：`Shell`
>
> [力扣中文题面](https://leetcode.cn/problems/word-frequency/description/) · [LeetCode 英文题面](https://leetcode.com/problems/word-frequency/description/) | 源码：[Shell](./192%20Word%20Frequency.sh)

## 题目描述

<p>写一个 bash 脚本以统计一个文本文件&nbsp;<code>words.txt</code>&nbsp;中每个单词出现的<span data-keyword="frequency-textfile">频率</span>。</p>

<p>为了简单起见，你可以假设：</p>

<ul>
	<li><code>words.txt</code>只包括小写字母和&nbsp;<code>' '</code>&nbsp;。</li>
	<li>每个单词只由小写字母组成。</li>
	<li>单词间由一个或多个空格字符分隔。</li>
</ul>

<p><strong>示例:</strong></p>

<p>假设 <code>words.txt</code> 内容如下：</p>

<pre>
the day is sunny the the
the sunny is is
</pre>

<p>你的脚本应当输出（以词频降序排列）：</p>

<pre>
the 4
is 3
sunny 2
day 1
</pre>

<p><strong>说明:</strong></p>

<ul>
	<li>不要担心词频相同的单词的排序问题，每个单词出现的频率都是唯一的。</li>
	<li>你可以使用一行&nbsp;<a href="http://tldp.org/HOWTO/Bash-Prog-Intro-HOWTO-4.html">Unix pipes</a>&nbsp;实现吗？</li>
</ul>

## 解题思路（中文）

### 方法一：awk

> **思考**
>
> 统计文本词频并按次数降序输出。把空格压成换行即得到一词一行，排序后 $\textit{uniq}\,-c$ 计数，再按次数数值降序。最后用 $\textit{awk}$ 把「次数 单词」调成题目要求的「单词 次数」。

## Solution Explanation (English)

### Solution 1: awk

> **Thinking**
>
> Word frequencies, most common first. Squeeze spaces to newlines so each word is a line, sort, then $\textit{uniq}\,-c$. Sort those counts numerically descending, and $\textit{awk}$ swaps “count word” into “word count”.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 words.txt 文本"]) --> A["tr -s 将连续空格转为换行实现一词一行"]
    A --> B["sort 按字典序排序使相同词相邻"]
    B --> C["uniq -c 统计每个单词出现次数"]
    C --> D["sort -nr 按词频数值降序排列"]
    D --> E["awk 调换列顺序输出 单词 次数"]
    E --> Z(["输出词频统计结果"])
```

## 代码实现 / Implementation

### Shell

> 源码：[192 Word Frequency.sh](./192%20Word%20Frequency.sh)

```bash
# @desc see:https://leetcode.com/problems/word-frequency/description/

# Read from the file words.txt and output the word frequency list to stdout.
cat words.txt | tr -s ' ' '\n' | sort | uniq -c | sort -nr | awk '{print $2, $1}'
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #192](https://leetcode.cn/problems/word-frequency/description/) · [LeetCode #192](https://leetcode.com/problems/word-frequency/description/)。
