# [1556. 千位分隔数 (Thousand Separator)](https://leetcode.cn/problems/thousand-separator/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/thousand-separator/description/) · [LeetCode 英文题面](https://leetcode.com/problems/thousand-separator/description/) · [源码文件](./1556%20Thousand%20Separator.js)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>，请你每隔三位添加点（即 &quot;.&quot; 符号）作为千位分隔符，并将结果以字符串格式返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 987
<strong>输出：</strong>&quot;987&quot;
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 1234
<strong>输出：</strong>&quot;1.234&quot;
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>n = 123456789
<strong>输出：</strong>&quot;123.456.789&quot;
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>n = 0
<strong>输出：</strong>&quot;0&quot;
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= n &lt; 2^31</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 从低位每三位插入一个点作为千分位。整数转字符串后再切分需要处理长度为 $3$ 的倍数等边界，从低位取余更直接。
>
> 反复 $n\bmod 10$ 取出个位并计数，每满三位且仍有更高位时追加点号，最后反转字符序列。循环次数为位数，即 $O(\log n)$。

直接按照题目要求模拟即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(1)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Insert a dot every three digits from the right. Converting to a string first requires extra care when the length is a multiple of three; peeling remainders from the low end is simpler.
>
> Repeatedly take $n\bmod 10$ and count digits; after every third digit, if a higher place remains, append a dot. Reverse the collected characters at the end. The loop runs once per digit, $O(\log n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 n"]) --> A["将 n 转为字符数字序列，初始化结果数组"]
    A --> B{"序列非空?"}
    B -->|"是"| C["从尾部截取至多 3 位放到结果前端"]
    C --> D["若序列仍非空则在前端追加点号 '.'"]
    D --> B
    B -->|"否"| Z(["拼接结果并返回字符串"])
```

## 代码实现 / Implementation

> 源码：[1556 Thousand Separator.js](./1556%20Thousand%20Separator.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/thousand-separator/description/
 */

/**
 * @param {number} n
 * @return {string}
 */
var thousandSeparator = function(n) {
  const digits = n.toString().split('');
  const result = [];

  while (digits.length > 0) {
    const group = digits.splice(-3).join('');
    result.unshift(group);
    if (digits.length > 0) {
      result.unshift('.');
    }
  }

  return result.join('');
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1556](https://leetcode.cn/problems/thousand-separator/description/) · [LeetCode #1556](https://leetcode.com/problems/thousand-separator/description/)。
