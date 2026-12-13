# [3110. 字符串的分数 (Score of a String)](https://leetcode.cn/problems/score-of-a-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/score-of-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/score-of-a-string/description/) | 源码：[JavaScript](./3110%20Score%20of%20a%20String.js) · [Go](./3110%20Score%20of%20a%20String.go) · [Rust](./3110%20Score%20of%20a%20String.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;。一个字符串的&nbsp;<strong>分数</strong>&nbsp;定义为相邻字符 <strong>ASCII</strong>&nbsp;码差值绝对值的和。</p>

<p>请你返回 <code>s</code>&nbsp;的 <strong>分数</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "hello"</span></p>

<p><span class="example-io"><b>输出：</b>13</span></p>

<p><strong>解释：</strong></p>

<p><code>s</code>&nbsp;中字符的 <strong>ASCII </strong>码分别为：<code>'h' = 104</code>&nbsp;，<code>'e' = 101</code>&nbsp;，<code>'l' = 108</code>&nbsp;，<code>'o' = 111</code>&nbsp;。所以&nbsp;<code>s</code>&nbsp;的分数为&nbsp;<code>|104 - 101| + |101 - 108| + |108 - 108| + |108 - 111| = 3 + 7 + 0 + 3 = 13</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "zaz"</span></p>

<p><span class="example-io"><b>输出：</b>50</span></p>

<p><strong>解释：</strong></p>

<p><code>s</code>&nbsp;中字符的 <strong>ASCII&nbsp;</strong>码分别为：<code>'z' = 122</code>&nbsp;，<code>'a' = 97</code>&nbsp;。所以&nbsp;<code>s</code>&nbsp;的分数为&nbsp;<code>|122 - 97| + |97 - 122| = 25 + 25 = 50</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 分数定义为相邻字符 ASCII 差的绝对值之和，定义本身已是一遍线性扫描。
>
> $n$ 的规模下无需预处理或分段。相邻对互不依赖，直接累加即可。
>
> 因此对 $s$ 的相邻字符取 `ord` 后求绝对差并求和。时间和额外空间均为线性与常数。

我们直接遍历字符串 $s$，计算相邻字符的 ASCII 码差值的绝对值之和即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The score is the sum of absolute ASCII differences of adjacent characters, which is already a single linear scan.
>
> No preprocessing is needed at the given length. Adjacent pairs are independent.
>
> Map $s$ to code points, take absolute differences of neighbors, and sum them. Time is linear and extra space is constant.

We directly traverse the string $s$, calculating the sum of the absolute differences of the ASCII codes of adjacent characters.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化分数 ans = 0"]
    A --> B["从 i = 1 遍历至末尾"]
    B --> C["累加相邻字符 ASCII 差值绝对值"]
    C --> D{"遍历结束?"}
    D -->|"否"| B
    D -->|"是"| Z(["返回总分 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3110 Score of a String.js](./3110%20Score%20of%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/score-of-a-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function scoreOfString(s) {
    let ans = 0;
    for(let i = 1; i < s.length; ++i){
        ans += Math.abs(s.charCodeAt(i) - s.charCodeAt(i - 1));
    }
    return ans;
}
```

### Go

> 源码：[3110 Score of a String.go](./3110%20Score%20of%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/score-of-a-string/description/

func scoreOfString(s string) (ans int) {
	for i := 1; i < len(s); i++ {
		ans += abs(int(s[i-1]) - int(s[i]))
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3110 Score of a String.rs](./3110%20Score%20of%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/score-of-a-string/description/

impl Solution {
    pub fn score_of_string(s: String) -> i32 {
        s.as_bytes()
            .windows(2)
            .map(|w| (w[0] as i32 - w[1] as i32).abs())
            .sum()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3110](https://leetcode.cn/problems/score-of-a-string/description/) · [LeetCode #3110](https://leetcode.com/problems/score-of-a-string/description/)。
