# [1238. 循环码排列 (Circular Permutation in Binary Representation)](https://leetcode.cn/problems/circular-permutation-in-binary-representation/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数学`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/circular-permutation-in-binary-representation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/circular-permutation-in-binary-representation/description/) | 源码：[JavaScript](./1238%20Circular%20Permutation%20in%20Binary%20Representation.js) · [Go](./1238%20Circular%20Permutation%20in%20Binary%20Representation.go) · [Rust](./1238%20Circular%20Permutation%20in%20Binary%20Representation.rs)

## 题目描述

<p>给你两个整数&nbsp;<code>n</code> 和 <code>start</code>。你的任务是返回任意 <code>(0,1,2,,...,2^n-1)</code> 的排列 <code>p</code>，并且满足：</p>

<ul>
	<li><code>p[0] = start</code></li>
	<li><code>p[i]</code> 和 <code>p[i+1]</code>&nbsp;的二进制表示形式只有一位不同</li>
	<li><code>p[0]</code> 和 <code>p[2^n -1]</code>&nbsp;的二进制表示形式也只有一位不同</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 2, start = 3
<strong>输出：</strong>[3,2,0,1]
<strong>解释：</strong>这个排列的二进制表示是 (11,10,00,01)
     所有的相邻元素都有一位是不同的，另一个有效的排列是 [3,1,0,2]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 3, start = 2
<strong>输出：</strong>[2,6,7,5,4,0,1,3]
<strong>解释：</strong>这个排列的二进制表示是 (010,110,111,101,100,000,001,011)
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 16</code></li>
	<li><code>0 &lt;= start&nbsp;&lt;&nbsp;2^n</code></li>
</ul>

## 解题思路（中文）

### 方法一：二进制码转格雷码

> **思考**
>
> 相邻（含首尾）只差一位，这正是格雷码的定义。标准构造 $i\oplus(i\gg 1)$ 给出 $0\ldots 2^n-1$ 的一条格雷码回路。 $n \le 16$，枚举全部码字可行。
>
> 生成完整序列后找到 $\textit{start}$ 的位置并旋转，使首项为 $\textit{start}$ 且圆形相邻关系不变。

我们观察题目中的排列，可以发现，它的二进制表示中，任意两个（包括首尾）相邻的数只有一位二进制数不同。这种编码方式就是格雷码，它是我们在工程中会遇到的一种编码方式。

二进制码转换成二进制格雷码，其法则是保留二进制码的最高位作为格雷码的最高位，而次高位格雷码为二进制码的高位与次高位相异或，而格雷码其余各位与次高位的求法相类似。

假设某个二进制数表示为 $B_{n-1}B_{n-2}...B_2B_1B_0$，其格雷码表示为 $G_{n-1}G_{n-2}...G_2G_1G_0$。最高位保留，所以 $G_{n-1} = B_{n-1}$；而其它各位 $G_i = B_{i+1} \oplus B_{i}$，其中 $i=0,1,2..,n-2$。

因此，对于一个整数 $x$，我们可以用函数 $\textit{gray}(x)$ 得到其格雷码：

```java
int gray(x) {
    return x ^ (x >> 1);
}
```

我们可以直接将 $[0,..2^n - 1]$ 这些整数转换成对应的格雷码数组，然后找到 $\textit{start}$ 在格雷码数组中的位置，将格雷码数组从该位置开始截取，再将截取的部分拼接到格雷码数组的前面，就得到了题目要求的排列。

时间复杂度 $O(2^n)$，空间复杂度 $O(2^n)$。其中 $n$ 为题目给定的整数。

## Solution Explanation (English)

### Solution 1: Binary Code to Gray Code

> **Thinking**
>
> Adjacent values (including the wrap-around) differ by one bit, which is a Gray code. $i\oplus(i\gg 1)$ builds a Gray cycle on $0\ldots 2^n-1$. $n \le 16$ lets us list every codeword.
>
> After generating the sequence we locate $\textit{start}$ and rotate so it comes first; circular adjacency is preserved.

We observe the arrangement in the problem, and find that in its binary representation, only one bit is different between any two (including the first and last) adjacent numbers. This kind of coding method is Gray code, which is a coding method we will encounter in engineering.

The rule for converting binary code to binary Gray code is to keep the highest bit of the binary code as the highest bit of the Gray code, and the second highest bit of the Gray code is the XOR of the highest bit and the second highest bit of the binary code. The rest of the Gray code is similar to the second highest bit.

Assume a binary number is represented as $B_{n-1}B_{n-2}...B_2B_1B_0$, its Gray code representation is $G_{n-1}G_{n-2}...G_2G_1G_0$. The highest bit is kept, so $G_{n-1} = B_{n-1}$; and the other bits $G_i = B_{i+1} \oplus B_{i}$, where $i=0,1,2..,n-2$.

Therefore, for an integer $x$, we can use the function $\textit{gray}(x)$ to get its Gray code:

```java
int gray(x) {
    return x ^ (x >> 1);
}
```

We can directly convert the integers $[0,..2^n - 1]$ into the corresponding Gray code array, then find the position of $\textit{start}$ in the Gray code array, cut the Gray code array from this position, and then append the cut part to the front of the Gray code array to get the arrangement required by the problem.

The time complexity is $O(2^n)$, and the space complexity is $O(2^n)$, where $n$ is the integer given in the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入位数 n 与起始数 start"]) --> A["循环遍历整数 i = 0 到 2^n - 1"]
    A --> B["计算标准格雷码 i ^ (i 右移 1)"]
    B --> C["与 start 异或对齐首项，保持相邻仅差一位"]
    C --> D["追加至排列结果数组"]
    D --> Z(["返回完整循环码排列"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1238 Circular Permutation in Binary Representation.js](./1238%20Circular%20Permutation%20in%20Binary%20Representation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/circular-permutation-in-binary-representation/description/
 */

/**
 * @param {number} n
 * @param {number} start
 * @return {number[]}
 */
function circularPermutation(n, start) {
    const ans = [];
    for(let i = 0; i < 1 << n; ++i){
        ans.push(i ^ i >> 1 ^ start);
    }
    return ans;
}
```

### Go

> 源码：[1238 Circular Permutation in Binary Representation.go](./1238%20Circular%20Permutation%20in%20Binary%20Representation.go)

```go
// @desc see:https://leetcode.com/problems/circular-permutation-in-binary-representation/description/

func circularPermutation(n int, start int) []int {
	g := make([]int, 1<<n)
	j := 0
	for i := range g {
		g[i] = i ^ (i >> 1)
		if g[i] == start {
			j = i
		}
	}
	return append(g[j:], g[:j]...)
}
```

### Rust

> 源码：[1238 Circular Permutation in Binary Representation.rs](./1238%20Circular%20Permutation%20in%20Binary%20Representation.rs)

```rust
// @desc see:https://leetcode.com/problems/circular-permutation-in-binary-representation/description/

impl Solution {
    pub fn circular_permutation(n: i32, start: i32) -> Vec<i32> {
        (0..(1 << n)).map(|i| start ^ i ^ (i >> 1)).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1238](https://leetcode.cn/problems/circular-permutation-in-binary-representation/description/) · [LeetCode #1238](https://leetcode.com/problems/circular-permutation-in-binary-representation/description/)。
