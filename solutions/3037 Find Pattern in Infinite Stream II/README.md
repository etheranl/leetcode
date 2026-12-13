# [3037. 在无限流中寻找模式 II (Find Pattern in Infinite Stream II) 🔒](https://leetcode.cn/problems/find-pattern-in-infinite-stream-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`交互`、`字符串匹配`、`滑动窗口`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/find-pattern-in-infinite-stream-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-pattern-in-infinite-stream-ii/description/) | 源码：[JavaScript](./3037%20Find%20Pattern%20in%20Infinite%20Stream%20II.js) · [Go](./3037%20Find%20Pattern%20in%20Infinite%20Stream%20II.go) · [Rust](./3037%20Find%20Pattern%20in%20Infinite%20Stream%20II.rs)

## 题目描述

<p>给定一个二进制数组&nbsp;<code>pattern</code>&nbsp;和一个类 <code>InfiniteStream</code>&nbsp;的对象&nbsp;<code>stream</code>&nbsp;表示一个下标从 <strong>0</strong>&nbsp;开始的二进制位无限流。</p>

<p>类&nbsp;<code>InfiniteStream</code>&nbsp;包含下列函数：</p>

<ul>
	<li><code>int next()</code>：从流中读取 <strong>一个</strong>&nbsp;二进制位&nbsp;（是&nbsp;<code>0</code>&nbsp;或&nbsp;<code>1</code>）并返回。</li>
</ul>

<p>返回<em>&nbsp;<strong>第一个使得模式匹配流中读取的二进制位的 </strong>开始下标</em>。例如，如果模式是&nbsp;<code>[1, 0]</code>，第一个匹配是流中的高亮部分&nbsp;<code>[0, <strong><u>1, 0</u></strong>, 1, ...]</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> stream = [1,1,1,0,1,1,1,...], pattern = [0,1]
<strong>输出:</strong> 3
<strong>解释:</strong> 模式 [0,1] 的第一次出现在流中高亮 [1,1,1,<strong><u>0,1</u></strong>,...]，从下标 3 开始。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入:</strong> stream = [0,0,0,0,...], pattern = [0]
<strong>输出:</strong> 0
<strong>解释:</strong> 模式 [0] 的第一次出现在流中高亮 [<strong><u>0</u></strong>,...]，从下标 0 开始。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入:</strong> stream = [1,0,1,1,0,1,1,0,1,...], pattern = [1,1,0,1]
<strong>输出:</strong> 2
<strong>解释:</strong> 模式 [1,1,0,1] 的第一次出现在流中高亮 [1,0,<strong><u>1,1,0,1</u></strong>,...]，从下标 2 开始。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= pattern.length &lt;= 10<sup>4</sup></code></li>
	<li><code>pattern</code>&nbsp;只包含&nbsp;<code>0</code>&nbsp;或&nbsp;<code>1</code>。</li>
	<li><code>stream</code> 只包含&nbsp;<code>0</code>&nbsp;或&nbsp;<code>1</code>。</li>
	<li>生成的输入使模式的开始下标在流的前&nbsp;<code>10<sup>5</sup></code>&nbsp;个二进制位中。</li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 模式长度可达 $10^4$，I 中把模式压进两个 $64$ 位整数的做法不再够用。流仍只能顺序读取。
