# [3023. 在无限流中寻找模式 I (Find Pattern in Infinite Stream I) 🔒](https://leetcode.cn/problems/find-pattern-in-infinite-stream-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`交互`、`字符串匹配`、`滑动窗口`、`哈希函数`、`滚动哈希`
>
> [力扣中文题面](https://leetcode.cn/problems/find-pattern-in-infinite-stream-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-pattern-in-infinite-stream-i/description/) | 源码：[JavaScript](./3023%20Find%20Pattern%20in%20Infinite%20Stream%20I.js) · [Go](./3023%20Find%20Pattern%20in%20Infinite%20Stream%20I.go) · [Rust](./3023%20Find%20Pattern%20in%20Infinite%20Stream%20I.rs)

## 题目描述

<p>给定一个二进制数组&nbsp;<code>pattern</code>&nbsp;和一个类 <code>InfiniteStream</code>&nbsp;的对象&nbsp;<code>stream</code>&nbsp;表示一个下标从 <strong>0</strong>&nbsp;开始的二进制位无限流。</p>

<p>类&nbsp;<code>InfiniteStream</code>&nbsp;包含下列函数：</p>

<ul>
	<li><code>int next()</code>：从流中读取 <strong>一个</strong>&nbsp;二进制位&nbsp;（是&nbsp;<code>0</code>&nbsp;或&nbsp;<code>1</code>）并返回。</li>
</ul>

<p>返回<em>&nbsp;<strong>第一个使得模式匹配流中读取的二进制位的 </strong>开始下标</em>。例如，如果模式是&nbsp;<code>[1, 0]</code>，第一个匹配是流中的高亮部分&nbsp;<code>[0, <strong><u>1, 0</u></strong>, 1, ...]</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入:</strong> stream = [1,1,1,0,1,1,1,...], pattern = [0,1]
<strong>输出:</strong> 3
<strong>解释:</strong> 模式 [0,1] 的第一次出现在流中高亮 [1,1,1,<strong><u>0,1</u></strong>,...]，从下标 3 开始。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入:</strong> stream = [0,0,0,0,...], pattern = [0]
<strong>输出:</strong> 0
<strong>解释:</strong> 模式 [0] 的第一次出现在流中高亮 [<strong><u>0</u></strong>,...]，从下标 0 开始。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入:</strong> stream = [1,0,1,1,0,1,1,0,1,...], pattern = [1,1,0,1]
<strong>输出:</strong> 2
<strong>解释:</strong> 模式 [1,1,0,1] 的第一次出现在流中高亮 [1,0,<strong><u>1,1,0,1</u></strong>,...]，从下标 2 开始。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= pattern.length &lt;= 100</code></li>
	<li><code>pattern</code>&nbsp;只包含&nbsp;<code>0</code>&nbsp;或&nbsp;<code>1</code>。</li>
	<li><code>stream</code> 只包含&nbsp;<code>0</code>&nbsp;或&nbsp;<code>1</code>。</li>
	<li>生成的输入使模式的开始下标在流的前&nbsp;<code>10<sup>5</sup></code>&nbsp;个二进制位中。</li>
</ul>

## 解题思路（中文）

### 方法一：位运算 + 滑动窗口

> **思考**
>
> 模式长度不超过 $100$，流可能很长，不能先读完再匹配。朴素对每个起点比较最坏可达 $10^7$ 次比较。
>
> 长度不超过 $100$，可把模式拆成两段，各压进一个 $64$ 位整数。流上维护同样长度的滑动位窗。
>
> 每次读入一位，右半溢出的那一位送入左半。窗口长度够了之后比较两个整数是否同时相等。

我们注意到，数组 $\textit{pattern}$ 的长度不超过 $100$，因此，我们可以用两个 $64$ 位的整数 $a$ 和 $b$ 来表示 $\textit{pattern}$ 左右两半的二进制数。

接下来，我们遍历数据流，同样维护两个 $64$ 位的整数 $x$ 和 $y$ 表示当前 $\textit{pattern}$ 长度的窗口的二进制数。如果当前达到了窗口的长度，我们比较 $a$ 和 $x$ 是否相等，以及 $b$ 和 $y$ 是否相等，如果是，我们返回当前数据流的索引即可。

时间复杂度 $O(n + m)$，空间复杂度 $O(1)$。其中 $n$ 和 $m$ 分别是数据流和 $\textit{pattern}$ 的元素个数。

## Solution Explanation (English)

### Solution 1: Bit Manipulation + Sliding Window

> **Thinking**
>
> The pattern has length at most $100$ and the stream is unbounded, so we cannot buffer everything. A naive compare at every start can do about $10^7$ comparisons.
>
> Length $100$ fits in two $64$-bit integers. The stream keeps a sliding window of the same width.
>
> Each new bit shifts the right half; the overflow bit enters the left half. Once the window is full we compare both integers.

We notice that the length of the array $\textit{pattern}$ does not exceed $100$, therefore, we can use two $64$-bit integers $a$ and $b$ to represent the binary numbers of the left and right halves of $\textit{pattern}$.

Next, we traverse the data stream, also maintaining two $64$-bit integers $x$ and $y$ to represent the binary numbers of the current window of the length of $\textit{pattern}$. If the current length reaches the window length, we compare whether $a$ and $x$ are equal, and whether $b$ and $y$ are equal. If they are, we return the index of the current data stream.

The time complexity is $O(n + m)$, and the space complexity is $O(1)$, where $n$ and $m$ are the number of elements in the data stream and $\textit{pattern}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入无限流 stream 与模式 pattern"]) --> A["将 pattern 拆两段压入两个 64 位整数 p1, p2"]
    A --> B["初始化流滑窗高位 w1, 低位 w2 与读入计数"]
    B --> C["从 stream.next 读取一位并推入 w2"]
    C --> D["将 w2 溢出位送入 w1 并按模式长度掩码截断"]
    D --> E{"已读位数 ≥ 模式长度且 w1=p1, w2=p2?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回当前起始下标"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3023 Find Pattern in Infinite Stream I.js](./3023%20Find%20Pattern%20in%20Infinite%20Stream%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-pattern-in-infinite-stream-i/description/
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
  const buffer = [];
  let currentIndex = 0;

  while (buffer.length < patternLength) {
    buffer.push(stream.next());
  }

  while (true) {
    if (isPatternMatch(buffer, pattern)) {
      return currentIndex;
    }

    buffer.shift();
    buffer.push(stream.next());
    currentIndex++;
  }

  function isPatternMatch(buffer, pattern) {
    for (let i = 0; i < pattern.length; i++) {
      if (buffer[i] !== pattern[i]) {
        return false;
      }
    }
    return true;
  }
};
```

### Go

> 源码：[3023 Find Pattern in Infinite Stream I.go](./3023%20Find%20Pattern%20in%20Infinite%20Stream%20I.go)

```go
// @desc see:https://leetcode.com/problems/find-pattern-in-infinite-stream-i/description/

/**
 * Definition for an infinite stream.
 * type InfiniteStream interface {
 *     Next() int
 * }
 */
 func findPattern(stream InfiniteStream, pattern []int) int {
	a, b := 0, 0
	m := len(pattern)
	half := m >> 1
	mask1 := (1 << half) - 1
	mask2 := (1 << (m - half)) - 1
	for i := 0; i < half; i++ {
		a |= pattern[i] << (half - 1 - i)
	}
	for i := half; i < m; i++ {
		b |= pattern[i] << (m - 1 - i)
	}
	x, y := 0, 0
	for i := 1; ; i++ {
		v := stream.Next()
		y = y<<1 | v
		v = (y >> (m - half)) & 1
		y &= mask2
		x = x<<1 | v
		x &= mask1
		if i >= m && a == x && b == y {
			return i - m
		}
	}
}
```

### Rust

> 源码：[3023 Find Pattern in Infinite Stream I.rs](./3023%20Find%20Pattern%20in%20Infinite%20Stream%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/find-pattern-in-infinite-stream-i/description/

pub struct InfiniteStream;

impl InfiniteStream {
    pub fn next(&mut self) -> i32 {
        0
    }
}

impl Solution {
    pub fn find_pattern(stream: &mut InfiniteStream, pattern: Vec<i32>) -> i32 {
        let m = pattern.len();
        let half = m >> 1;
        let mask1 = (1u64 << half) - 1;
        let mask2 = (1u64 << (m - half)) - 1;
        let mut a = 0u64;
        let mut b = 0u64;
        for i in 0..half {
            a |= (pattern[i] as u64) << (half - 1 - i);
        }
        for i in half..m {
            b |= (pattern[i] as u64) << (m - 1 - i);
        }
        let mut x = 0u64;
        let mut y = 0u64;
        for i in 1usize.. {
            let v = stream.next() as u64;
            y = (y << 1) | v;
            let carry = (y >> (m - half)) & 1;
            y &= mask2;
            x = ((x << 1) | carry) & mask1;
            if i >= m && a == x && b == y {
                return (i - m) as i32;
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
- 题目来源：[力扣中文 #3023](https://leetcode.cn/problems/find-pattern-in-infinite-stream-i/description/) · [LeetCode #3023](https://leetcode.com/problems/find-pattern-in-infinite-stream-i/description/)。
