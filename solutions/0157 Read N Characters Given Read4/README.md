# [157. 用 Read4 读取 N 个字符 (Read N Characters Given Read4) 🔒](https://leetcode.cn/problems/read-n-characters-given-read4/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`交互`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/read-n-characters-given-read4/description/) · [LeetCode 英文题面](https://leetcode.com/problems/read-n-characters-given-read4/description/) · [源码文件](./157%20Read%20N%20Characters%20Given%20Read4.js)

## 题目描述

<p>给你一个文件，并且该文件只能通过给定的&nbsp;<code>read4</code>&nbsp;方法来读取，请实现一个方法使其能够读取 n 个字符。</p>

<p><strong>read4 方法：</strong></p>

<p>API&nbsp;<code>read4</code>&nbsp;可以从文件中读取 4 个连续的字符，并且将它们写入缓存数组&nbsp;<code>buf</code>&nbsp;中。</p>

<p>返回值为实际读取的字符个数。</p>

<p>注意&nbsp;<code>read4()</code> 自身拥有文件指针，很类似于 C 语言中的 <code>FILE *fp</code> 。</p>

<p><strong>read4 的定义：</strong></p>

<pre>参数类型: char[] buf4
返回类型: int

注意: buf4[] 是目标缓存区不是源缓存区，read4 的返回结果将会复制到 buf4[] 当中。
</pre>

<p>下列是一些使用 <code>read4</code> 的例子：</p>

<p><img style="width: 600px;"></p>

<pre><code>File file(&quot;abcde&quot;); // 文件名为 &quot;abcde&quot;， 初始文件指针 (fp) 指向 &#39;a&#39; 
char[] buf4 = new char[4]; // 创建一个缓存区使其能容纳足够的字符
read4(buf4); // read4 返回 4。现在 buf4 = &quot;abcd&quot;，fp 指向 &#39;e&#39;
read4(buf4); // read4 返回 1。现在 buf4 = &quot;e&quot;，fp 指向文件末尾
read4(buf4); // read4 返回 0。现在 buf = &quot;&quot;，fp 指向文件末尾</code></pre>

<p><strong>read 方法：</strong></p>

<p>通过使用 <code>read4</code> 方法，实现&nbsp;<code>read</code> 方法。该方法可以从文件中读取 n 个字符并将其存储到缓存数组&nbsp;<code>buf</code> 中。您&nbsp;<strong>不能&nbsp;</strong>直接操作文件。</p>

<p>返回值为实际读取的字符。</p>

<p><strong>read&nbsp;的定义：</strong></p>

<pre>参数类型:   char[] buf, int n
返回类型:   int

注意: buf[] 是目标缓存区不是源缓存区，你需要将结果写入 buf[] 中。
</pre>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入： </strong>file = &quot;abc&quot;, n = 4
<strong>输出： </strong>3
<strong>解释：</strong> 当执行你的 read 方法后，buf 需要包含 &quot;abc&quot;。 文件一共 3 个字符，因此返回 3。 注意 &quot;abc&quot; 是文件的内容，不是 buf 的内容，buf 是你需要写入结果的目标缓存区。 </pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入： </strong>file = &quot;abcde&quot;, n = 5
<strong>输出： </strong>5
<strong>解释： </strong>当执行你的 read 方法后，buf 需要包含 &quot;abcde&quot;。文件共 5 个字符，因此返回 5。
</pre>

<p><strong>示例 3:</strong></p>

<pre><strong>输入： </strong>file = &quot;abcdABCD1234&quot;, n = 12
<strong>输出： </strong>12
<strong>解释： </strong>当执行你的 read 方法后，buf 需要包含 &quot;abcdABCD1234&quot;。文件一共 12 个字符，因此返回 12。
</pre>

<p><strong>示例 4:</strong></p>

<pre><strong>输入： </strong>file = &quot;leetcode&quot;, n = 5
<strong>输出： </strong>5
<strong>解释：</strong> 当执行你的 read 方法后，buf 需要包含 &quot;leetc&quot;。文件中一共 5 个字符，因此返回 5。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>你 <strong>不能</strong> 直接操作该文件，文件只能通过 <code>read4</code> 获取而 <strong>不能</strong> 通过 <code>read</code>。</li>
	<li><code>read</code>&nbsp; 函数只在每个测试用例调用一次。</li>
	<li>你可以假定目标缓存数组&nbsp;<code>buf</code> 保证有足够的空间存下 n 个字符。&nbsp;</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 只能通过 $\textit{read4}$ 读文件，且本题 $\textit{read}$ 只调用一次。需要的字符数可能不是 $4$ 的倍数，最后一次还可能不足 $4$ 个。循环调用 $\textit{read4}$ 写入临时缓冲，再拷到目标，凑满 $n$ 或读到文件末尾即停。

直接模拟读取文件的过程，每次读取 4 个字符，然后将读取的字符存入缓存数组中，直到读取的字符数目达到 n 或者文件读取完毕。

时间复杂度 $O(n)$。其中 $n$ 为要读取的字符数目。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The file is only reachable via $\textit{read4}$, and $\textit{read}$ is invoked once. $n$ need not be a multiple of $4$, and the last call may return fewer. Loop $\textit{read4}$ into a scratch buffer, copy into the destination, and stop at $n$ or EOF.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标缓冲 buf 与数量 n"]) --> A["初始化已读数 total = 0, 建 4 字节缓存"]
    A --> B{"total 小于 n?"}
    B -->|"否"| Z(["返回实际读取长度 total"])
    B -->|"是"| C["调用 read4 读入最多 4 个字符到缓存"]
    C --> D{"read4 返回长度为 0?"}
    D -->|"是"| Z
    D -->|"否"| E["将 min(count, n - total) 字符拷入 buf 并累加 total"]
    E --> B
```

## 代码实现 / Implementation

> 源码：[157 Read N Characters Given Read4.js](./157%20Read%20N%20Characters%20Given%20Read4.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/read-n-characters-given-read4/description/
 */

/**
 * @param {function} read4()
 * @return {function}
 */
var solution = function(read4) {
  let cache = [];
  let cacheIndex = 0;
  let cacheSize = 0;

  /**
    * @param {character[]} buf Destination buffer
    * @param {number} n Number of characters to read
    * @return {number} The number of actual characters read
    */
  return function(buf, n) {
    let charsRead = 0;

    while (charsRead < n) {
      if (cacheIndex >= cacheSize) {
        cache = new Array(4);
        cacheSize = read4(cache);
        cacheIndex = 0;
        if (cacheSize === 0) break;
      }

      buf[charsRead++] = cache[cacheIndex++];
    }

    return charsRead;
  };
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #157](https://leetcode.cn/problems/read-n-characters-given-read4/description/) · [LeetCode #157](https://leetcode.com/problems/read-n-characters-given-read4/description/)。
