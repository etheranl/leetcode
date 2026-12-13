# [1720. 解码异或后的数组 (Decode XORed Array)](https://leetcode.cn/problems/decode-xored-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/decode-xored-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/decode-xored-array/description/) | 源码：[JavaScript](./1720%20Decode%20XORed%20Array.js) · [Go](./1720%20Decode%20XORed%20Array.go) · [Rust](./1720%20Decode%20XORed%20Array.rs)

## 题目描述

<p><strong>未知</strong> 整数数组 <code>arr</code> 由 <code>n</code> 个非负整数组成。</p>

<p>经编码后变为长度为 <code>n - 1</code> 的另一个整数数组 <code>encoded</code> ，其中 <code>encoded[i] = arr[i] XOR arr[i + 1]</code> 。例如，<code>arr = [1,0,2,1]</code> 经编码后得到 <code>encoded = [1,2,3]</code> 。</p>

<p>给你编码后的数组 <code>encoded</code> 和原数组 <code>arr</code> 的第一个元素 <code>first</code>（<code>arr[0]</code>）。</p>

<p>请解码返回原数组 <code>arr</code> 。可以证明答案存在并且是唯一的。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>encoded = [1,2,3], first = 1
<strong>输出：</strong>[1,0,2,1]
<strong>解释：</strong>若 arr = [1,0,2,1] ，那么 first = 1 且 encoded = [1 XOR 0, 0 XOR 2, 2 XOR 1] = [1,2,3]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>encoded = [6,2,7,3], first = 4
<strong>输出：</strong>[4,2,0,7,4]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 <= n <= 10<sup>4</sup></code></li>
	<li><code>encoded.length == n - 1</code></li>
	<li><code>0 <= encoded[i] <= 10<sup>5</sup></code></li>
	<li><code>0 <= first <= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> $\textit{encoded}[i]=\textit{arr}[i]\oplus\textit{arr}[i+1]$，且首元 $\textit{first}$ 已知。异或两边再异或 $\textit{arr}[i]$ 即得后一项。
>
> 从 $\textit{first}$ 出发依次做 $\textit{arr}[i+1]=\textit{arr}[i]\oplus\textit{encoded}[i]$，线性还原整个数组。

根据题目描述，有：

$$
\textit{encoded}[i] = \textit{arr}[i] \oplus \textit{arr}[i + 1]
$$

如果我们将等式两边同时异或上 $\textit{arr}[i]$，那么就会得到：

$$
\textit{arr}[i] \oplus \textit{arr}[i] \oplus \textit{arr}[i + 1] = \textit{arr}[i] \oplus \textit{encoded}[i]
$$

即：

$$
\textit{arr}[i + 1] = \textit{arr}[i] \oplus \textit{encoded}[i]
$$

根据上述推导，我们可以从 $\textit{first}$ 开始，依次计算出数组 $\textit{arr}$ 的每一个元素。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> $\textit{encoded}[i]=\textit{arr}[i]\oplus\textit{arr}[i+1]$ and the first value is given. XORing both sides with $\textit{arr}[i]$ recovers the next entry.
>
> Start from $\textit{first}$ and apply $\textit{arr}[i+1]=\textit{arr}[i]\oplus\textit{encoded}[i]$ along the array.

Based on the problem description, we have:

$$
\textit{encoded}[i] = \textit{arr}[i] \oplus \textit{arr}[i + 1]
$$

If we XOR both sides of the equation with $\textit{arr}[i]$, we get:

$$
\textit{arr}[i] \oplus \textit{arr}[i] \oplus \textit{arr}[i + 1] = \textit{arr}[i] \oplus \textit{encoded}[i]
$$

Which simplifies to:

$$
\textit{arr}[i + 1] = \textit{arr}[i] \oplus \textit{encoded}[i]
$$

Following the derivation above, we can start with $\textit{first}$ and sequentially calculate every element of the array $\textit{arr}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入编码数组 encoded 与首元 first"]) --> A["初始化结果数组 ans = [first]"]
    A --> B["依次遍历 encoded 中的元素 x"]
    B --> C["计算下一项：ans 末尾元素异或 x"]
    C --> D["将计算结果追加至 ans 末尾"]
    D --> B
    B --> Z(["遍历完成，返回原数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1720 Decode XORed Array.js](./1720%20Decode%20XORed%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/decode-xored-array/description/
 */

/**
 * @param {number[]} encoded
 * @param {number} first
 * @return {number[]}
 */
function decode(encoded, first) {
    const ans = [
        first
    ];
    for (const x of encoded){
        ans.push(ans.at(-1) ^ x);
    }
    return ans;
}
```

### Go

> 源码：[1720 Decode XORed Array.go](./1720%20Decode%20XORed%20Array.go)

```go
// @desc see:https://leetcode.com/problems/decode-xored-array/description/

func decode(encoded []int, first int) []int {
	ans := []int{first}
	for i, x := range encoded {
		ans = append(ans, ans[i]^x)
	}
	return ans
}
```

### Rust

> 源码：[1720 Decode XORed Array.rs](./1720%20Decode%20XORed%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/decode-xored-array/description/

impl Solution {
    pub fn decode(encoded: Vec<i32>, first: i32) -> Vec<i32> {
        let mut result = Vec::with_capacity(encoded.len() + 1);
        let mut prev = first;
        let mut iter = encoded.into_iter();

        loop {
            result.push(prev);

            if let Some(value) = iter.next() {
                prev ^= value;
            } else {
                break;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1720](https://leetcode.cn/problems/decode-xored-array/description/) · [LeetCode #1720](https://leetcode.com/problems/decode-xored-array/description/)。
