# [1399. 统计最大组的数目 (Count Largest Group)](https://leetcode.cn/problems/count-largest-group/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/count-largest-group/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-largest-group/description/) | 源码：[JavaScript](./1399%20Count%20Largest%20Group.js) · [Go](./1399%20Count%20Largest%20Group.go) · [Rust](./1399%20Count%20Largest%20Group.rs)

## 题目描述

<p>给定一个整数 <code>n</code>&nbsp;。</p>

<p>我们需要根据数字的数位和将 <code>1</code> 到 <code>n</code> 的数字分组。例如，数字 14 和 5 属于 <strong>同一</strong>&nbsp;组，而数字 13 和 3 属于 <strong>不同</strong>&nbsp;组。</p>

<p>返回最大组的数字数量，即元素数量 <strong>最多</strong> 的组。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 13
<strong>输出：</strong>4
<strong>解释：</strong>总共有 9 个组，将 1 到 13 按数位求和后这些组分别是：
[1,10]，[2,11]，[3,12]，[4,13]，[5]，[6]，[7]，[8]，[9]。总共有 4 个组拥有的数字并列最多。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>2
<strong>解释：</strong>总共有 2 个大小为 1 的组 [1]，[2]。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表或数组

> **思考**
>
> $1$ 到 $n$ 按数位和分组，问最大组的组数。 $n \le 10^4$，数位和不超过 $36$。枚举每个数累加数位和，用计数表维护各组大小，同步更新当前最大组大小及其出现次数。

我们注意到数字范围不超过 $10^4$，因此数位和的范围也不超过 $9 \times 4 = 36$，因此我们可以用哈希表或者一个长度为 $40$ 的数组 $\textit{cnt}$ 来统计每个数位和的个数，用一个变量 $mx$ 表示最大的数位和个数。

我们在 $[1,..n]$ 中枚举每个数，计算其数位和 $s$，然后将 $\textit{cnt}[s]$ 加 $1$，如果 $mx \lt \textit{cnt}[s]$，则更新 $mx = \textit{cnt}[s]$，并将 $\textit{ans}$ 置为 $1$，如果 $mx = \textit{cnt}[s]$，则将 $\textit{ans}$ 加 $1$。

最后返回 $\textit{ans}$ 即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为给定的数字。

## Solution Explanation (English)

### Solution 1: Hash Table or Array

> **Thinking**
>
> Group $1..n$ by digit sum and count how many groups share the maximum size. $n \le 10^4$, so digit sums are at most $36$. Sum digits for each integer, tally group sizes, and track the current maximum size together with how many groups attain it.

We note that the number does not exceed $10^4$, so the sum of the digits also does not exceed $9 \times 4 = 36$. Therefore, we can use a hash table or an array of length $40$, denoted as $\textit{cnt}$, to count the number of each sum of digits, and use a variable $mx$ to represent the maximum count of the sum of digits.

We enumerate each number in $[1,..n]$, calculate its sum of digits $s$, then increment $\textit{cnt}[s]$ by $1$. If $mx < \textit{cnt}[s]$, we update $mx = \textit{cnt}[s]$ and set $\textit{ans}$ to $1$. If $mx = \textit{cnt}[s]$, we increment $\textit{ans}$ by $1$.

Finally, we return $\textit{ans}$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the given number.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["计数数组 cnt 记录各数位和出现次数, mx=0, ans=0"]
    A --> B["枚举 i 从 1 到 n 并计算其十进制数位和 s"]
    B --> C["cnt[s] 加 1"]
    C --> D{"cnt[s] 与最大组大小 mx 比较?"}
    D -->|"大于 mx"| E["更新 mx = cnt[s], 组数 ans 重置为 1"]
    D -->|"等于 mx"| F["最大组数量 ans 加 1"]
    E --> Z(["返回并列最大组的数量 ans"])
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1399 Count Largest Group.js](./1399%20Count%20Largest%20Group.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-largest-group/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
function countLargestGroup(n) {
    const cnt = Array(40).fill(0);
    let mx = 0;
    let ans = 0;
    for(let i = 1; i <= n; ++i){
        let s = 0;
        for(let x = i; x; x = Math.floor(x / 10)){
            s += x % 10;
        }
        ++cnt[s];
        if (mx < cnt[s]) {
            mx = cnt[s];
            ans = 1;
        } else if (mx === cnt[s]) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[1399 Count Largest Group.go](./1399%20Count%20Largest%20Group.go)

```go
// @desc see:https://leetcode.com/problems/count-largest-group/description/

func countLargestGroup(n int) (ans int) {
	cnt := [40]int{}
	mx := 0
	for i := 1; i <= n; i++ {
		s := 0
		for x := i; x > 0; x /= 10 {
			s += x % 10
		}
		cnt[s]++
		if mx < cnt[s] {
			mx = cnt[s]
			ans = 1
		} else if mx == cnt[s] {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[1399 Count Largest Group.rs](./1399%20Count%20Largest%20Group.rs)

```rust
// @desc see:https://leetcode.com/problems/count-largest-group/description/

impl Solution {
    pub fn count_largest_group(n: i32) -> i32 {
        let mut cnt = vec![0; 40];
        let mut ans = 0;
        let mut mx = 0;

        for i in 1..=n {
            let mut s = 0;
            let mut x = i;
            while x > 0 {
                s += x % 10;
                x /= 10;
            }
            cnt[s as usize] += 1;
            if mx < cnt[s as usize] {
                mx = cnt[s as usize];
                ans = 1;
            } else if mx == cnt[s as usize] {
                ans += 1;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1399](https://leetcode.cn/problems/count-largest-group/description/) · [LeetCode #1399](https://leetcode.com/problems/count-largest-group/description/)。
