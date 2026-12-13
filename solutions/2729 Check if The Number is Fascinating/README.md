# [2729. 判断一个数是否迷人 (Check if The Number is Fascinating)](https://leetcode.cn/problems/check-if-the-number-is-fascinating/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-the-number-is-fascinating/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-the-number-is-fascinating/description/) | 源码：[JavaScript](./2729%20Check%20if%20The%20Number%20is%20Fascinating.js) · [Go](./2729%20Check%20if%20The%20Number%20is%20Fascinating.go) · [Rust](./2729%20Check%20if%20The%20Number%20is%20Fascinating.rs)

## 题目描述

<p>给你一个三位数整数 <code>n</code>&nbsp;。</p>

<p>如果经过以下修改得到的数字 <strong>恰好</strong>&nbsp;包含数字 <code>1</code>&nbsp;到 <code>9</code>&nbsp;各一次且不包含任何 <code>0</code>&nbsp;，那么我们称数字 <code>n</code>&nbsp;是 <strong>迷人的</strong>&nbsp;：</p>

<ul>
	<li>将&nbsp;<code>n</code>&nbsp;与数字&nbsp;<code>2 * n</code> 和&nbsp;<code>3 * n</code>&nbsp;<strong>连接</strong>&nbsp;。</li>
</ul>

<p>如果 <code>n</code>&nbsp;是迷人的，返回&nbsp;<code>true</code>，否则返回&nbsp;<code>false</code>&nbsp;。</p>

<p><strong>连接</strong>&nbsp;两个数字表示把它们首尾相接连在一起。比方说&nbsp;<code>121</code> 和&nbsp;<code>371</code>&nbsp;连接得到&nbsp;<code>121371</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>n = 192
<b>输出：</b>true
<b>解释：</b>我们将数字 n = 192 ，2 * n = 384 和 3 * n = 576 连接，得到 192384576 。这个数字包含 1 到 9 恰好各一次。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>n = 100
<b>输出：</b>false
<b>解释：</b>我们将数字 n = 100 ，2 * n = 200 和 3 * n = 300 连接，得到 100200300 。这个数字不符合上述条件。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>100 &lt;= n &lt;= 999</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 判定 $n$、 $2n$、 $3n$ 拼接后是否恰好为 $1$ 到 $9$ 各一次。 $n$ 为三位数，拼接长度固定，枚举每一种排列并无必要。
>
> 拼成字符串后排序，与 $123456789$ 比较即可同时排除缺数字、重复与出现 $0$。

我们根据题目描述，将数字 $n$ 与 $2 \times n$ 和 $3 \times n$ 连接，得到字符串 $s$，然后判断 $s$ 是否包含数字 $1$ 到 $9$ 各一次且不包含任何 $0$ 即可。

时间复杂度 $O(\log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为题目给定的整数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Decide whether the concatenation of $n$, $2n$, and $3n$ is a permutation of $1$ through $9$. $n$ is a three-digit number, so the concatenation has fixed length and listing permutations is unnecessary.
>
> Sort the concatenated digits and compare with $123456789$, which rejects missing digits, duplicates, and any $0$.

According to the problem description, we concatenate $n$, $2 \times n$, and $3 \times n$ into a string $s$, and then check whether $s$ contains each digit from $1$ to $9$ exactly once and does not contain any $0$.

The time complexity is $O(\log n)$, and the space complexity is $O(\log n)$, where $n$ is the given integer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入三位数 n"]) --> A["将 n、2n、3n 拼接为字符串 s"]
    A --> B["将 s 拆为字符数组并升序排序"]
    B --> C["重新拼接为字符串并比较是否等于 '123456789'"]
    C --> Z(["返回比较结果布尔值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2729 Check if The Number is Fascinating.js](./2729%20Check%20if%20The%20Number%20is%20Fascinating.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-the-number-is-fascinating/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
function isFascinating(n) {
    const s = `${n}${n * 2}${n * 3}`;
    return s.split('').sort().join('') === '123456789';
}
```

### Go

> 源码：[2729 Check if The Number is Fascinating.go](./2729%20Check%20if%20The%20Number%20is%20Fascinating.go)

```go
// @desc see:https://leetcode.com/problems/check-if-the-number-is-fascinating/description/

func isFascinating(n int) bool {
	s := strconv.Itoa(n) + strconv.Itoa(n*2) + strconv.Itoa(n*3)
	cnt := [10]int{}
	for _, c := range s {
		cnt[c-'0']++
		if cnt[c-'0'] > 1 {
			return false
		}
	}
	return cnt[0] == 0 && len(s) == 9
}
```

### Rust

> 源码：[2729 Check if The Number is Fascinating.rs](./2729%20Check%20if%20The%20Number%20is%20Fascinating.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-the-number-is-fascinating/description/

impl Solution {
    pub fn is_fascinating(n: i32) -> bool {
        let s = format!("{}{}{}", n, n * 2, n * 3);

        let mut cnt = vec![0; 10];
        for c in s.chars() {
            let t = (c as usize) - ('0' as usize);
            cnt[t] += 1;
            if cnt[t] > 1 {
                return false;
            }
        }

        cnt[0] == 0 && s.len() == 9
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2729](https://leetcode.cn/problems/check-if-the-number-is-fascinating/description/) · [LeetCode #2729](https://leetcode.com/problems/check-if-the-number-is-fascinating/description/)。
