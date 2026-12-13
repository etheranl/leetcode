# [2468. 根据限制分割消息 (Split Message Based on Limit)](https://leetcode.cn/problems/split-message-based-on-limit/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/split-message-based-on-limit/description/) · [LeetCode 英文题面](https://leetcode.com/problems/split-message-based-on-limit/description/) | 源码：[JavaScript](./2468%20Split%20Message%20Based%20on%20Limit.js) · [Go](./2468%20Split%20Message%20Based%20on%20Limit.go) · [Rust](./2468%20Split%20Message%20Based%20on%20Limit.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>message</code>&nbsp;和一个正整数&nbsp;<code>limit</code>&nbsp;。</p>

<p>你需要根据 <code>limit</code>&nbsp;将&nbsp;<code>message</code> <strong>分割</strong>&nbsp;成一个或多个 <strong>部分</strong>&nbsp;。每个部分的结尾都是&nbsp;<code>"&lt;a/b&gt;"</code>&nbsp;，其中&nbsp;<code>"b"</code>&nbsp;用分割出来的总数 <b>替换</b>，&nbsp;<code>"a"</code>&nbsp;用当前部分所在的编号 <strong>替换</strong>&nbsp;，编号从&nbsp;<code>1</code>&nbsp;到&nbsp;<code>b</code>&nbsp;依次编号。除此以外，除了最后一部分长度 <strong>小于等于</strong>&nbsp;<code>limit</code>&nbsp;以外，其他每一部分（包括结尾部分）的长度都应该&nbsp;<strong>等于</strong>&nbsp;<code>limit</code>&nbsp;。</p>

<p>你需要确保分割后的结果数组，删掉每部分的结尾并<strong>&nbsp;按顺序&nbsp;</strong>连起来后，能够得到&nbsp;<code>message</code>&nbsp;。同时，结果数组越短越好。</p>

<p>请你返回<em>&nbsp;</em><code>message</code>&nbsp; 分割后得到的结果数组。如果无法按要求分割&nbsp;<code>message</code>&nbsp;，返回一个空数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>message = "this is really a very awesome message", limit = 9
<b>输出：</b>["thi&lt;1/14&gt;","s i&lt;2/14&gt;","s r&lt;3/14&gt;","eal&lt;4/14&gt;","ly &lt;5/14&gt;","a v&lt;6/14&gt;","ery&lt;7/14&gt;"," aw&lt;8/14&gt;","eso&lt;9/14&gt;","me&lt;10/14&gt;"," m&lt;11/14&gt;","es&lt;12/14&gt;","sa&lt;13/14&gt;","ge&lt;14/14&gt;"]
<strong>解释：</strong>
前面 9 个部分分别从 message 中得到 3 个字符。
接下来的 5 个部分分别从 message 中得到 2 个字符。
这个例子中，包含最后一个部分在内，每个部分的长度都为 9 。
可以证明没有办法分割成少于 14 个部分。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>message = "short message", limit = 15
<b>输出：</b>["short mess&lt;1/2&gt;","age&lt;2/2&gt;"]
<strong>解释：</strong>
在给定限制下，字符串可以分成两个部分：
- 第一个部分包含 10 个字符，长度为 15 。
- 第二个部分包含 3 个字符，长度为 8 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= message.length &lt;= 10<sup>4</sup></code></li>
	<li><code>message</code>&nbsp;只包含小写英文字母和&nbsp;<code>' '</code>&nbsp;。</li>
	<li><code>1 &lt;= limit &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举分段数量 + 模拟

> **思考**
>
> 每段带后缀 $<j/k>$，总长度上限 $\textit{limit}$。 $n \le 10^4$，从 $k=1$ 枚举段数：所有下标数字、总段数字与三个符号的长度可 $O(1)$ 累加。剩余容量 $\ge n$ 时按 $\textit{limit}$ 切正文并接上后缀。

我们设字符串 `message` 的长度为 $n$，分段数量为 $k$。

根据题意，如果 $k \gt n$，表示我们可以将字符串划分成超过 $n$ 段，由于字符串长度仅为 $n$，若划分成超过 $n$ 段必然导致有部分段的长度为 $0$，可以删去。因此，我们只需要将 $k$ 的取值范围限制在 $[1,.. n]$ 即可。

从小到大枚举分段数量 $k$，记所有分段中 $a$ 段的长度为 $sa$，所有分段中 $b$ 段的长度为 $sb$，所有分段中符号（包括尖括号和斜杠）的长度为 $sc$。

那么 $sa$ 的值为 ${\textstyle \sum_{j=1}^{k}} \textit{len}(s_j)$，可以直接通过前缀和求出；而 $sb$ 的值为 $\textit{len}(\textit{str}(k)) \times k$；另外 $sc$ 的值为 $3 \times k$。

