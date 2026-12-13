# [1134. 阿姆斯特朗数 (Armstrong Number) 🔒](https://leetcode.cn/problems/armstrong-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/armstrong-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/armstrong-number/description/) | 源码：[JavaScript](./1134%20Armstrong%20Number.js) · [Go](./1134%20Armstrong%20Number.go) · [Rust](./1134%20Armstrong%20Number.rs)

## 题目描述

<p>给你一个整数 <code>n</code>&nbsp;，让你来判定他是否是<strong>&nbsp;</strong><strong>阿姆斯特朗数</strong>，是则返回 <code>true</code>，不是则返回 <code>false</code>。</p>

<p>假设存在一个 <code>k</code> 位数 <code>n</code>&nbsp;，其每一位上的数字的 <code>k</code> 次幂的总和也是 <code>n</code>&nbsp;，那么这个数是阿姆斯特朗数 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 153
<strong>输出：</strong>true
<strong>解释： </strong>
153 是一个 3 位数，且 153 = 1<sup>3</sup> + 5<sup>3</sup> + 3<sup>3</sup>。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 123
<strong>输出：</strong>false
<strong>解释：</strong>123 是一个 3 位数，且 123 != 1<sup>3</sup> + 2<sup>3</sup> + 3<sup>3</sup> = 36。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>8</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 阿姆斯壮数要求各位数字的 $k$ 次幂之和等于自身， $k$ 为位数。先由十进制长度得 $k$，再反复取模累加幂次并整除缩小，最后与原数比较。位数很少，直接模拟即可。

我们可以先计算出数字的位数 $k$，然后计算每一位上的数字的 $k$ 次幂的总和 $s$，最后判断 $s$ 是否等于 $n$ 即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为给定的数字。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> An Armstrong number equals the sum of its digits each raised to $k$, the number of digits. Read $k$ from the decimal length, peel digits by modulo and integer division, and compare the power sum with $n$. The digit count is tiny, so a direct loop suffices.

We can first calculate the number of digits $k$, then calculate the sum $s$ of the $k$th power of each digit, and finally check whether $s$ equals $n$.

The time complexity is $O(\log n)$, and the space complexity is $O(\log n)$, where $n$ is the given number.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["计算 n 的十进制位数 k"]
    A --> B["初始化累加和 s = 0, x = n"]
    B --> C{"x 大于 0?"}
    C -->|"是"| D["s 累加 (x % 10) 的 k 次幂并令 x 整除 10"]
    D --> C
    C -->|"否"| E{"s = n?"}
    E -->|"是"| F(["返回 true"])
    E -->|"否"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1134 Armstrong Number.js](./1134%20Armstrong%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/armstrong-number/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
var isArmstrong = function (n) {
    const k = String(n).length;
    let s = 0;
    for (let x = n; x; x = Math.floor(x / 10)) {
        s += Math.pow(x % 10, k);
    }
    return s == n;
};
```

### Go

> 源码：[1134 Armstrong Number.go](./1134%20Armstrong%20Number.go)

```go
// @desc see:https://leetcode.com/problems/armstrong-number/description/

func isArmstrong(n int) bool {
	k := 0
	for x := n; x > 0; x /= 10 {
		k++
	}
	s := 0
	for x := n; x > 0; x /= 10 {
		s += int(math.Pow(float64(x%10), float64(k)))
	}
	return s == n
}
```

### Rust

> 源码：[1134 Armstrong Number.rs](./1134%20Armstrong%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/armstrong-number/description/

impl Solution {
    pub fn is_armstrong(n: i32) -> bool {
        let mut x = n;
        let mut k = 0;
        let mut digits: Vec<i32> = vec![];
        while x > 0 {
            let d = x % 10;
            digits.push(d);
            x /= 10;
            k += 1;
        }
        let sum: i32 = digits.iter().map(|x| x.pow(k)).sum();
        sum == n
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1134](https://leetcode.cn/problems/armstrong-number/description/) · [LeetCode #1134](https://leetcode.com/problems/armstrong-number/description/)。
