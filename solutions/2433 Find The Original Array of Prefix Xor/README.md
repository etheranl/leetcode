# [2433. 找出前缀异或的原始数组 (Find The Original Array of Prefix Xor)](https://leetcode.cn/problems/find-the-original-array-of-prefix-xor/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-original-array-of-prefix-xor/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-original-array-of-prefix-xor/description/) | 源码：[JavaScript](./2433%20Find%20The%20Original%20Array%20of%20Prefix%20Xor.js) · [Go](./2433%20Find%20The%20Original%20Array%20of%20Prefix%20Xor.go) · [Rust](./2433%20Find%20The%20Original%20Array%20of%20Prefix%20Xor.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的 <strong>整数</strong> 数组 <code>pref</code> 。找出并返回满足下述条件且长度为 <code>n</code> 的数组<em> </em><code>arr</code> ：</p>

<ul>
	<li><code>pref[i] = arr[0] ^ arr[1] ^ ... ^ arr[i]</code>.</li>
</ul>

<p>注意 <code>^</code> 表示 <strong>按位异或</strong>（bitwise-xor）运算。</p>

<p>可以证明答案是 <strong>唯一</strong> 的。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>pref = [5,2,0,3,1]
<strong>输出：</strong>[5,7,2,3,2]
<strong>解释：</strong>从数组 [5,7,2,3,2] 可以得到如下结果：
- pref[0] = 5
- pref[1] = 5 ^ 7 = 2
- pref[2] = 5 ^ 7 ^ 2 = 0
- pref[3] = 5 ^ 7 ^ 2 ^ 3 = 3
- pref[4] = 5 ^ 7 ^ 2 ^ 3 ^ 2 = 1
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>pref = [13]
<strong>输出：</strong>[13]
<strong>解释：</strong>pref[0] = arr[0] = 13
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= pref.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= pref[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> $\textit{pref}[i]$ 是 $\textit{arr}[0..i]$ 的异或前缀。异或满足 $\textit{pref}[i]\oplus \textit{pref}[i-1]=\textit{arr}[i]$（令 $\textit{pref}[-1]=0$），因此原数组由相邻前缀异或唯一确定。 $n \le 10^5$，线性一遍即可。

根据题意，我们有式子一：

$$
\textit{pref}[i]=\textit{arr}[0] \oplus \textit{arr}[1] \oplus \cdots \oplus \textit{arr}[i]
$$

所以，也就有式子二：

$$
\textit{pref}[i-1]=\textit{arr}[0] \oplus \textit{arr}[1] \oplus \cdots \oplus \textit{arr}[i-1]
$$

我们将式子一二进行异或运算，得到：

$$
\textit{pref}[i] \oplus \textit{pref}[i-1]=\textit{arr}[i]
$$

即答案数组的每一项都是前缀异或数组的相邻两项进行异或运算得到的。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为前缀异或数组的长度。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> $\textit{pref}[i]$ is the XOR of $\textit{arr}[0..i]$. Then $\textit{pref}[i]\oplus \textit{pref}[i-1]=\textit{arr}[i]$ with $\textit{pref}[-1]=0$, so the original array is the adjacent-prefix XOR. One linear pass at $n\le 10^5$.

According to the problem statement, we have equation one:

$$
\textit{pref}[i]=\textit{arr}[0] \oplus \textit{arr}[1] \oplus \cdots \oplus \textit{arr}[i]
$$

So, we also have equation two:

$$
\textit{pref}[i-1]=\textit{arr}[0] \oplus \textit{arr}[1] \oplus \cdots \oplus \textit{arr}[i-1]
$$

We perform a bitwise XOR operation on equations one and two, and get:

$$
\textit{pref}[i] \oplus \textit{pref}[i-1]=\textit{arr}[i]
$$

That is, each item in the answer array is obtained by performing a bitwise XOR operation on the adjacent two items in the prefix XOR array.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the prefix XOR array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入前缀异或数组 pref"]) --> A["拷贝 pref 初始化结果数组 ans，ans[0] = pref[0]"]
    A --> B["从下标 i = 1 遍历至 n - 1"]
    B --> C["利用异或逆性质计算 ans[i] = pref[i - 1] XOR pref[i]"]
    C --> D{"是否遍历到数组末尾?"}
    D -->|"否"| B
    D -->|"是"| Z(["返回还原后的原数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2433 Find The Original Array of Prefix Xor.js](./2433%20Find%20The%20Original%20Array%20of%20Prefix%20Xor.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-original-array-of-prefix-xor/description/
 */

/**
 * @param {number[]} pref
 * @return {number[]}
 */
function findArray(pref) {
    let ans = pref.slice();
    for(let i = 1; i < pref.length; i++){
        ans[i] = pref[i - 1] ^ pref[i];
    }
    return ans;
}
```

### Go

> 源码：[2433 Find The Original Array of Prefix Xor.go](./2433%20Find%20The%20Original%20Array%20of%20Prefix%20Xor.go)

```go
// @desc see:https://leetcode.com/problems/find-the-original-array-of-prefix-xor/description/

func findArray(pref []int) []int {
	n := len(pref)
	ans := []int{pref[0]}
	for i := 1; i < n; i++ {
		ans = append(ans, pref[i-1]^pref[i])
	}
	return ans
}
```

### Rust

> 源码：[2433 Find The Original Array of Prefix Xor.rs](./2433%20Find%20The%20Original%20Array%20of%20Prefix%20Xor.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-original-array-of-prefix-xor/description/

impl Solution {
    pub fn find_array(pref: Vec<i32>) -> Vec<i32> {
        let n = pref.len();
        let mut res = vec![0; n];
        res[0] = pref[0];
        for i in 1..n {
            res[i] = pref[i] ^ pref[i - 1];
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2433](https://leetcode.cn/problems/find-the-original-array-of-prefix-xor/description/) · [LeetCode #2433](https://leetcode.com/problems/find-the-original-array-of-prefix-xor/description/)。
