# [2269. 找到一个数字的 K 美丽值 (Find the K-Beauty of a Number)](https://leetcode.cn/problems/find-the-k-beauty-of-a-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-k-beauty-of-a-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-k-beauty-of-a-number/description/) | 源码：[JavaScript](./2269%20Find%20the%20K-Beauty%20of%20a%20Number.js) · [Go](./2269%20Find%20the%20K-Beauty%20of%20a%20Number.go) · [Rust](./2269%20Find%20the%20K-Beauty%20of%20a%20Number.rs)

## 题目描述

<p>一个整数 <code>num</code>&nbsp;的&nbsp;<strong>k&nbsp;</strong>美丽值定义为&nbsp;<code>num</code>&nbsp;中符合以下条件的&nbsp;<strong>子字符串</strong>&nbsp;数目：</p>

<ul>
	<li>子字符串长度为&nbsp;<code>k</code>&nbsp;。</li>
	<li>子字符串能整除 <code>num</code> 。</li>
</ul>

<p>给你整数&nbsp;<code>num</code> 和&nbsp;<code>k</code>&nbsp;，请你返回<em>&nbsp;</em><code>num</code>&nbsp;的 k 美丽值。</p>

<p>注意：</p>

<ul>
	<li>允许有&nbsp;<strong>前缀</strong>&nbsp;<strong>0</strong>&nbsp;。</li>
	<li><code>0</code>&nbsp;不能整除任何值。</li>
</ul>

<p>一个 <strong>子字符串</strong>&nbsp;是一个字符串里的连续一段字符序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>num = 240, k = 2
<b>输出：</b>2
<b>解释：</b>以下是 num 里长度为 k 的子字符串：
- "<em><strong>24</strong></em>0" 中的 "24" ：24 能整除 240 。
- "2<em><strong>40</strong></em>" 中的 "40" ：40 能整除 240 。
所以，k 美丽值为 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>num = 430043, k = 2
<b>输出：</b>2
<b>解释：</b>以下是 num 里长度为 k 的子字符串：
- "<em><strong>43</strong></em>0043" 中的 "43" ：43 能整除 430043 。
- "4<em><strong>30</strong></em>043" 中的 "30" ：30 不能整除 430043 。
- "43<em><strong>00</strong></em>43" 中的 "00" ：0 不能整除 430043 。
- "430<em><strong>04</strong></em>3" 中的 "04" ：4 不能整除 430043 。
- "4300<em><strong>43</strong></em>" 中的 "43" ：43 能整除 430043 。
所以，k 美丽值为 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= num.length</code>&nbsp;（将&nbsp;<code>num</code>&nbsp;视为字符串）</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $k$ 美是长度为 $k$ 且能整除原数的子串个数。 $\textit{num} \le 10^9$，十进制位数很少，枚举每个长为 $k$ 的子串转成整数即可，注意除数不能为 $0$。
>
> 把 $\textit{num}$ 转成字符串，对每个起点 $i$ 取 $s[i:i+k]$。

我们可以将 $\textit{num}$ 转换为字符串 $s$，然后枚举 $s$ 的所有长度为 $k$ 的子字符串，将其转换为整数 $t$，判断 $t$ 是否能整除 $\textit{num}$，如果能则答案加一。

时间复杂度 $O(k \log \textit{num})$，空间复杂度 $O(\log \textit{num} + k)$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> The $k$-beauty counts length-$k$ substrings that divide the number. $\textit{num} \le 10^9$ has few digits, so converting every window of length $k$ is enough; skip a zero divisor.
>
> Stringify $\textit{num}$ and take $s[i:i+k]$ at each start.

We can convert $\textit{num}$ to a string $s$, then enumerate all substrings of $s$ with length $k$, convert them to an integer $t$, and check if $t$ is divisible by $\textit{num}$. If it is, we increment the answer.

The time complexity is $O(k \log \textit{num})$, and the space complexity is $O(\log \textit{num} + k)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数 num 与窗口长 k"]) --> A["将 num 转为十进制字符串 s"]
    A --> B["滑动长度为 k 的子串并转为整数 t"]
    B --> C{"t ≠ 0 且 num % t == 0?"}
    C -->|"是"| D["K 美丽值计数加一"]
    C -->|"否"| B
    D --> B
    B -->|"滑动结束"| Z(["返回总计数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2269 Find the K-Beauty of a Number.js](./2269%20Find%20the%20K-Beauty%20of%20a%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-k-beauty-of-a-number/description/
 */

/**
 * @param {number} num
 * @param {number} k
 * @return {number}
 */
function divisorSubstrings(num, k) {
    let ans = 0;
    const s = num.toString();
    for(let i = 0; i < s.length - k + 1; ++i){
        const t = parseInt(s.substring(i, i + k));
        if (t !== 0 && num % t === 0) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[2269 Find the K-Beauty of a Number.go](./2269%20Find%20the%20K-Beauty%20of%20a%20Number.go)

```go
// @desc see:https://leetcode.com/problems/find-the-k-beauty-of-a-number/description/

func divisorSubstrings(num int, k int) int {
	ans := 0
	s := strconv.Itoa(num)
	for i := 0; i < len(s)-k+1; i++ {
		t, _ := strconv.Atoi(s[i : i+k])
		if t > 0 && num%t == 0 {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[2269 Find the K-Beauty of a Number.rs](./2269%20Find%20the%20K-Beauty%20of%20a%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-k-beauty-of-a-number/description/

use std::num::NonZeroU32;

impl Solution {
    pub fn divisor_substrings(num: i32, k: i32) -> i32 {
        let num = num.cast_unsigned();
        let mut k = k.cast_unsigned();
        let mut x = num;
        let mut base = 1;
        let mut window = 0;

        loop {
            window += base * (x % 10);
            x /= 10;
            k -= 1;

            if k == 0 {
                break;
            }

            base *= 10;
        }

        let mut result = 0;

        loop {
            if NonZeroU32::new(window).is_some_and(|window| num % window == 0) {
                result += 1;
            }

            if x == 0 {
                break;
            }

            window = window / 10 + base * (x % 10);
            x /= 10;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2269](https://leetcode.cn/problems/find-the-k-beauty-of-a-number/description/) · [LeetCode #2269](https://leetcode.com/problems/find-the-k-beauty-of-a-number/description/)。
