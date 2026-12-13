# [1442. 形成两个异或相等数组的三元组数目 (Count Triplets That Can Form Two Arrays of Equal XOR)](https://leetcode.cn/problems/count-triplets-that-can-form-two-arrays-of-equal-xor/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`数学`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-triplets-that-can-form-two-arrays-of-equal-xor/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-triplets-that-can-form-two-arrays-of-equal-xor/description/) | 源码：[JavaScript](./1442%20Count%20Triplets%20That%20Can%20Form%20Two%20Arrays%20of%20Equal%20XOR.js) · [Go](./1442%20Count%20Triplets%20That%20Can%20Form%20Two%20Arrays%20of%20Equal%20XOR.go) · [Rust](./1442%20Count%20Triplets%20That%20Can%20Form%20Two%20Arrays%20of%20Equal%20XOR.rs)

## 题目描述

<p>给你一个整数数组 <code>arr</code> 。</p>

<p>现需要从数组中取三个下标 <code>i</code>、<code>j</code> 和 <code>k</code> ，其中 <code>(0 &lt;= i &lt; j &lt;= k &lt; arr.length)</code> 。</p>

<p><code>a</code> 和 <code>b</code> 定义如下：</p>

<ul>
	<li><code>a = arr[i] ^ arr[i + 1] ^ ... ^ arr[j - 1]</code></li>
	<li><code>b = arr[j] ^ arr[j + 1] ^ ... ^ arr[k]</code></li>
</ul>

<p>注意：<strong>^</strong> 表示 <strong>按位异或</strong> 操作。</p>

<p>请返回能够令 <code>a == b</code> 成立的三元组 (<code>i</code>, <code>j</code> , <code>k</code>) 的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>arr = [2,3,1,6,7]
<strong>输出：</strong>4
<strong>解释：</strong>满足题意的三元组分别是 (0,1,2), (0,2,2), (2,3,4) 以及 (2,4,4)
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>arr = [1,1,1,1,1]
<strong>输出：</strong>10
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>arr = [2,3]
<strong>输出：</strong>0
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>arr = [1,3,5,7,9]
<strong>输出：</strong>3
</pre>

<p><strong>示例 5：</strong></p>

<pre><strong>输入：</strong>arr = [7,11,12,9,5,2,7,17,22]
<strong>输出：</strong>8
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 300</code></li>
	<li><code>1 &lt;= arr[i] &lt;= 10^8</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $a=b$ 等价于区间 $[i,k]$ 的异或为 $0$，此时 $j$ 可在 $(i,k]$ 中任取，共 $k-i$ 种。 $n\le 300$，枚举左端 $i$ 与右端 $k$ 并维护异或前缀即可。

根据题目描述，要找到满足 $a = b$ 的三元组 $(i, j, k)$，即满足 $s = a \oplus b = 0$，我们只需要枚举左端点 $i$，然后计算以 $k$ 为右端点的区间 $[i, k]$ 的前缀异或和 $s$，如果 $s = 0$，那么对于任意 $j \in [i + 1, k]$，都满足 $a = b$，即 $(i, j, k)$ 是一个满足条件的三元组，一共有 $k - i$ 个，我们将其累加到答案中即可。

枚举结束后，返回答案即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> $a=b$ iff the XOR of $[i,k]$ is $0$, in which case any $j\in(i,k]$ works ($k-i$ triples). $n\le 300$, so enumerate $i$ and $k$ while maintaining the running XOR.

According to the problem description, to find triplets $(i, j, k)$ that satisfy $a = b$, which means $s = a \oplus b = 0$, we only need to enumerate the left endpoint $i$, and then calculate the prefix XOR sum $s$ of the interval $[i, k]$ with $k$ as the right endpoint. If $s = 0$, then for any $j \in [i + 1, k]$, the condition $a = b$ is satisfied, meaning $(i, j, k)$ is a valid triplet. There are $k - i$ such triplets, which we can add to our answer.

After the enumeration is complete, we return the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 arr"]) --> A["初始化答案 ans = 0"]
    A --> B["外层枚举三元组左端 i = 0 到 n - 1，令 s = arr[i]"]
    B --> C["内层枚举右端 k = i + 1 到 n - 1，更新 s = s XOR arr[k]"]
    C --> D{"区间异或和 s 等于 0?"}
    D -->|"是"| E["中间切点 j 有 k - i 种，ans 累加 k - i"]
    D -->|"否"| F["继续推进右端 k"]
    E --> F
    F --> G{"枚举完所有 (i, k)?"}
    G -->|"否"| B
    G -->|"是"| Z(["返回满足条件的三元组数目 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1442 Count Triplets That Can Form Two Arrays of Equal XOR.js](./1442%20Count%20Triplets%20That%20Can%20Form%20Two%20Arrays%20of%20Equal%20XOR.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-triplets-that-can-form-two-arrays-of-equal-xor/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function countTriplets(arr) {
    const n = arr.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        let s = arr[i];
        for(let k = i + 1; k < n; ++k){
            s ^= arr[k];
            if (s === 0) {
                ans += k - i;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1442 Count Triplets That Can Form Two Arrays of Equal XOR.go](./1442%20Count%20Triplets%20That%20Can%20Form%20Two%20Arrays%20of%20Equal%20XOR.go)

```go
// @desc see:https://leetcode.com/problems/count-triplets-that-can-form-two-arrays-of-equal-xor/description/

func countTriplets(arr []int) (ans int) {
	for i, x := range arr {
		s := x
		for k := i + 1; k < len(arr); k++ {
			s ^= arr[k]
			if s == 0 {
				ans += k - i
			}
		}
	}
	return
}
```

### Rust

> 源码：[1442 Count Triplets That Can Form Two Arrays of Equal XOR.rs](./1442%20Count%20Triplets%20That%20Can%20Form%20Two%20Arrays%20of%20Equal%20XOR.rs)

```rust
// @desc see:https://leetcode.com/problems/count-triplets-that-can-form-two-arrays-of-equal-xor/description/

impl Solution {
    pub fn count_triplets(arr: Vec<i32>) -> i32 {
        let mut ans = 0;
        let n = arr.len();

        for i in 0..n {
            let mut s = arr[i];
            for k in (i + 1)..n {
                s ^= arr[k];
                if s == 0 {
                    ans += (k - i) as i32;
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
- 题目来源：[力扣中文 #1442](https://leetcode.cn/problems/count-triplets-that-can-form-two-arrays-of-equal-xor/description/) · [LeetCode #1442](https://leetcode.com/problems/count-triplets-that-can-form-two-arrays-of-equal-xor/description/)。
