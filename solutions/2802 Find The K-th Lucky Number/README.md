# [2802. 找出第 K 个幸运数字 (Find The K-th Lucky Number) 🔒](https://leetcode.cn/problems/find-the-k-th-lucky-number/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数学`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-k-th-lucky-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-k-th-lucky-number/description/) | 源码：[JavaScript](./2802%20Find%20The%20K-th%20Lucky%20Number.js) · [Go](./2802%20Find%20The%20K-th%20Lucky%20Number.go) · [Rust](./2802%20Find%20The%20K-th%20Lucky%20Number.rs)

## 题目描述

<p>我们知道 <code>4</code> 和 <code>7</code> 是 <strong>幸运</strong> 数字。同时，如果一个数字只包含幸运数字，那么它被称为幸运数字。</p>

<p>给定一个整数 <code>k</code>，返回第 <code>k</code> 个幸运数字，并将其表示为一个 <strong>字符串</strong> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>k = 4
<b>输出：</b>"47"
<b>解释：</b>第一个幸运数字是 4，第二个是 7，第三个是 44，第四个是 47。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>k = 10
<b>输出：</b>"477"
<b>解释：</b>按递增顺序列出的幸运数字为：
4, 7, 44, 47, 74, 77, 444, 447, 474, 477。 因此第10个幸运数字是477。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>k = 1000
<b>输出：</b>"777747447"
<b>解释：</b>第 1000 个幸运数字是 777747447。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> 按从小到大依次生成幸运数直至第 $k$ 个，在 $k$ 很大时不可行。仅含 $4$ 与 $7$ 的 $n$ 位数恰有 $2^n$ 个，等价于把二进制位映射为这两种数字。先减去较短位数的个数以确定位数 $n$，再自高位根据 $k$ 是否落在长度为 $2^{n-1}$ 的前一半决定写 $4$ 还是 $7$。

根据题目描述，一个幸运数只包含数字 $4$ 和 $7$，因此 $n$ 位幸运数的个数为 $2^n$。

我们初始化 $n=1$，接下来循环判断 $k$ 是否大于 $2^n$，如果大于则将 $k$ 减去 $2^n$，同时 $n$ 加一，直到 $k$ 小于等于 $2^n$。此时，我们只需要找出 $n$ 位幸运数中的第 $k$ 个即可。

如果 $k$ 小于等于 $2^{n-1}$，则第 $k$ 个幸运数的第一位为 $4$，否则第一位为 $7$，然后我们将 $k$ 减去 $2^{n-1}$，继续判断第二位，直到 $n$ 位幸运数的所有位都判断完毕。

时间复杂度 $O(\log k)$，空间复杂度 $O(\log k)$。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> Generating lucky numbers in order until the $k$-th one does not scale. There are exactly $2^n$ lucky numbers with $n$ digits, the same as mapping binary bits onto $4$ and $7$. Subtract the counts of shorter lengths to obtain $n$, then decide each bit from the high end: write $4$ if $k$ lies in the first half of length $2^{n-1}$, otherwise write $7$ and subtract that half.

According to the problem description, a lucky number only contains the digits $4$ and $7$, so the number of $n$-digit lucky numbers is $2^n$.

We initialize $n=1$, then loop to check whether $k$ is greater than $2^n$. If it is, we subtract $2^n$ from $k$ and increment $n$, until $k$ is less than or equal to $2^n$. At this point, we just need to find the $k$-th lucky number among the $n$-digit lucky numbers.

If $k$ is less than or equal to $2^{n-1}$, then the first digit of the $k$-th lucky number is $4$, otherwise the first digit is $7$. Then we subtract $2^{n-1}$ from $k$ and continue to determine the second digit, until all digits of the $n$-digit lucky number are determined.

The time complexity is $O(\log k)$, and the space complexity is $O(\log k)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 k"]) --> A["初始化位数 n = 1"]
    A --> B{"k 大于 2 的 n 次方?"}
    B -->|"是"| C["k 减去 2 的 n 次方，n 加 1"]
    C --> B
    B -->|"否"| D{"n 递减后 ≥ 0?"}
    D -->|"是"| E{"k ≤ 2 的 n 次方?"}
    E -->|"是"| F["追加字符 4"]
    E -->|"否"| G["追加字符 7，k 减去 2 的 n 次方"]
    F --> D
    G --> D
    D -->|"否"| Z(["拼接字符数组并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2802 Find The K-th Lucky Number.js](./2802%20Find%20The%20K-th%20Lucky%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-k-th-lucky-number/description/
 */

function kthLuckyNumber(k) {
    let n = 1;
    while(k > 1 << n){
        k -= 1 << n;
        ++n;
    }
    const ans = [];
    while(n-- > 0){
        if (k <= 1 << n) {
            ans.push('4');
        } else {
            ans.push('7');
            k -= 1 << n;
        }
    }
    return ans.join('');
}
```

### Go

> 源码：[2802 Find The K-th Lucky Number.go](./2802%20Find%20The%20K-th%20Lucky%20Number.go)

```go
// @desc see:https://leetcode.com/problems/find-the-k-th-lucky-number/description/

func kthLuckyNumber(k int) string {
	n := 1
	for k > 1<<n {
		k -= 1 << n
		n++
	}
	ans := []byte{}
	for n > 0 {
		n--
		if k <= 1<<n {
			ans = append(ans, '4')
		} else {
			ans = append(ans, '7')
			k -= 1 << n
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[2802 Find The K-th Lucky Number.rs](./2802%20Find%20The%20K-th%20Lucky%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-k-th-lucky-number/description/

impl Solution {
    pub fn kth_lucky_number(k: i32) -> String {
        let mut k = k as i64;
        let mut n = 1u32;
        while k > (1i64 << n) {
            k -= 1i64 << n;
            n += 1;
        }
        let mut ans = String::with_capacity(n as usize);
        while n > 0 {
            n -= 1;
            let half = 1i64 << n;
            if k <= half {
                ans.push('4');
            } else {
                ans.push('7');
                k -= half;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2802](https://leetcode.cn/problems/find-the-k-th-lucky-number/description/) · [LeetCode #2802](https://leetcode.com/problems/find-the-k-th-lucky-number/description/)。