因此，所有分段剩余可填充的字符数为 $\textit{limit}\times k - (sa + sb + sc)$，如果该值大于等于 $n$ 则说明可以将字符串划分成 $k$ 段，直接构造答案返回即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $\textit{message}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumerate the Number of Segments + Simulation

> **Thinking**
>
> Each part carries a $<j/k>$ suffix inside a length cap $\textit{limit}$. With $n\le 10^4$, try $k=1,2,\ldots$: the digit lengths of indices and of $k$, plus three symbols per part, accumulate in $O(1)$. When leftover capacity is at least $n$, slice the message and append the tails.

We denote the length of the string `message` as $n$, and the number of segments as $k$.

According to the problem, if $k > n$, it means that we can divide the string into more than $n$ segments. Since the length of the string is only $n$, dividing it into more than $n$ segments will inevitably lead to some segments with a length of $0$, which can be deleted. Therefore, we only need to limit the range of $k$ to $[1,.. n]$.

We enumerate the number of segments $k$ from small to large. Let the length of $a$ segments in all segments be $sa$, the length of $b$ segments in all segments be $sb$, and the length of all symbols (including angle brackets and slashes) in all segments be $sc$.

Then the value of $sa$ is ${\textstyle \sum_{j=1}^{k}} \textit{len}(s_j)$, which can be directly obtained through the prefix sum; the value of $sb$ is $\textit{len}(\textit{str}(k)) \times k$; and the value of $sc$ is $3 \times k$.

Therefore, the number of characters that can be filled in all segments is $\textit{limit}\times k - (sa + sb + sc)$. If this value is greater than or equal to $n$, it means that the string can be divided into $k$ segments, and we can directly construct the answer and return it.

The time complexity is $O(n \log n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $\textit{message}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 message 与 limit"]) --> A["从段数 parts = 1 枚举至 n 并累计下标位数"]
    A --> B["计算每段后缀与下标占用的总长度"]
    B --> C{"总剩余正文容量 ≥ n?"}
    C -->|"否"| A
    C -->|"是"| D["按当前 parts 确定合法，退出枚举"]
    D --> E["按 limit 减去后缀长度逐段切分 message"]
    E --> F["为每段拼接固定格式后缀"]
    F --> Z(["返回分段结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2468 Split Message Based on Limit.js](./2468%20Split%20Message%20Based%20on%20Limit.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/split-message-based-on-limit/description/
 */

/**
 * @param {string} message
 * @param {number} limit
 * @return {string[]}
 */
var splitMessage = function(message, limit) {
  const n = message.length;
  let digitSum = 0;

  for (let parts = 1; parts <= n; parts++) {
    digitSum += String(parts).length;
    const indexLength = String(parts).length * parts;
    const formatLength = 3 * parts;

    if (limit * parts - (digitSum + indexLength + formatLength) >= n) {
      const result = [];
      let index = 0;

      for (let i = 1; i <= parts; i++) {
        const suffix = `<${i}/${parts}>`;
        const chars = limit - suffix.length;
        result.push(message.slice(index, index + chars) + suffix);
        index += chars;
      }

      return result;
    }
  }

  return [];
};
```

### Go

> 源码：[2468 Split Message Based on Limit.go](./2468%20Split%20Message%20Based%20on%20Limit.go)

```go
// @desc see:https://leetcode.com/problems/split-message-based-on-limit/description/

func splitMessage(message string, limit int) (ans []string) {
	n := len(message)
	sa := 0
	for k := 1; k <= n; k++ {
		lk := len(strconv.Itoa(k))
		sa += lk
		sb := lk * k
		sc := 3 * k
		if limit*k-(sa+sb+sc) >= n {
			i := 0
			for j := 1; j <= k; j++ {
				tail := "<" + strconv.Itoa(j) + "/" + strconv.Itoa(k) + ">"
				t := message[i:min(i+limit-len(tail), n)] + tail
				ans = append(ans, t)
				i += limit - len(tail)
			}
			break
		}
	}
	return
}
```

### Rust

> 源码：[2468 Split Message Based on Limit.rs](./2468%20Split%20Message%20Based%20on%20Limit.rs)

```rust
// @desc see:https://leetcode.com/problems/split-message-based-on-limit/description/

impl Solution {
    pub fn split_message(message: String, limit: i32) -> Vec<String> {
        vec![]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2468](https://leetcode.cn/problems/split-message-based-on-limit/description/) · [LeetCode #2468](https://leetcode.com/problems/split-message-based-on-limit/description/)。
