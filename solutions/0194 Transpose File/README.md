# [194. 转置文件 (Transpose File)](https://leetcode.cn/problems/transpose-file/description/)

> **难度**：中等 (`Medium`) | **分类**：`Shell` | **标签**：`Shell`
>
> [力扣中文题面](https://leetcode.cn/problems/transpose-file/description/) · [LeetCode 英文题面](https://leetcode.com/problems/transpose-file/description/) | 源码：[Shell](./194%20Transpose%20File.sh)

## 题目描述

<p>给定一个文件 <code>file.txt</code>，转置它的内容。</p>

<p>你可以假设每行列数相同，并且每个字段由 <code>' '</code> 分隔。</p>

<p> </p>

<p><strong>示例：</strong></p>

<p>假设 <code>file.txt</code> 文件内容如下：</p>

<pre>
name age
alice 21
ryan 30
</pre>

<p>应当输出：</p>

<pre>
name alice ryan
age 21 30
</pre>

## 解题思路（中文）

### 方法一：awk

> **思考**
>
> 把空格分列的文本转置，行变列。按行读入时，第 $i$ 个字段追加到第 $i$ 个结果串；读完后按字段下标输出每一行。 $\textit{awk}$ 的 $\textit{NF}/\textit{NR}$ 正好提供列号与是否首行，用来决定要不要先加空格。

## Solution Explanation (English)

### Solution 1: awk

> **Thinking**
>
> Transpose whitespace-separated text. While reading a row, append field $i$ to result string $i$; after the file, print those strings. $\textit{awk}$'s $\textit{NF}/\textit{NR}$ give the column index and whether this is the first row, so we know when to insert a space.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取空格分列文件 file.txt"]) --> A["awk 逐行读入并按 1..NF 遍历字段"]
    A --> B{"是否为首行 NR == 1?"}
    B -->|"是"| C["初始化 res[i] = 第 i 列字段"]
    B -->|"否"| D["追加 res[i] = res[i] 空格 第 i 列字段"]
    C --> E["文件读完进入 END 块"]
    D --> E
    E --> F["按列下标 1..NF 逐行打印 res[i]"]
    F --> Z(["输出转置后内容"])
```

## 代码实现 / Implementation

### Shell

> 源码：[194 Transpose File.sh](./194%20Transpose%20File.sh)

```bash
# @desc see:https://leetcode.com/problems/transpose-file/description/

# Read from the file file.txt and print its transposed content to stdout.
awk '
{
  for (i=1; i<=NF; i++) {
    if(NR == 1) {
      res[i] = re$i
    } else {
      res[i] = res[i]" "$i
    }
  }
}END {
  for (i=1;i<=NF;i++) {
    print res[i]
  }
}
' file.txt
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #194](https://leetcode.cn/problems/transpose-file/description/) · [LeetCode #194](https://leetcode.com/problems/transpose-file/description/)。
