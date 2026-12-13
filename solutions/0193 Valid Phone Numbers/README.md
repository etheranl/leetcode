# [193. 有效电话号码 (Valid Phone Numbers)](https://leetcode.cn/problems/valid-phone-numbers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Shell` | **标签**：`Shell`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-phone-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-phone-numbers/description/) | 源码：[Shell](./193%20Valid%20Phone%20Numbers.sh)

## 题目描述

<p>给定一个包含电话号码列表（一行一个电话号码）的文本文件 <code>file.txt</code>，写一个单行 bash 脚本输出所有有效的电话号码。</p>

<p>你可以假设一个有效的电话号码必须满足以下两种格式： (xxx) xxx-xxxx 或 xxx-xxx-xxxx。（x 表示一个数字）</p>

<p>你也可以假设每行前后没有多余的空格字符。</p>

<p> </p>

<p><strong>示例：</strong></p>

<p>假设 <code>file.txt</code> 内容如下：</p>

<pre>
987-123-4567
123 456 7890
(123) 456-7890
</pre>

<p>你的脚本应当输出下列有效的电话号码：</p>

<pre>
987-123-4567
(123) 456-7890
</pre>

## 解题思路（中文）

### 方法一：awk

> **思考**
>
> 合法号码只有 $\textit{xxx}-\textit{xxx}-\textit{xxxx}$ 与 $(\textit{xxx})\,\textit{xxx}-\textit{xxxx}$ 两种。整行匹配即可，不必拆字段。 $\textit{awk}$ 的正则锚定首尾：三位数字加连字符，或括号三位加空格，后面都是三位-四位数字。

## Solution Explanation (English)

### Solution 1: awk

> **Thinking**
>
> Valid numbers are only $\textit{xxx}-\textit{xxx}-\textit{xxxx}$ and $(\textit{xxx})\,\textit{xxx}-\textit{xxxx}$. Match the whole line. An $\textit{awk}$ regex anchored at both ends: three digits and a dash, or a parenthesized triple and a space, then three digits, a dash, and four digits.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 file.txt 每一行"]) --> A["调用 awk 对整行做正则首尾锚定匹配"]
    A --> B{"是否匹配 xxx-xxx-xxxx 或 (xxx) xxx-xxxx?"}
    B -->|"是"| C["打印该有效电话号码行"]
    B -->|"否"| D["跳过不合法行继续读下一行"]
    C --> Z(["完成全部行过滤输出"])
    D --> Z
```

## 代码实现 / Implementation

### Shell

> 源码：[193 Valid Phone Numbers.sh](./193%20Valid%20Phone%20Numbers.sh)

```bash
# @desc see:https://leetcode.com/problems/valid-phone-numbers/description/

# Read from the file file.txt and output all valid phone numbers to stdout.
awk '/^([0-9]{3}-|\([0-9]{3}\) )[0-9]{3}-[0-9]{4}$/' file.txt
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #193](https://leetcode.cn/problems/valid-phone-numbers/description/) · [LeetCode #193](https://leetcode.com/problems/valid-phone-numbers/description/)。
