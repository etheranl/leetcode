# [3215. 用偶数异或设置位计数三元组 II (Count Triplets with Even XOR Set Bits II) 🔒](https://leetcode.cn/problems/count-triplets-with-even-xor-set-bits-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/count-triplets-with-even-xor-set-bits-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-triplets-with-even-xor-set-bits-ii/description/) | 源码：[JavaScript](./3215%20Count%20Triplets%20with%20Even%20XOR%20Set%20Bits%20II.js) · [Go](./3215%20Count%20Triplets%20with%20Even%20XOR%20Set%20Bits%20II.go) · [Rust](./3215%20Count%20Triplets%20with%20Even%20XOR%20Set%20Bits%20II.rs)

## 题目描述

<p>给定三个整数数组&nbsp;<code>a</code>，<code>b</code>&nbsp;和&nbsp;<code>c</code>，返回组内元素按位&nbsp;<code>XOR</code>&nbsp;有&nbsp;<strong>偶数</strong>&nbsp;个 <span data-keyword="set-bit">设置位</span> 的三元组&nbsp;<code>(a[i], b[j], c[k])</code>&nbsp;的数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><b>输入：</b>a = [1], b = [2], c = [3]</p>

<p><strong>输出：</strong>1</p>

<p><strong>解释：</strong></p>

<p>只有一个三元组&nbsp;<code>(a[0], b[0], c[0])</code>&nbsp;并且它们的&nbsp;<code>XOR</code>&nbsp;为：<code>1 XOR 2 XOR 3 = 00<sub>2</sub></code>。</p>

<p><strong>示例 2:</strong></p>

<p><b>输入：</b>a = [1,1], b = [2,3], c = [1,5]</p>

<p><strong>输出：</strong>4</p>

<p><strong>解释：</strong></p>

<p>考虑以下 4 个三元组：</p>

<ul>
	<li><code>(a[0], b[1], c[0])</code>: <code>1 XOR 3 XOR 1 = 011<sub>2</sub></code></li>
	<li><code>(a[1], b[1], c[0])</code>: <code>1 XOR 3 XOR 1 = 011<sub>2</sub></code></li>
	<li><code>(a[0], b[0], c[1])</code>: <code>1 XOR 2 XOR 5 = 110<sub>2</sub></code></li>
	<li><code>(a[1], b[0], c[1])</code>: <code>1 XOR 2 XOR 5 = 110<sub>2</sub></code></li>
</ul>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= a.length, b.length, c.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= a[i], b[i], c[i] &lt;= 10<sup>9</sup></code></li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：位运算

> **思考**
>
> 需要统计 $a[i]\oplus b[j]\oplus c[k]$ 中 $1$ 的个数为偶数的三元组。 $n\le 10^5$，枚举三元组不可行。异或的弹出数奇偶等于三个弹出数奇偶之和的奇偶。
>
> 因此每个数组只需压成「弹出数模 $2$」的两个计数。枚举三个奇偶位，若其和为偶数则把对应计数相乘累加。线性预处理后 $O(1)$ 组合。

对于两个整数，异或结果中 $1$ 的个数的奇偶性，取决于两个整数的二进制表示中 $1$ 的个数的奇偶性。

我们可以用三个数组 `cnt1`、`cnt2`、`cnt3` 分别记录数组 `a`、`b`、`c` 中每个数的二进制表示中 $1$ 的个数的奇偶性。

然后我们在 $[0, 1]$ 的范围内枚举三个数组中的每个数的二进制表示中 $1$ 的个数的奇偶性，如果三个数的二进制表示中 $1$ 的个数的奇偶性之和为偶数，那么这三个数的异或结果中 $1$ 的个数也为偶数，此时我们将这三个数的组合数相乘累加到答案中。

最后返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $a$、 $b$、 $c$ 的长度。

## Solution Explanation (English)

### Solution 1: Bit Manipulation

> **Thinking**
>
> We need triples whose XOR has an even popcount. $n\le 10^5$ forbids enumerating triples. The parity of the XOR popcount is the parity of the three popcount parities.
>
> Each array therefore collapses to two counts: popcount modulo $2$. Enumerate the three parities and, when their sum is even, add the product of the three counts. After a linear pass the combination is $O(1)$.

For two integers, the parity of the number of $1$s in the XOR result depends on the parity of the number of $1$s in the binary representations of the two integers.

We can use three arrays `cnt1`, `cnt2`, `cnt3` to record the parity of the number of $1$s in the binary representations of each number in arrays `a`, `b`, `c`, respectively.

