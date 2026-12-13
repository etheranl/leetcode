# [3442. 奇偶频次间的最大差值 I (Maximum Difference Between Even and Odd Frequency I)](https://leetcode.cn/problems/maximum-difference-between-even-and-odd-frequency-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-difference-between-even-and-odd-frequency-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-i/description/) | 源码：[JavaScript](./3442%20Maximum%20Difference%20Between%20Even%20and%20Odd%20Frequency%20I.js) · [Go](./3442%20Maximum%20Difference%20Between%20Even%20and%20Odd%20Frequency%20I.go) · [Rust](./3442%20Maximum%20Difference%20Between%20Even%20and%20Odd%20Frequency%20I.rs)

## 题目描述

<p>给你一个由小写英文字母组成的字符串&nbsp;<code>s</code>。</p>

<p>请你找出字符串中两个字符&nbsp;<code>a<sub>1</sub></code>&nbsp;和&nbsp;<code>a<sub>2</sub></code> 的出现频次之间的 <strong>最大</strong> 差值 <code>diff = freq(a<sub>1</sub>)&nbsp;- freq(a<sub>2</sub>)</code>，这两个字符需要满足：</p>

<ul>
	<li><code>a<sub>1</sub></code>&nbsp;在字符串中出现 <strong>奇数次</strong> 。</li>
	<li><code>a<sub>2</sub></code>&nbsp;在字符串中出现 <strong>偶数次</strong>&nbsp;。</li>
</ul>

<p>返回 <strong>最大</strong> 差值。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "aaaaabbc"</span></p>

<p><b>输出：</b>3</p>

<p><b>解释：</b></p>

<ul>
	<li>字符&nbsp;<code>'a'</code>&nbsp;出现 <strong>奇数次</strong>&nbsp;，次数为&nbsp;<code><font face="monospace">5</font></code><font face="monospace"> ；字符</font>&nbsp;<code>'b'</code>&nbsp;出现 <strong>偶数次</strong> ，次数为&nbsp;<code><font face="monospace">2</font></code>&nbsp;。</li>
	<li>最大差值为&nbsp;<code>5 - 2 = 3</code>&nbsp;。</li>
</ul>
</div>

<p><b>示例 2：</b></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "abcabcab"</span></p>

<p><b>输出：</b>1</p>

<p><b>解释：</b></p>

<ul>
	<li>字符&nbsp;<code>'a'</code>&nbsp;出现 <strong>奇数次</strong>&nbsp;，次数为&nbsp;<code><font face="monospace">3</font></code><font face="monospace"> ；字符</font>&nbsp;<code>'c'</code>&nbsp;出现 <strong>偶数次</strong>&nbsp;，次数为&nbsp;<font face="monospace">2 。</font></li>
	<li>最大差值为&nbsp;<code>3 - 2 = 1</code> 。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>3 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code>&nbsp;仅由小写英文字母组成。</li>
	<li><code>s</code>&nbsp;至少由一个出现奇数次的字符和一个出现偶数次的字符组成。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 只要最大奇数频次减去最小偶数频次。字符串只含小写字母，计数一次即可。
>
> 无需枚举子串，题面针对整串的频次。
>
> 用计数器扫一遍，奇数频次取最大，偶数频次取最小，作差返回。

我们可以用一个哈希表或数组 $\textit{cnt}$ 记录字符串 $s$ 中每个字符的出现次数。然后遍历 $\textit{cnt}$，找出出现奇数次的字符的最大频次 $a$ 和出现偶数次的字符的最小频次 $b$，最后返回 $a - b$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $s$ 的长度，而 $\Sigma$ 是字符集，本题中 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> We need the largest odd frequency minus the smallest even frequency. A single count over lowercase letters suffices.
>
> The statement is about the whole string, not a substring.
>
> Scan a counter, take the max odd and the min even, and return their difference.

We can use a hash table or an array $\textit{cnt}$ to record the occurrences of each character in the string $s$. Then, we traverse $\textit{cnt}$ to find the maximum frequency $a$ of characters that appear an odd number of times and the minimum frequency $b$ of characters that appear an even number of times. Finally, we return $a - b$.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $s$, and $\Sigma$ is the character set. In this problem, $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["哈希表 cnt 统计各字母频次"]
    A --> B["初始化最大奇频 a=0，最小偶频 b=∞"]
    B --> C{"遍历频次 v?"}
    C -->|"奇数"| D["a = max(a, v)"]
    C -->|"偶数"| E["b = min(b, v)"]
    D --> C
    E --> C
    C -->|"结束"| Z(["返回 a - b"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3442 Maximum Difference Between Even and Odd Frequency I.js](./3442%20Maximum%20Difference%20Between%20Even%20and%20Odd%20Frequency%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-i/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function maxDifference(s) {
    const cnt = {};
    for (const c of s){
        cnt[c] = (cnt[c] || 0) + 1;
    }
    let [a, b] = [
        0,
        Infinity
    ];
    for (const [_, v] of Object.entries(cnt)){
        if (v % 2 === 1) {
            a = Math.max(a, v);
        } else {
            b = Math.min(b, v);
        }
    }
    return a - b;
}
```

### Go

> 源码：[3442 Maximum Difference Between Even and Odd Frequency I.go](./3442%20Maximum%20Difference%20Between%20Even%20and%20Odd%20Frequency%20I.go)

```go
// @desc see:https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-i/description/

func maxDifference(s string) int {
	cnt := [26]int{}
	for _, c := range s {
		cnt[c-'a']++
	}
	a, b := 0, 1<<30
	for _, v := range cnt {
		if v%2 == 1 {
			a = max(a, v)
		} else if v > 0 {
			b = min(b, v)
		}
	}
	return a - b
}
```

### Rust

> 源码：[3442 Maximum Difference Between Even and Odd Frequency I.rs](./3442%20Maximum%20Difference%20Between%20Even%20and%20Odd%20Frequency%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-i/description/

impl Solution {
    pub fn max_difference(s: String) -> i32 {
        let mut cnt = [0; 26];
        for c in s.bytes() {
            cnt[(c - b'a') as usize] += 1;
        }
        let mut a = 0;
        let mut b = 1 << 30;
        for &v in cnt.iter() {
            if v % 2 == 1 {
                a = a.max(v);
            } else if v > 0 {
                b = b.min(v);
            }
        }
        a - b
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3442](https://leetcode.cn/problems/maximum-difference-between-even-and-odd-frequency-i/description/) · [LeetCode #3442](https://leetcode.com/problems/maximum-difference-between-even-and-odd-frequency-i/description/)。
