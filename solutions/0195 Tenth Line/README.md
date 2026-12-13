# [195. 第十行 (Tenth Line)](https://leetcode.cn/problems/tenth-line/description/)

> **难度**：简单 (`Easy`) | **分类**：`Shell` | **标签**：`Shell`
>
> [力扣中文题面](https://leetcode.cn/problems/tenth-line/description/) · [LeetCode 英文题面](https://leetcode.com/problems/tenth-line/description/) | 源码：[Shell](./195%20Tenth%20Line.sh)

## 题目描述

<p>给定一个文本文件&nbsp;<code>file.txt</code>，请只打印这个文件中的第十行。</p>

<p><strong>示例:</strong></p>

<p>假设&nbsp;<code>file.txt</code> 有如下内容：</p>

<pre>Line 1
Line 2
Line 3
Line 4
Line 5
Line 6
Line 7
Line 8
Line 9
Line 10
</pre>

<p>你的脚本应当显示第十行：</p>

<pre>Line 10
</pre>

<p><strong>说明:</strong><br>
1. 如果文件少于十行，你应当输出什么？<br>
2. 至少有三种不同的解法，请尝试尽可能多的方法来解题。</p>

## 解题思路（中文）

### 方法一：sed

> **思考**
>
> 只要文件的第十行，不足十行则不输出。 $\textit{sed}\,-n\,10p$ 只打印第 $10$ 行：行数不够时命令不产生输出，符合题意，不必先数行再判断。

## Solution Explanation (English)

### Solution 1: sed

> **Thinking**
>
> Print the tenth line, or nothing if the file is shorter. $\textit{sed}\,-n\,10p$ prints line $10$ only; a short file yields empty output, so we need not count lines first.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 file.txt"]) --> A["执行 sed -n 10p file.txt"]
    A --> B["-n 参数抑制所有行的默认打印"]
    B --> C{"文件行数是否达到 10 行?"}
    C -->|"是"| D(["10p 仅输出第 10 行内容"])
    C -->|"否"| E(["无任何输出结束"])
```

## 代码实现 / Implementation

### Shell

> 源码：[195 Tenth Line.sh](./195%20Tenth%20Line.sh)

```bash
# @desc see:https://leetcode.com/problems/tenth-line/description/

# Read from the file file.txt and output the tenth line to stdout.
sed -n 10p file.txt
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #195](https://leetcode.cn/problems/tenth-line/description/) · [LeetCode #195](https://leetcode.com/problems/tenth-line/description/)。
