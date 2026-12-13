# [2217. 找到指定长度的回文数 (Find Palindrome With Fixed Length)](https://leetcode.cn/problems/find-palindrome-with-fixed-length/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/find-palindrome-with-fixed-length/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-palindrome-with-fixed-length/description/) | 源码：[JavaScript](./2217%20Find%20Palindrome%20With%20Fixed%20Length.js) · [Go](./2217%20Find%20Palindrome%20With%20Fixed%20Length.go) · [Rust](./2217%20Find%20Palindrome%20With%20Fixed%20Length.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>queries</code>&nbsp;和一个 <strong>正</strong>&nbsp;整数&nbsp;<code>intLength</code>&nbsp;，请你返回一个数组&nbsp;<code>answer</code>&nbsp;，其中&nbsp;<code>answer[i]</code> 是长度为&nbsp;<code>intLength</code>&nbsp;的&nbsp;<strong>正回文数</strong> 中第<em>&nbsp;</em><code>queries[i]</code>&nbsp;小的数字，如果不存在这样的回文数，则为 <code>-1</code>&nbsp;。</p>

<p><strong>回文数</strong> 指的是从前往后和从后往前读一模一样的数字。回文数不能有前导 0 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>queries = [1,2,3,4,5,90], intLength = 3
<b>输出：</b>[101,111,121,131,141,999]
<strong>解释：</strong>
长度为 3 的最小回文数依次是：
101, 111, 121, 131, 141, 151, 161, 171, 181, 191, 202, ...
第 90 个长度为 3 的回文数是 999 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>queries = [2,4,6], intLength = 4
<b>输出：</b>[1111,1331,1551]
<strong>解释：</strong>
长度为 4 的前 6 个回文数是：
1001, 1111, 1221, 1331, 1441 和 1551 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= queries.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>1 &lt;= queries[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= intLength&nbsp;&lt;= 15</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 要输出长度为 $\textit{intLength}$ 的第 $q$ 个回文数， $q$ 可达 $10^9$，长度可达 $15$，既不能按顺序生成全部回文，也不能对每个询问暴力构造。回文由前半段唯一决定：后半段是前半段的镜像。
>
> 前半长度为 $\lceil \textit{intLength}/2 \rceil$，合法前半是从 $10^{l-1}$ 到 $10^l-1$ 的全体整数。第 $q$ 个对应 $v = 10^{l-1}+q-1$；若 $v$ 越界则答案为 $-1$，否则把 $v$ 的字符串镜像拼上（奇数长度时丢掉中间位的重复）。每个询问 $O(\textit{intLength})$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need the $q$-th palindrome of length $\textit{intLength}$. $q$ can be $10^9$ and the length up to $15$, so listing palindromes is impossible. A palindrome is determined by its first half; the second half is the mirror.
>
> The first half has length $\lceil \textit{intLength}/2 \rceil$ and ranges from $10^{l-1}$ to $10^l-1$. Query $q$ maps to $v = 10^{l-1}+q-1$; if $v$ overflows the answer is $-1$, otherwise mirror $v$'s digits (dropping the middle copy when the length is odd).

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入询问 queries 与长度 intLength"]) --> A["计算前半段起点 base = 10^(⌈L/2⌉ - 1) 与上限 max = 9 × base"]
    A --> B["遍历每个询问 q"]
    B --> C{"q 大于 max?"}
    C -->|"是"| D["记录结果 -1"]
    C -->|"否"| E["取前半段 base + q - 1 并镜像拼接后半段"]
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["返回回文数结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2217 Find Palindrome With Fixed Length.js](./2217%20Find%20Palindrome%20With%20Fixed%20Length.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-palindrome-with-fixed-length/description/
 */

/**
 * @param {number[]} queries
 * @param {number} intLength
 * @return {number[]}
 */
function kthPalindrome(queries, intLength) {
    const isOdd = intLength % 2 === 1;
    const bestNum = 10 ** ((intLength >> 1) + (isOdd ? 1 : 0) - 1);
    const max = bestNum * 9;
    return queries.map((v)=>{
        if (v > max) {
            return -1;
        }
        const num = bestNum + v - 1;
        return Number(num + (num + '').split('').reverse().slice(isOdd ? 1 : 0).join(''));
    });
}
```

### Go

> 源码：[2217 Find Palindrome With Fixed Length.go](./2217%20Find%20Palindrome%20With%20Fixed%20Length.go)

```go
// @desc see:https://leetcode.com/problems/find-palindrome-with-fixed-length/description/

func kthPalindrome(queries []int, intLength int) []int64 {
	l := (intLength + 1) >> 1
	start, end := int(math.Pow10(l-1)), int(math.Pow10(l))-1
	var ans []int64
	for _, q := range queries {
		v := start + q - 1
		if v > end {
			ans = append(ans, -1)
			continue
		}
		t := v
		if intLength%2 == 1 {
			t /= 10
		}
		for t > 0 {
			v = v*10 + t%10
			t /= 10
		}
		ans = append(ans, int64(v))
	}
	return ans
}
```

### Rust

> 源码：[2217 Find Palindrome With Fixed Length.rs](./2217%20Find%20Palindrome%20With%20Fixed%20Length.rs)

```rust
// @desc see:https://leetcode.com/problems/find-palindrome-with-fixed-length/description/

impl Solution {
    pub fn kth_palindrome(queries: Vec<i32>, int_length: i32) -> Vec<i64> {
        let is_odd = (int_length & 1) == 1;
        let best_num = i32::pow(10, (int_length / 2 + (if is_odd { 0 } else { -1 })) as u32);
        let max = best_num * 9;
        queries
            .iter()
            .map(|&num| {
                if num > max {
                    return -1;
                }
                let num = best_num + num - 1;
                format!(
                    "{}{}",
                    num,
                    num.to_string()
                        .chars()
                        .rev()
                        .skip(if is_odd { 1 } else { 0 })
                        .collect::<String>()
                )
                .parse()
                .unwrap()
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2217](https://leetcode.cn/problems/find-palindrome-with-fixed-length/description/) · [LeetCode #2217](https://leetcode.com/problems/find-palindrome-with-fixed-length/description/)。
