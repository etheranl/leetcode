# [1497. 检查数组对是否可以被 k 整除 (Check If Array Pairs Are Divisible by k)](https://leetcode.cn/problems/check-if-array-pairs-are-divisible-by-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-array-pairs-are-divisible-by-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-array-pairs-are-divisible-by-k/description/) | 源码：[JavaScript](./1497%20Check%20If%20Array%20Pairs%20Are%20Divisible%20by%20k.js) · [Go](./1497%20Check%20If%20Array%20Pairs%20Are%20Divisible%20by%20k.go) · [Rust](./1497%20Check%20If%20Array%20Pairs%20Are%20Divisible%20by%20k.rs)

## 题目描述

<p>给你一个整数数组 <code>arr</code> 和一个整数 <code>k</code> ，其中数组长度是偶数，值为 <code>n</code> 。</p>

<p>现在需要把数组恰好分成 <code>n /&nbsp;2</code> 对，以使每对数字的和都能够被 <code>k</code> 整除。</p>

<p>如果存在这样的分法，请返回&nbsp;<code>true</code> ；否则，返回<i>&nbsp;</i><code>false</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2,3,4,5,10,6,7,8,9], k = 5
<strong>输出：</strong>true
<strong>解释：</strong>划分后的数字对为 (1,9),(2,8),(3,7),(4,6) 以及 (5,10) 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2,3,4,5,6], k = 7
<strong>输出：</strong>true
<strong>解释：</strong>划分后的数字对为 (1,6),(2,5) 以及 (3,4) 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2,3,4,5,6], k = 10
<strong>输出：</strong>false
<strong>解释：</strong>无法在将数组中的数字分为三对的同时满足每对数字和能够被 10 整除的条件。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>arr.length == n</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>n</code> 为偶数<meta charset="UTF-8" /></li>
	<li><code>-10<sup>9</sup>&nbsp;&lt;= arr[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：统计余数

> **思考**
>
> 两数之和能被 $k$ 整除当且仅当余数之和为 $0$ 或 $k$。 $n\le 10^5$，统计 $x\bmod k$ 的频次：余数 $0$ 必须成对，其余 $i$ 与 $k-i$ 个数须相等（ $k$ 为偶数时 $k/2$ 亦须成对，等式同样覆盖）。

两个数 $a$ 和 $b$ 的和能被 $k$ 整除，当且仅当这两个数分别对 $k$ 取模的结果之和能被 $k$ 整除。

因此，我们可以统计数组中每个数对 $k$ 取模的结果，即余数，记录在数组 $\textit{cnt}$ 中。然后我们遍历数组 $\textit{cnt}$，对于范围在 $[1,..k-1]$ 的每个数 $i$，如果 $\textit{cnt}[i]$ 和 $\textit{cnt}[k-i]$ 的值不相等，说明无法将数组中的数字分为 $n/2$ 对，使得每对数字的和都能被 $k$ 整除。如果 $\textit{cnt}[0]$ 的值不是偶数，也说明无法将数组中的数字分为 $n/2$ 对，使得每对数字的和都能被 $k$ 整除。

时间复杂度 $O(n)$，空间复杂度 $O(k)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting Remainders

> **Thinking**
>
> Two values sum to a multiple of $k$ iff their remainders sum to $0$ or $k$. $n\le 10^5$. Count $x\bmod k$: remainder $0$ must be even, and remainder $i$ must match $k-i$ (including $k/2$ when $k$ is even).

The sum of two numbers $a$ and $b$ is divisible by $k$ if and only if the sum of their remainders when divided by $k$ is divisible by $k$.

Therefore, we can count the remainder of each number in the array when divided by $k$, and record them in an array $\textit{cnt}$. Then we traverse the array $\textit{cnt}$. For each number $i$ in the range $[1,..k-1]$, if the values of $\textit{cnt}[i]$ and $\textit{cnt}[k-i]$ are not equal, it means we cannot divide the numbers in the array into $n/2$ pairs such that the sum of each pair is divisible by $k$. Similarly, if the value of $\textit{cnt}[0]$ is not even, it also means we cannot divide the numbers in the array into $n/2$ pairs such that the sum of each pair is divisible by $k$.

The time complexity is $O(n)$, and the space complexity is $O(k)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arr 与 k"]) --> A["统计每个元素非负余数 ((x % k) + k) % k 频次 cnt"]
    A --> B{"余数 0 的频次 cnt[0] 为偶数?"}
    B -->|"否"| C(["返回 false"])
    B -->|"是"| D["检查对 1 ≤ i ≤ k - 1 是否均满足 cnt[i] == cnt[k - i]"]
    D --> E{"全部匹配?"}
    E -->|"是"| F(["返回 true"])
    E -->|"否"| C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1497 Check If Array Pairs Are Divisible by k.js](./1497%20Check%20If%20Array%20Pairs%20Are%20Divisible%20by%20k.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-array-pairs-are-divisible-by-k/description/
 */

/**
 * @param {number[]} arr
 * @param {number} k
 * @return {boolean}
 */
var canArrange = function (arr, k) {
    const cnt = Array(k).fill(0);
    for (const x of arr) {
        ++cnt[((x % k) + k) % k];
    }
    for (let i = 1; i < k; ++i) {
        if (cnt[i] !== cnt[k - i]) {
            return false;
        }
    }
    return cnt[0] % 2 === 0;
};
```

### Go

> 源码：[1497 Check If Array Pairs Are Divisible by k.go](./1497%20Check%20If%20Array%20Pairs%20Are%20Divisible%20by%20k.go)

```go
// @desc see:https://leetcode.com/problems/check-if-array-pairs-are-divisible-by-k/description/

func canArrange(arr []int, k int) bool {
	cnt := make([]int, k)
	for _, x := range arr {
		cnt[(x%k+k)%k]++
	}
	for i := 1; i < k; i++ {
		if cnt[i] != cnt[k-i] {
			return false
		}
	}
	return cnt[0]%2 == 0
}
```

### Rust

> 源码：[1497 Check If Array Pairs Are Divisible by k.rs](./1497%20Check%20If%20Array%20Pairs%20Are%20Divisible%20by%20k.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-array-pairs-are-divisible-by-k/description/

impl Solution {
    pub fn can_arrange(arr: Vec<i32>, k: i32) -> bool {
        let k = k as usize;
        let mut cnt = vec![0; k];
        for &x in &arr {
            cnt[((x % k as i32 + k as i32) % k as i32) as usize] += 1;
        }
        for i in 1..k {
            if cnt[i] != cnt[k - i] {
                return false;
            }
        }
        cnt[0] % 2 == 0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1497](https://leetcode.cn/problems/check-if-array-pairs-are-divisible-by-k/description/) · [LeetCode #1497](https://leetcode.com/problems/check-if-array-pairs-are-divisible-by-k/description/)。