Then, we enumerate the parity of the number of $1$s in the binary representations of each number in the three arrays within the range $[0, 1]$. If the sum of the parity of the number of $1$s in the binary representations of three numbers is even, then the number of $1$s in the XOR result of these three numbers is also even. At this time, we multiply the combination of these three numbers and accumulate it into the answer.

Finally, return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of arrays $a$, $b$, $c$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入三数组 a, b, c"]) --> A["统计各数组元素 popcount % 2 的 0/1 频次"]
    A --> B["得到三对奇偶桶 cnt1, cnt2, cnt3"]
    B --> C["枚举八种桶组合 (i, j, k) ∈ {0,1}^3"]
    C --> D{"(i + j + k) % 2 = 0?"}
    D -->|"是"| E["累加 cnt1[i] * cnt2[j] * cnt3[k]"]
    D -->|"否"| C
    E --> C
    C --> Z(["返回总三元组数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3215 Count Triplets with Even XOR Set Bits II.js](./3215%20Count%20Triplets%20with%20Even%20XOR%20Set%20Bits%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-triplets-with-even-xor-set-bits-ii/description/
 */

function tripletCount(a, b, c) {
    const cnt1 = [
        0,
        0
    ];
    const cnt2 = [
        0,
        0
    ];
    const cnt3 = [
        0,
        0
    ];
    for (const x of a){
        ++cnt1[bitCount(x) & 1];
    }
    for (const x of b){
        ++cnt2[bitCount(x) & 1];
    }
    for (const x of c){
        ++cnt3[bitCount(x) & 1];
    }
    let ans = 0;
    for(let i = 0; i < 2; ++i){
        for(let j = 0; j < 2; ++j){
            for(let k = 0; k < 2; ++k){
                if ((i + j + k) % 2 === 0) {
                    ans += cnt1[i] * cnt2[j] * cnt3[k];
                }
            }
        }
    }
    return ans;
}
function bitCount(i) {
    i = i - (i >>> 1 & 0x55555555);
    i = (i & 0x33333333) + (i >>> 2 & 0x33333333);
    i = i + (i >>> 4) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}
```

### Go

> 源码：[3215 Count Triplets with Even XOR Set Bits II.go](./3215%20Count%20Triplets%20with%20Even%20XOR%20Set%20Bits%20II.go)

```go
// @desc see:https://leetcode.com/problems/count-triplets-with-even-xor-set-bits-ii/description/

func tripletCount(a []int, b []int, c []int) (ans int64) {
	cnt1 := [2]int{}
	cnt2 := [2]int{}
	cnt3 := [2]int{}
	for _, x := range a {
		cnt1[bits.OnesCount(uint(x))%2]++
	}
	for _, x := range b {
		cnt2[bits.OnesCount(uint(x))%2]++
	}
	for _, x := range c {
		cnt3[bits.OnesCount(uint(x))%2]++
	}
	for i := 0; i < 2; i++ {
		for j := 0; j < 2; j++ {
			for k := 0; k < 2; k++ {
				if (i+j+k)%2 == 0 {
					ans += int64(cnt1[i] * cnt2[j] * cnt3[k])
				}
			}
		}
	}
	return
}
```

### Rust

> 源码：[3215 Count Triplets with Even XOR Set Bits II.rs](./3215%20Count%20Triplets%20with%20Even%20XOR%20Set%20Bits%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/count-triplets-with-even-xor-set-bits-ii/description/

impl Solution {
    pub fn triplet_count(a: Vec<i32>, b: Vec<i32>, c: Vec<i32>) -> i64 {
        let mut cnt1 = [0i64; 2];
        let mut cnt2 = [0i64; 2];
        let mut cnt3 = [0i64; 2];
        for x in a {
            cnt1[(x.count_ones() as usize) % 2] += 1;
        }
        for x in b {
            cnt2[(x.count_ones() as usize) % 2] += 1;
        }
        for x in c {
            cnt3[(x.count_ones() as usize) % 2] += 1;
        }
        let mut ans = 0i64;
        for i in 0..2 {
            for j in 0..2 {
                for k in 0..2 {
                    if (i + j + k) % 2 == 0 {
                        ans += cnt1[i] * cnt2[j] * cnt3[k];
                    }
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3215](https://leetcode.cn/problems/count-triplets-with-even-xor-set-bits-ii/description/) · [LeetCode #3215](https://leetcode.com/problems/count-triplets-with-even-xor-set-bits-ii/description/)。
