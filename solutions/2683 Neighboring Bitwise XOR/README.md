# [2683. 相邻值的按位异或 (Neighboring Bitwise XOR)](https://leetcode.cn/problems/neighboring-bitwise-xor/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/neighboring-bitwise-xor/description/) · [LeetCode 英文题面](https://leetcode.com/problems/neighboring-bitwise-xor/description/) | 源码：[JavaScript](./2683%20Neighboring%20Bitwise%20XOR.js) · [Go](./2683%20Neighboring%20Bitwise%20XOR.go) · [Rust](./2683%20Neighboring%20Bitwise%20XOR.rs)

## 题目描述

<p>下标从 <strong>0</strong> 开始、长度为 <code>n</code> 的数组 <code>derived</code> 是由同样长度为 <code>n</code> 的原始 <strong>二进制数组</strong> <code>original</code> 通过计算相邻值的 <strong>按位异或（⊕）</strong>派生而来。</p>

<p>特别地，对于范围&nbsp;<code>[0, n - 1]</code> 内的每个下标 <code>i</code> ：</p>

<ul>
	<li>如果 <code>i = n - 1</code> ，那么 <code>derived[i] = original[i] ⊕ original[0]</code></li>
	<li>否则 <code>derived[i] = original[i] ⊕ original[i + 1]</code></li>
</ul>

<p>给你一个数组 <code>derived</code> ，请判断是否存在一个能够派生得到 <code>derived</code> 的 <strong>有效原始二进制数组</strong> <code>original</code> 。</p>

<p>如果存在满足要求的原始二进制数组，返回 <em><strong>true</strong> </em>；否则，返回<em> <strong>false</strong> </em>。</p>

<ul>
	<li>二进制数组是仅由 <strong>0</strong> 和 <strong>1</strong> 组成的数组。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>derived = [1,1,0]
<strong>输出：</strong>true
<strong>解释：</strong>能够派生得到 [1,1,0] 的有效原始二进制数组是 [0,1,0] ：
derived[0] = original[0] ⊕ original[1] = 0 ⊕ 1 = 1 
derived[1] = original[1] ⊕ original[2] = 1 ⊕ 0 = 1
derived[2] = original[2] ⊕ original[0] = 0 ⊕ 0 = 0
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>derived = [1,1]
<strong>输出：</strong>true
<strong>解释：</strong>能够派生得到 [1,1] 的有效原始二进制数组是 [0,1] ：
derived[0] = original[0] ⊕ original[1] = 1
derived[1] = original[1] ⊕ original[0] = 1
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>derived = [1,0]
<strong>输出：</strong>false
<strong>解释：</strong>不存在能够派生得到 [1,0] 的有效原始二进制数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == derived.length</code></li>
	<li><code>1 &lt;= n&nbsp;&lt;= 10<sup>5</sup></code></li>
	<li><code>derived</code> 中的值不是 <strong>0</strong> 就是 <strong>1</strong> 。</li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 由 $\textit{derived}[i]=a[i]\oplus a[i+1]$ 反推是否存在 $a$。枚举 $a[0]$ 再推一遍， $n \le 10^5$ 可行，但全部异或后每项出现两次，故 $\bigoplus \textit{derived}=0$ 是充要条件。
>
> 一次异或折叠即可判定。

我们不妨假设原始二进制数组为 $a$，派生数组为 $b$，那么有：

$$
b_0 = a_0 \oplus a_1 \\
b_1 = a_1 \oplus a_2 \\
\cdots \\
b_{n-1} = a_{n-1} \oplus a_0
$$

由于异或运算满足交换律和结合律，因此有：

$$
b_0 \oplus b_1 \oplus \cdots \oplus b_{n-1} = (a_0 \oplus a_1) \oplus (a_1 \oplus a_2) \oplus \cdots \oplus (a_{n-1} \oplus a_0) = 0
$$

因此，只要派生数组的所有元素的异或和为 $0$，就一定存在一个满足要求的原始二进制数组。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> $\textit{derived}[i]=a[i]\oplus a[i+1]$ may or may not come from some $a$. Reconstructing from $a[0]$ would pass for $n \le 10^5$, yet every $a_i$ appears twice in the XOR of $\textit{derived}$, so $\bigoplus \textit{derived}=0$ is necessary and sufficient.
>
> One XOR fold decides it.

Let's assume the original binary array is $a$, and the derived array is $b$. Then, we have:

$$
b_0 = a_0 \oplus a_1 \\
b_1 = a_1 \oplus a_2 \\
\cdots \\
b_{n-1} = a_{n-1} \oplus a_0
$$

Since the XOR operation is commutative and associative, we get:

$$
b_0 \oplus b_1 \oplus \cdots \oplus b_{n-1} = (a_0 \oplus a_1) \oplus (a_1 \oplus a_2) \oplus \cdots \oplus (a_{n-1} \oplus a_0) = 0
$$

Therefore, as long as the XOR sum of all elements in the derived array is $0$, there must exist an original binary array that meets the requirements.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入派生数组 derived"]) --> A["初始化异或累积值 acc = 0"]
    A --> B["遍历元素 x，执行 acc = acc ^ x"]
    B --> C{"全体异或和 acc == 0?"}
    C -->|"是"| Z1(["返回 true（存在原数组）"])
    C -->|"否"| Z2(["返回 false（无合法原数组）"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2683 Neighboring Bitwise XOR.js](./2683%20Neighboring%20Bitwise%20XOR.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/neighboring-bitwise-xor/description/
 */

/**
 * @param {number[]} derived
 * @return {boolean}
 */
var doesValidArrayExist = function (derived) {
    return derived.reduce((acc, x) => acc ^ x) === 0;
};
```

### Go

> 源码：[2683 Neighboring Bitwise XOR.go](./2683%20Neighboring%20Bitwise%20XOR.go)

```go
// @desc see:https://leetcode.com/problems/neighboring-bitwise-xor/description/

func doesValidArrayExist(derived []int) bool {
	s := 0
	for _, x := range derived {
		s ^= x
	}
	return s == 0
}
```

### Rust

> 源码：[2683 Neighboring Bitwise XOR.rs](./2683%20Neighboring%20Bitwise%20XOR.rs)

```rust
// @desc see:https://leetcode.com/problems/neighboring-bitwise-xor/description/

impl Solution {
    pub fn does_valid_array_exist(derived: Vec<i32>) -> bool {
        derived.iter().fold(0, |acc, &x| acc ^ x) == 0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2683](https://leetcode.cn/problems/neighboring-bitwise-xor/description/) · [LeetCode #2683](https://leetcode.com/problems/neighboring-bitwise-xor/description/)。
