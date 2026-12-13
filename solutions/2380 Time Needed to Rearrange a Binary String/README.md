# [2380. 二进制字符串重新安排顺序需要的时间 (Time Needed to Rearrange a Binary String)](https://leetcode.cn/problems/time-needed-to-rearrange-a-binary-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/time-needed-to-rearrange-a-binary-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/time-needed-to-rearrange-a-binary-string/description/) | 源码：[JavaScript](./2380%20Time%20Needed%20to%20Rearrange%20a%20Binary%20String.js) · [Go](./2380%20Time%20Needed%20to%20Rearrange%20a%20Binary%20String.go) · [Rust](./2380%20Time%20Needed%20to%20Rearrange%20a%20Binary%20String.rs)

## 题目描述

<p>给你一个二进制字符串&nbsp;<code>s</code>&nbsp;。</p>

<p>在一秒之中，<strong>所有</strong>&nbsp;子字符串&nbsp;<code>"01"</code> <strong>同时</strong>&nbsp;被替换成&nbsp;<code>"10"</code>&nbsp;。这个过程持续进行到没有&nbsp;<code>"01"</code>&nbsp;存在。</p>

<p>请你返回完成这个过程所需要的秒数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>s = "0110101"
<b>输出：</b>4
<b>解释：</b>
一秒后，s 变成 "1011010" 。
再过 1 秒后，s 变成 "1101100" 。
第三秒过后，s 变成 "1110100" 。
第四秒后，s 变成 "1111000" 。
此时没有 "01" 存在，整个过程花费 4 秒。
所以我们返回 4 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>s = "11100"
<b>输出：</b>0
<strong>解释：</strong>
s 中没有 "01" 存在，整个过程花费 0 秒。
所以我们返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 1000</code></li>
	<li><code>s[i]</code>&nbsp;要么是&nbsp;<code>'0'</code>&nbsp;，要么是&nbsp;<code>'1'</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<p>你能以 O(n) 的时间复杂度解决这个问题吗？</p>

## 解题思路（中文）

### 方法一：暴力模拟

> **思考**
>
> 每秒把所有 $01$ 同时变成 $10$。 $n \le 1000$，最多 $n$ 轮，直接替换模拟可以通过。
>
> 循环执行 $\textit{replace}(01,10)$ 直至不再出现，轮数即答案。

由于本题数据范围不大，所以可以暴力模拟，每一轮将字符串中所有 “01” 替换为 “10”，统计轮次作为答案。

时间复杂度 $O(n^2)$。每一轮时间复杂度 $O(n)$，最多进行 $n$ 轮操作。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each second every $01$ becomes $10$ at once. $n \le 1000$ and at most $n$ rounds, so repeated replacement passes.
>
> Loop $\textit{replace}(01,10)$ until none remain; the iteration count is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制字符串 s"]) --> A["初始化秒数 result = 0"]
    A --> B{"串中是否仍包含子串 01?"}
    B -->|"否"| Z(["返回总耗时 result"])
    B -->|"是"| C["从左到右扫描相邻位, 将所有互不重叠的 01 换为 10"]
    C --> D["轮数 result 加 1"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2380 Time Needed to Rearrange a Binary String.js](./2380%20Time%20Needed%20to%20Rearrange%20a%20Binary%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/time-needed-to-rearrange-a-binary-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var secondsToRemoveOccurrences = function(s) {
  const binary = s.split('');
  let result = 0;

  while (binary.join('').includes('01')) {
    for (let i = 0; i < binary.length - 1; i++) {
      if (binary[i] === '0' && binary[i + 1] === '1') {
        binary[i] = '1';
        binary[i + 1] = '0';
        i++;
      }
    }
    result++;
  }

  return result;
};
```

### Go

> 源码：[2380 Time Needed to Rearrange a Binary String.go](./2380%20Time%20Needed%20to%20Rearrange%20a%20Binary%20String.go)

```go
// @desc see:https://leetcode.com/problems/time-needed-to-rearrange-a-binary-string/description/

func secondsToRemoveOccurrences(s string) int {
	cs := []byte(s)
	ans := 0
	find := true
	for find {
		find = false
		for i := 0; i < len(cs)-1; i++ {
			if cs[i] == '0' && cs[i+1] == '1' {
				cs[i], cs[i+1] = cs[i+1], cs[i]
				i++
				find = true
			}
		}
		if find {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[2380 Time Needed to Rearrange a Binary String.rs](./2380%20Time%20Needed%20to%20Rearrange%20a%20Binary%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/time-needed-to-rearrange-a-binary-string/description/

impl Solution {
    pub fn seconds_to_remove_occurrences(s: String) -> i32 {
        let mut zeroes = 0;
        let mut cost = 0_u16;

        s.bytes().skip_while(|&c| c == b'1').for_each(|c| {
            if c == b'0' {
                zeroes += 1;
            } else {
                cost = zeroes.max(cost + 1);
            }
        });

        i32::from(cost)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2380](https://leetcode.cn/problems/time-needed-to-rearrange-a-binary-string/description/) · [LeetCode #2380](https://leetcode.com/problems/time-needed-to-rearrange-a-binary-string/description/)。