>
> 这是标准的流上模式匹配：KMP 的失配函数只依赖模式，读入一位后按 $\pi$ 转移即可，不必回退流。
>
> 预处理 $\textit{pattern}$ 的前缀函数，在流上维护当前匹配长度，到达模式长度时返回起点下标。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The pattern may be as long as $10^4$, so packing it into two $64$-bit words as in part I no longer works. The stream is still read-only.
>
> This is ordinary streaming pattern matching: KMP’s failure function depends only on the pattern, so each bit advances the state without rewinding the stream.
>
> We build the prefix function of $\textit{pattern}$ and keep the current match length; when it reaches the pattern length we return the start index.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入无限流 stream 与 pattern"]) --> A["预处理 pattern 的 KMP 前缀函数 pi"]
    A --> B["初始化流下标 i = 0, 匹配长度 j = 0"]
    B --> C["读取一位 b = stream.next()"]
    C --> D["若 j 大于 0 且 b ≠ pattern[j], 按 j = pi[j-1] 回退"]
    D --> E["若 b = pattern[j] 则 j 加 1"]
    E --> F{"j = pattern 长度 m?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回起始下标 i - m + 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3037 Find Pattern in Infinite Stream II.js](./3037%20Find%20Pattern%20in%20Infinite%20Stream%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-pattern-in-infinite-stream-ii/description/
 */

/**
 * Definition for an infinite stream.
 * class InfiniteStream {
 *     @param {number[]} bits
 *     constructor(bits);
 *
 *     @return {number}
 *     next();
 * }
 */
var findPattern = function(stream, pattern) {
  const patternLength = pattern.length;
  const failureFunction = buildFailureFunction(pattern);
  let streamIndex = 0;
  let patternIndex = 0;

  while (true) {
    const streamBit = stream.next();

    while (patternIndex > 0 && pattern[patternIndex] !== streamBit) {
      patternIndex = failureFunction[patternIndex - 1];
    }

    if (pattern[patternIndex] === streamBit) {
      patternIndex++;
    }

    if (patternIndex === patternLength) {
      return streamIndex - patternLength + 1;
    }

    streamIndex++;
  }

  function buildFailureFunction(pattern) {
    const failure = new Array(pattern.length).fill(0);
    let prefixLength = 0;

    for (let suffixEnd = 1; suffixEnd < pattern.length; suffixEnd++) {
      while (prefixLength > 0 && pattern[prefixLength] !== pattern[suffixEnd]) {
        prefixLength = failure[prefixLength - 1];
      }

      if (pattern[prefixLength] === pattern[suffixEnd]) {
        prefixLength++;
      }

      failure[suffixEnd] = prefixLength;
    }

    return failure;
  }
};
```

### Go

> 源码：[3037 Find Pattern in Infinite Stream II.go](./3037%20Find%20Pattern%20in%20Infinite%20Stream%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-pattern-in-infinite-stream-ii/description/

/**
 * Definition for an infinite stream.
 * type InfiniteStream interface {
 *     Next() int
 * }
 */
func findPattern(stream InfiniteStream, pattern []int) int {
	m := len(pattern)
	failure := make([]int, m)
	prefixLen := 0
	for i := 1; i < m; i++ {
		for prefixLen > 0 && pattern[prefixLen] != pattern[i] {
			prefixLen = failure[prefixLen-1]
		}
		if pattern[prefixLen] == pattern[i] {
			prefixLen++
		}
		failure[i] = prefixLen
	}

	patternIdx := 0
	for streamIdx := 0; ; streamIdx++ {
		bit := stream.Next()
		for patternIdx > 0 && pattern[patternIdx] != bit {
			patternIdx = failure[patternIdx-1]
		}
		if pattern[patternIdx] == bit {
			patternIdx++
		}
		if patternIdx == m {
			return streamIdx - m + 1
		}
	}
}
```

### Rust

> 源码：[3037 Find Pattern in Infinite Stream II.rs](./3037%20Find%20Pattern%20in%20Infinite%20Stream%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-pattern-in-infinite-stream-ii/description/

pub struct InfiniteStream;

impl InfiniteStream {
    pub fn next(&mut self) -> i32 {
        0
    }
}

impl Solution {
    pub fn find_pattern(stream: &mut InfiniteStream, pattern: Vec<i32>) -> i32 {
        let m = pattern.len();
        let mut lps = vec![0usize; m];
        let mut len = 0usize;
        for i in 1..m {
            while len > 0 && pattern[i] != pattern[len] {
                len = lps[len - 1];
            }
            if pattern[i] == pattern[len] {
                len += 1;
                lps[i] = len;
            }
        }
        let mut pat_idx = 0usize;
        for stream_idx in 0usize.. {
            let bit = stream.next();
            while pat_idx > 0 && pattern[pat_idx] != bit {
                pat_idx = lps[pat_idx - 1];
            }
            if pattern[pat_idx] == bit {
                pat_idx += 1;
            }
            if pat_idx == m {
                return (stream_idx + 1 - m) as i32;
            }
        }
        unreachable!()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #3037](https://leetcode.cn/problems/find-pattern-in-infinite-stream-ii/description/) · [LeetCode #3037](https://leetcode.com/problems/find-pattern-in-infinite-stream-ii/description/)。
