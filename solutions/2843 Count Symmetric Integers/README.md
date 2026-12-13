# [2843. 统计对称整数的数目 (  Count Symmetric Integers)](https://leetcode.cn/problems/count-symmetric-integers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/count-symmetric-integers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-symmetric-integers/description/) | 源码：[JavaScript](./2843%20Count%20Symmetric%20Integers.js) · [Go](./2843%20Count%20Symmetric%20Integers.go) · [Rust](./2843%20Count%20Symmetric%20Integers.rs)

## 题目描述

<p>给你两个正整数 <code>low</code> 和 <code>high</code> 。</p>

<p>对于一个由 <code>2 * n</code> 位数字组成的整数 <code>x</code> ，如果其前 <code>n</code> 位数字之和与后 <code>n</code> 位数字之和相等，则认为这个数字是一个对称整数。</p>

<p>返回在 <code>[low, high]</code> 范围内的 <strong>对称整数的数目</strong> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>low = 1, high = 100
<strong>输出：</strong>9
<strong>解释：</strong>在 1 到 100 范围内共有 9 个对称整数：11、22、33、44、55、66、77、88 和 99 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>low = 1200, high = 1230
<strong>输出：</strong>4
<strong>解释：</strong>在 1200 到 1230 范围内共有 4 个对称整数：1203、1212、1221 和 1230 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= low &lt;= high &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $\textit{high}\le 10^4$，枚举区间内每个整数并判断位数为偶数且左右半段数字和相等即可。无需数位 DP。

我们枚举 $[\textit{low}, \textit{high}]$ 中的每个整数 $x$，判断其是否是对称整数。如果是，那么答案 $\textit{ans}$ 增加 $1$。

时间复杂度 $O(n \log m)$，空间复杂度 $O(\log m)$。其中 $n$ 是 $[\textit{low}, \textit{high}]$ 中整数的个数，而 $m$ 是题目中给出的最大整数。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> With $\textit{high}\le 10^4$, every integer in the range can be tested: even length and equal digit sums on the two halves. Digit DP is unnecessary.

We enumerate each integer $x$ in the range $[\textit{low}, \textit{high}]$, and check whether it is a palindromic number. If it is, then the answer $\textit{ans}$ is increased by $1$.

The time complexity is $O(n \log m)$, and the space complexity is $O(\log m)$, where $n$ is the number of integers in the range $[\textit{low}, \textit{high}]$, and $m$ is the maximum integer given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 low 与 high"]) --> A["枚举区间内每个整数 x"]
    A --> B{"x 转字符串长度 n 为偶数?"}
    B -->|"否"| A
    B -->|"是"| C["分别累加前 n/2 位与后 n/2 位数字和"]
    C --> D{"前后两半数字和相等?"}
    D -->|"是"| E["对称整数计数 ans 加 1"]
    D -->|"否"| A
    E --> A
    A -->|"枚举结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2843 Count Symmetric Integers.js](./2843%20Count%20Symmetric%20Integers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-symmetric-integers/description/
 */

/**
 * @param {number} low
 * @param {number} high
 * @return {number}
 */
function countSymmetricIntegers(low, high) {
    let ans = 0;
    const f = (x)=>{
        const s = x.toString();
        const n = s.length;
        if (n & 1) {
            return 0;
        }
        let a = 0;
        let b = 0;
        for(let i = 0; i < n >> 1; ++i){
            a += Number(s[i]);
            b += Number(s[(n >> 1) + i]);
        }
        return a === b ? 1 : 0;
    };
    for(let x = low; x <= high; ++x){
        ans += f(x);
    }
    return ans;
}
```

### Go

> 源码：[2843 Count Symmetric Integers.go](./2843%20Count%20Symmetric%20Integers.go)

```go
// @desc see:https://leetcode.com/problems/count-symmetric-integers/description/

func countSymmetricIntegers(low int, high int) (ans int) {
	f := func(x int) int {
		s := strconv.Itoa(x)
		n := len(s)
		if n&1 == 1 {
			return 0
		}
		a, b := 0, 0
		for i := 0; i < n/2; i++ {
			a += int(s[i] - '0')
			b += int(s[n/2+i] - '0')
		}
		if a == b {
			return 1
		}
		return 0
	}
	for x := low; x <= high; x++ {
		ans += f(x)
	}
	return
}
```

### Rust

> 源码：[2843 Count Symmetric Integers.rs](./2843%20Count%20Symmetric%20Integers.rs)

```rust
// @desc see:https://leetcode.com/problems/count-symmetric-integers/description/

impl Solution {
    pub fn count_symmetric_integers(low: i32, high: i32) -> i32 {
        let mut ans = 0;
        for x in low..=high {
            ans += Self::f(x);
        }
        ans
    }

    fn f(x: i32) -> i32 {
        let s = x.to_string();
        let n = s.len();
        if n % 2 == 1 {
            return 0;
        }
        let bytes = s.as_bytes();
        let mut a = 0;
        let mut b = 0;
        for i in 0..n / 2 {
            a += (bytes[i] - b'0') as i32;
        }
        for i in n / 2..n {
            b += (bytes[i] - b'0') as i32;
        }
        if a == b {
            1
        } else {
            0
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2843](https://leetcode.cn/problems/count-symmetric-integers/description/) · [LeetCode #2843](https://leetcode.com/problems/count-symmetric-integers/description/)。
