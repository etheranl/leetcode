# [2609. 最长平衡子字符串 (Find the Longest Balanced Substring of a Binary String)](https://leetcode.cn/problems/find-the-longest-balanced-substring-of-a-binary-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-longest-balanced-substring-of-a-binary-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-longest-balanced-substring-of-a-binary-string/description/) | 源码：[JavaScript](./2609%20Find%20the%20Longest%20Balanced%20Substring%20of%20a%20Binary%20String.js) · [Go](./2609%20Find%20the%20Longest%20Balanced%20Substring%20of%20a%20Binary%20String.go) · [Rust](./2609%20Find%20the%20Longest%20Balanced%20Substring%20of%20a%20Binary%20String.rs)

## 题目描述

<p>给你一个仅由 <code>0</code> 和 <code>1</code> 组成的二进制字符串 <code>s</code> 。<span style="">&nbsp;</span><span style="">&nbsp;</span></p>

<p>如果子字符串中 <strong>所有的<span style=""> </span></strong><code><span style="">0</span></code><strong><span style=""> </span>都在 </strong><code>1</code><strong> 之前</strong> 且其中 <code>0</code> 的数量等于 <code>1</code> 的数量，则认为 <code>s</code> 的这个子字符串是平衡子字符串。请注意，空子字符串也视作平衡子字符串。<span style="">&nbsp;</span></p>

<p>返回&nbsp;<span style=""> </span><code>s</code> 中最长的平衡子字符串长度。</p>

<p>子字符串是字符串中的一个连续字符序列。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "01000111"
<strong>输出：</strong>6
<strong>解释：</strong>最长的平衡子字符串是 "000111" ，长度为 6 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "00111"
<strong>输出：</strong>4
<strong>解释：</strong>最长的平衡子字符串是 "0011" ，长度为 <span style="">&nbsp;</span>4 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "111"
<strong>输出：</strong>0
<strong>解释：</strong>除了空子字符串之外不存在其他平衡子字符串，所以答案为 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 50</code></li>
	<li><code>'0' &lt;= s[i] &lt;= '1'</code></li>
</ul>

## 解题思路（中文）

### 方法一：暴力枚举

> **思考**
>
> 平衡子串形态固定为若干 $0$ 后接同样多的 $1$。 $n \le 50$，枚举全部 $O(n^2)$ 子串再 $O(n)$ 检查，总时间 $O(n^3)$ 可通过。
>
> 对每个区间统计 $1$ 的个数，并保证所有 $0$ 都出现在第一个 $1$ 之前，且 $1$ 的个数恰为长度一半。

注意到数据范围很小，因此，我们可以枚举所有的子串 $s[i..j]$，检查其是否为平衡子串，如果是，则更新答案。

时间复杂度 $O(n^3)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Brute force

> **Thinking**
>
> A balanced substring is zeros followed by the same number of ones. $n \le 50$ allows enumerating $O(n^2)$ substrings and scanning each in $O(n)$.
>
> For every interval we count ones, require every zero to precede the first one, and require the one-count to be exactly half the length.

Since the range of $n$ is small, we can enumerate all substrings $s[i..j]$ to check if it is a balanced string. If so, update the answer.

The time complexity is $O(n^3)$, and the space complexity is $O(1)$, where $n$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制字符串 s"]) --> A["双重循环枚举子串区间 [i, j]"]
    A --> B["扫描子串统计 '1' 数量 cnt 并检查合法性"]
    B --> C{"遇 '0' 时已有 cnt 大于 0?"}
    C -->|"是"| D["非平衡串跳过"]
    C -->|"否"| E{"2 × cnt 等于 j - i + 1?"}
    E -->|"是"| F["更新最大长度 ans = max(ans, j - i + 1)"]
    E -->|"否"| D
    D -->|"继续枚举"| A
    F -->|"继续枚举"| A
    A -->|"枚举完成"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2609 Find the Longest Balanced Substring of a Binary String.js](./2609%20Find%20the%20Longest%20Balanced%20Substring%20of%20a%20Binary%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-longest-balanced-substring-of-a-binary-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function findTheLongestBalancedSubstring(s) {
    const n = s.length;
    let ans = 0;
    const check = (i, j)=>{
        let cnt = 0;
        for(let k = i; k <= j; ++k){
            if (s[k] === '1') {
                ++cnt;
            } else if (cnt > 0) {
                return false;
            }
        }
        return cnt * 2 === j - i + 1;
    };
    for(let i = 0; i < n; ++i){
        for(let j = i + 1; j < n; j += 2){
            if (check(i, j)) {
                ans = Math.max(ans, j - i + 1);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2609 Find the Longest Balanced Substring of a Binary String.go](./2609%20Find%20the%20Longest%20Balanced%20Substring%20of%20a%20Binary%20String.go)

```go
// @desc see:https://leetcode.com/problems/find-the-longest-balanced-substring-of-a-binary-string/description/

func findTheLongestBalancedSubstring(s string) (ans int) {
	n := len(s)
	check := func(i, j int) bool {
		cnt := 0
		for k := i; k <= j; k++ {
			if s[k] == '1' {
				cnt++
			} else if cnt > 0 {
				return false
			}
		}
		return cnt*2 == j-i+1
	}
	for i := 0; i < n; i++ {
		for j := i + 1; j < n; j++ {
			if check(i, j) {
				ans = max(ans, j-i+1)
			}
		}
	}
	return
}
```

### Rust

> 源码：[2609 Find the Longest Balanced Substring of a Binary String.rs](./2609%20Find%20the%20Longest%20Balanced%20Substring%20of%20a%20Binary%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-longest-balanced-substring-of-a-binary-string/description/

impl Solution {
    pub fn find_the_longest_balanced_substring(s: String) -> i32 {
        let check = |i: usize, j: usize| -> bool {
            let mut cnt = 0;

            for k in i..=j {
                if s.as_bytes()[k] == b'1' {
                    cnt += 1;
                } else if cnt > 0 {
                    return false;
                }
            }

            cnt * 2 == j - i + 1
        };

        let mut ans = 0;
        let n = s.len();
        for i in 0..n - 1 {
            for j in (i + 1..n).rev() {
                if j - i + 1 < ans {
                    break;
                }

                if check(i, j) {
                    ans = std::cmp::max(ans, j - i + 1);
                    break;
                }
            }
        }

        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2609](https://leetcode.cn/problems/find-the-longest-balanced-substring-of-a-binary-string/description/) · [LeetCode #2609](https://leetcode.com/problems/find-the-longest-balanced-substring-of-a-binary-string/description/)。
