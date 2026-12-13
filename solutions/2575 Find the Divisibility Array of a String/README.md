# [2575. 找出字符串的可整除数组 (Find the Divisibility Array of a String)](https://leetcode.cn/problems/find-the-divisibility-array-of-a-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-divisibility-array-of-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-divisibility-array-of-a-string/description/) | 源码：[JavaScript](./2575%20Find%20the%20Divisibility%20Array%20of%20a%20String.js) · [Go](./2575%20Find%20the%20Divisibility%20Array%20of%20a%20String.go) · [Rust](./2575%20Find%20the%20Divisibility%20Array%20of%20a%20String.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的字符串 <code>word</code> ，长度为 <code>n</code> ，由从 <code>0</code> 到 <code>9</code> 的数字组成。另给你一个正整数 <code>m</code> 。</p>

<p><code>word</code> 的 <strong>可整除数组</strong> <code>div</code>&nbsp; 是一个长度为 <code>n</code> 的整数数组，并满足：</p>

<ul>
	<li>如果 <code>word[0,...,i]</code> 所表示的 <strong>数值</strong> 能被 <code>m</code> 整除，<code>div[i] = 1</code></li>
	<li>否则，<code>div[i] = 0</code></li>
</ul>

<p>返回<em> </em><code>word</code> 的可整除数组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>word = "998244353", m = 3
<strong>输出：</strong>[1,1,0,0,0,1,1,0,0]
<strong>解释：</strong>仅有 4 个前缀可以被 3 整除："9"、"99"、"998244" 和 "9982443" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>word = "1010", m = 10
<strong>输出：</strong>[0,1,0,1]
<strong>解释：</strong>仅有 2 个前缀可以被 10 整除："10" 和 "1010" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>word.length == n</code></li>
	<li><code>word</code> 由数字 <code>0</code> 到 <code>9</code> 组成</li>
	<li><code>1 &lt;= m &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历 + 取模

> **思考**
>
> 判断每个前缀表示的整数能否被 $m$ 整除。前缀长度达 $10^5$，不能真的构造大整数。
>
> 模运算可递推： $x\leftarrow (10x+d)\bmod m$。当前余数为 $0$ 则该位记 $1$，否则记 $0$。

我们遍历字符串 `word`，用变量 $x$ 记录当前前缀与 $m$ 的取模结果，如果 $x$ 为 $0$，则当前位置的可整除数组值为 $1$，否则为 $0$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $\textit{word}$ 的长度。

## Solution Explanation (English)

### Solution 1: Traversal + Modulo

> **Thinking**
>
> Mark whether each prefix integer is divisible by $m$. Prefixes can be $10^5$ digits, so the integers themselves cannot be built.
>
> Remainders recur as $x\leftarrow (10x+d)\bmod m$. A zero remainder writes $1$, otherwise $0$.

We iterate over the string `word`, using a variable $x$ to record the modulo result of the current prefix with $m$. If $x$ is $0$, then the divisible array value at the current position is $1$, otherwise it is $0$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $\textit{word}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字字符串 word 与除数 m"]) --> A["初始化前缀余数 x=0 与结果数组 ans"]
    A --> B["遍历字符串中每位字符转为数字 d"]
    B --> C["同余递推：x = (x × 10 + d) mod m"]
    C --> D{"当前余数 x 是否等于 0?"}
    D -->|"是"| E["结果数组追加 1"]
    D -->|"否"| F["结果数组追加 0"]
    E --> B
    F --> B
    B --> Z(["遍历完成返回可整除数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2575 Find the Divisibility Array of a String.js](./2575%20Find%20the%20Divisibility%20Array%20of%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-divisibility-array-of-a-string/description/
 */

/**
 * @param {string} word
 * @param {number} m
 * @return {number[]}
 */
function divisibilityArray(word, m) {
    const ans = [];
    let x = 0;
    for (const c of word){
        x = (x * 10 + Number(c)) % m;
        ans.push(x === 0 ? 1 : 0);
    }
    return ans;
}
```

### Go

> 源码：[2575 Find the Divisibility Array of a String.go](./2575%20Find%20the%20Divisibility%20Array%20of%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/find-the-divisibility-array-of-a-string/description/

func divisibilityArray(word string, m int) (ans []int) {
	x := 0
	for _, c := range word {
		x = (x*10 + int(c-'0')) % m
		if x == 0 {
			ans = append(ans, 1)
		} else {
			ans = append(ans, 0)
		}
	}
	return ans
}
```

### Rust

> 源码：[2575 Find the Divisibility Array of a String.rs](./2575%20Find%20the%20Divisibility%20Array%20of%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-divisibility-array-of-a-string/description/

impl Solution {
    pub fn divisibility_array(word: String, m: i32) -> Vec<i32> {
        let m = m as i64;
        let mut x = 0i64;
        word.as_bytes()
            .iter()
            .map(|&c| {
                x = (x * 10 + i64::from(c - b'0')) % m;
                if x == 0 {
                    1
                } else {
                    0
                }
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2575](https://leetcode.cn/problems/find-the-divisibility-array-of-a-string/description/) · [LeetCode #2575](https://leetcode.com/problems/find-the-divisibility-array-of-a-string/description/)。
