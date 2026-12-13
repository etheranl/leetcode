# [869. 重新排序得到 2 的幂 (Reordered Power of 2)](https://leetcode.cn/problems/reordered-power-of-2/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`计数`、`枚举`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/reordered-power-of-2/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reordered-power-of-2/description/) | 源码：[JavaScript](./869%20Reordered%20Power%20of%202.js) · [Go](./869%20Reordered%20Power%20of%202.go) · [Rust](./869%20Reordered%20Power%20of%202.rs)

## 题目描述

<p>给定正整数&nbsp;<code>n</code>&nbsp;，我们按任何顺序（包括原始顺序）将数字重新排序，注意其前导数字不能为零。</p>

<p>如果我们可以通过上述方式得到&nbsp;2 的幂，返回 <code>true</code>；否则，返回 <code>false</code>。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 10
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 判断 $n$ 的数位重排能否得到 $2$ 的幂。 $n\le 10^9$，全排列最多 $10!$ 且有重复，而 $2^0\ldots 2^{30}$ 只有三十余个。
>
> 比较 $n$ 与每个不超过 $10^9$ 的 $2$ 的幂的数位计数是否相同。有一组相同即成功。

我们可以在 $[1, 10^9]$ 的范围内枚举所有的 $2$ 的幂，判断它们的数字组成是否与给定的数字相同。

定义一个函数 $f(x)$，表示数字 $x$ 的数字组成。我们可以将数字 $x$ 转换为一个长度为 $10$ 的数组，或者一个按数字大小排序的字符串。

首先，我们计算给定数字 $n$ 的数字组成 $\textit{target} = f(n)$。然后，我们枚举 $i$ 从 1 开始，每次将 $i$ 左移一位（相当于乘以 $2$），直到 $i$ 超过 $10^9$。对于每个 $i$，我们计算它的数字组成，并与 $\textit{target}$ 进行比较。如果相同，则返回 $\textit{true}$；如果枚举结束仍未找到相同的数字组成，则返回 $\textit{false}$。

时间复杂度 $O(\log^2 M)$，空间复杂度 $O(\log M)$。其中 $M$ 是本题的输入范围上限 ${10}^9$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Can a permutation of $n$’s digits be a power of two? $n\le 10^9$, so $10!$ permutations are more work than the thirty-odd powers $2^0\ldots 2^{30}$.
>
> Compare digit counts of $n$ with each power of two up to $10^9$. A match is a yes.

We can enumerate all powers of 2 in the range $[1, 10^9]$ and check if their digit composition is the same as the given number.

Define a function $f(x)$ that represents the digit composition of number $x$. We can convert the number $x$ into an array of length 10, or a string sorted by digit size.

First, we calculate the digit composition of the given number $n$ as $\textit{target} = f(n)$. Then, we enumerate $i$ starting from 1, shifting $i$ left by one bit each time (equivalent to multiplying by 2), until $i$ exceeds $10^9$. For each $i$, we calculate its digit composition and compare it with $\textit{target}$. If they are the same, we return $\textit{true}$; if the enumeration ends without finding the same digit composition, we return $\textit{false}$.

The time complexity is $O(\log^2 M)$, and the space complexity is $O(\log M)$, where $M$ is the upper limit of the input range ${10}^9$ for this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["统计 n 的 0~9 数位频次签名 target"]
    A --> B["依次枚举 2 的幂 i = 1, 2, 4 ... ≤ 10^9"]
    B --> C["计算当前 2 的幂的数位签名 f(i)"]
    C --> D{"f(i) == target?"}
    D -->|"是"| Z(["返回 true"])
    D -->|"否"| E{"仍有未枚举的 2 的幂?"}
    E -->|"是"| B
    E -->|"否"| F(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[869 Reordered Power of 2.js](./869%20Reordered%20Power%20of%202.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reordered-power-of-2/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
function reorderedPowerOf2(n) {
    const f = (x)=>{
        const cnt = Array(10).fill(0);
        while(x > 0){
            cnt[x % 10]++;
            x = x / 10 | 0;
        }
        return cnt.join(',');
    };
    const target = f(n);
    for(let i = 1; i <= 1_000_000_000; i <<= 1){
        if (target === f(i)) {
            return true;
        }
    }
    return false;
}
```

### Go

> 源码：[869 Reordered Power of 2.go](./869%20Reordered%20Power%20of%202.go)

```go
// @desc see:https://leetcode.com/problems/reordered-power-of-2/description/

func reorderedPowerOf2(n int) bool {
	target := f(n)
	for i := 1; i <= 1000000000; i <<= 1 {
		if bytes.Equal(target, f(i)) {
			return true
		}
	}
	return false
}

func f(x int) []byte {
	cnt := make([]byte, 10)
	for x > 0 {
		cnt[x%10]++
		x /= 10
	}
	return cnt
}
```

### Rust

> 源码：[869 Reordered Power of 2.rs](./869%20Reordered%20Power%20of%202.rs)

```rust
// @desc see:https://leetcode.com/problems/reordered-power-of-2/description/

impl Solution {
    pub fn reordered_power_of2(n: i32) -> bool {
        fn f(mut x: i32) -> [u8; 10] {
            let mut cnt = [0u8; 10];
            while x > 0 {
                cnt[(x % 10) as usize] += 1;
                x /= 10;
            }
            cnt
        }

        let target = f(n);
        let mut i = 1i32;
        while i <= 1_000_000_000 {
            if target == f(i) {
                return true;
            }
            i <<= 1;
        }
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #869](https://leetcode.cn/problems/reordered-power-of-2/description/) · [LeetCode #869](https://leetcode.com/problems/reordered-power-of-2/description/)。
