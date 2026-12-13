# [89. 格雷编码 (Gray Code)](https://leetcode.cn/problems/gray-code/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数学`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/gray-code/description/) · [LeetCode 英文题面](https://leetcode.com/problems/gray-code/description/) | 源码：[JavaScript](./89%20Gray%20Code.js) · [Go](./89%20Gray%20Code.go) · [Rust](./89%20Gray%20Code.rs)

## 题目描述

<strong>n 位格雷码序列</strong> 是一个由 <code>2<sup>n</sup></code> 个整数组成的序列，其中：
<ul>
	<li>每个整数都在范围 <code>[0, 2<sup>n</sup> - 1]</code> 内（含 <code>0</code> 和 <code>2<sup>n</sup> - 1</code>）</li>
	<li>第一个整数是 <code>0</code></li>
	<li>一个整数在序列中出现 <strong>不超过一次</strong></li>
	<li>每对 <strong>相邻</strong> 整数的二进制表示 <strong>恰好一位不同</strong> ，且</li>
	<li><strong>第一个</strong> 和 <strong>最后一个</strong> 整数的二进制表示 <strong>恰好一位不同</strong></li>
</ul>

<p>给你一个整数 <code>n</code> ，返回任一有效的 <strong>n 位格雷码序列</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>[0,1,3,2]
<strong>解释：</strong>
[0,1,3,2] 的二进制表示是 [00,01,11,10] 。
- 0<strong><em>0</em></strong> 和 0<em><strong>1</strong></em> 有一位不同
- <em><strong>0</strong></em>1 和 <em><strong>1</strong></em>1 有一位不同
- 1<em><strong>1</strong></em> 和 1<em><strong>0</strong></em> 有一位不同
- <em><strong>1</strong></em>0 和 <em><strong>0</strong></em>0 有一位不同
[0,2,3,1] 也是一个有效的格雷码序列，其二进制表示是 [00,10,11,01] 。
- <em><strong>0</strong></em>0 和 <em><strong>1</strong></em>0 有一位不同
- 1<em><strong>0</strong></em> 和 1<em><strong>1</strong></em> 有一位不同
- <em><strong>1</strong></em>1 和 <em><strong>0</strong></em>1 有一位不同
- 0<em><strong>1</strong></em> 和 0<em><strong>0</strong></em> 有一位不同
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>[0,1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 16</code></li>
</ul>

## 解题思路（中文）

### 方法一：二进制码转格雷码

> **思考**
>
> 从 $0$ 出发回溯，每次翻转一个尚未使用的比特，直到得到 $2^n$ 个数，可以构造出一条格雷码序列。 $n \le 16$ 搜索能完成，但要显式判重，还要保证首尾也只差一位。
>
> 其实不必搜索。二进制反射格雷码有闭式： $i$ 对应 $i \oplus (i \gg 1)$。该公式保证相邻整数的码只差一位，且 $0$ 与 $2^n - 1$ 也只差最高位。
>
> 因此直接把 $[0, 2^n)$ 映射过去即可得到答案。

格雷码是我们在工程中常会遇到的一种编码方式，它的基本的特点就是任意两个相邻的代码只有一位二进制数不同。

二进制码转换成二进制格雷码，其法则是保留二进制码的最高位作为格雷码的最高位，而次高位格雷码为二进制码的高位与次高位相异或，而格雷码其余各位与次高位的求法相类似。

假设某个二进制数表示为 $B_{n-1}B_{n-2}...B_2B_1B_0$，其格雷码表示为 $G_{n-1}G_{n-2}...G_2G_1G_0$。最高位保留，所以 $G_{n-1} = B_{n-1}$；而其它各位 $G_i = B_{i+1} \oplus B_{i}$，其中 $i=0,1,2..,n-2$。

因此，对于一个整数 $x$，我们可以用函数 $\textit{gray}(x)$ 得到其格雷码：

```java
int gray(x) {
    return x ^ (x >> 1);
}
```

我们直接将 $[0,..2^n - 1]$ 这些整数映射成对应的格雷码，即可得到答案数组。

时间复杂度 $O(2^n)$，空间复杂度 $O(1)$。其中 $n$ 为题目给定的整数。

## Solution Explanation (English)

### Solution 1: Binary to Gray Code Conversion

> **Thinking**
>
> The first idea is backtrack: start at $0$, flip an unused bit each time, until $2^n$ numbers. Correct, and $n \le 16$ would pass, but we must dedup and also make first and last differ by one bit.
>
> The bottleneck is maintaining “adjacent codes differ by one bit” by hand. Binary-reflected Gray code has a closed form: $i$ maps to $i \oplus (i \gg 1)$.
>
> That formula already guarantees adjacent integers differ by one bit, and $0$ versus $2^n - 1$ differs only in the top bit. So just map $[0, 2^n)$ — no search.

Gray code is a type of encoding method that we often encounter in engineering. Its basic feature is that only one bit of binary number is different between any two adjacent codes.

The rule for converting binary code to binary Gray code is to keep the highest bit of the binary code as the highest bit of the Gray code, and the second highest bit of the Gray code is the XOR of the highest bit and the second highest bit of the binary code. The calculation of the remaining bits of the Gray code is similar to the second highest bit.

Assume that a binary number is represented as $B_{n-1}B_{n-2}...B_2B_1B_0$, and its Gray code is represented as $G_{n-1}G_{n-2}...G_2G_1G_0$. The highest bit is retained, so $G_{n-1} = B_{n-1}$; and the other bits $G_i = B_{i+1} \oplus B_{i}$, where $i=0,1,2..,n-2$.

Therefore, for an integer $x$, we can use the function $\textit{gray}(x)$ to get its Gray code:

```java
int gray(x) {
    return x ^ (x >> 1);
}
```

We directly map the integers $[0,..2^n - 1]$ to the corresponding Gray codes to get the answer array.

The time complexity is $O(2^n)$, and the space complexity is $O(1)$, where $n$ is the integer given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入比特位数 n"]) --> A["初始化结果数组 res 与循环 i = 0"]
    A --> B{"i 小于 2^n?"}
    B -->|"否"| Z(["返回格雷编码数组 res"])
    B -->|"是"| C["计算反射格雷码 i XOR (i 右移 1)"]
    C --> D["将编码值追加至 res 并令 i++"]
    D --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[89 Gray Code.js](./89%20Gray%20Code.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/gray-code/description/
 */

/**
 * @param {number} n
 * @return {number[]}
 */
var grayCode = function (n) {
  const result = [];
  for (let i = 0; i < 1 << n; i++) result.push(i ^ (i >> 1));
  return result;
};
```

### Go

> 源码：[89 Gray Code.go](./89%20Gray%20Code.go)

```go
// @desc see:https://leetcode.com/problems/gray-code/description/

func grayCode(n int) (ans []int) {
	for i := 0; i < 1<<n; i++ {
		ans = append(ans, i^(i>>1))
	}
	return
}
```

### Rust

> 源码：[89 Gray Code.rs](./89%20Gray%20Code.rs)

```rust
// @desc see:https://leetcode.com/problems/gray-code/description/

impl Solution {
    pub fn gray_code(n: i32) -> Vec<i32> {
        (0..1 << n).map(|i| i ^ (i >> 1)).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #89](https://leetcode.cn/problems/gray-code/description/) · [LeetCode #89](https://leetcode.com/problems/gray-code/description/)。
