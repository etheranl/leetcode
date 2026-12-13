# [1933. 判断字符串是否可分解为值均等的子串 (Check if String Is Decomposable Into Value-Equal Substrings) 🔒](https://leetcode.cn/problems/check-if-string-is-decomposable-into-value-equal-substrings/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-string-is-decomposable-into-value-equal-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-string-is-decomposable-into-value-equal-substrings/description/) | 源码：[JavaScript](./1933%20Check%20if%20String%20Is%20Decomposable%20Into%20Value-Equal%20Substrings.js) · [Go](./1933%20Check%20if%20String%20Is%20Decomposable%20Into%20Value-Equal%20Substrings.go) · [Rust](./1933%20Check%20if%20String%20Is%20Decomposable%20Into%20Value-Equal%20Substrings.rs)

## 题目描述

<p>一个字符串的所有字符都是一样的，被称作等值字符串。</p>

<ul>
	<li>举例，<code>"1111"</code> 和 <code>"33" </code>就是等值字符串。</li>
	<li>相比之下，<code>"123"</code>就不是等值字符串。</li>
</ul>

<p>规则：给出一个数字字符串s，将字符串分解成一些等值字符串，如果有且仅有一个等值子字符串长度为2，其他的等值子字符串的长度都是3.</p>

<p>如果能够按照上面的规则分解字符串s，就返回真，否则返回假。</p>

<p>子串就是原字符串中连续的字符序列。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入:</strong> s = "000111000"
<strong>输出:</strong> false
<strong>解释: </strong> s只能被分解长度为3的等值子字符串。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入:</strong> s = "00011111222"
<strong>输出:</strong> true
<strong>解释: </strong>s 能被分解为 ["000","111","11","222"].
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入:</strong> s = "01110002223300"
<strong>输出:</strong> false
<strong>解释: </strong>一个不能被分解的原因是在开头有一个0.
</pre>

<p> </p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;</code><code>= 1000</code></li>
	<li><code>s</code> 仅包含数字。</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 等值段只能拆成长度 $2$ 或 $3$，且全局恰好一段长度为 $2$。枚举切分点为指数级，但同一字符必须连续处理。
>
> 双指针求出每段长度：模 $3$ 余 $1$ 无法拆成 $2$、 $3$；余 $2$ 则消耗唯一的长度 $2$ 段，出现两次即失败。
>
> 扫完后必须恰好用过一次余 $2$，否则不合法。

遍历字符串 $s$，用双指针 $i$ 和 $j$ 统计每个等值子字符串的长度。若长度模 $3$ 余 $1$，说明该子字符串长度不符合要求，返回 `false`；若长度模 $3$ 余 $2$，说明出现了长度为 $2$ 的子字符串，若此前已经出现过长度为 $2$ 的子字符串，返回 `false`，否则将 $j$ 的值赋给 $i$，继续遍历。

遍历结束后，判断是否出现过长度为 $2$ 的子字符串，若没有，返回 `false`，否则返回 `true`。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Equal-value pieces must have length $2$ or $3$, and exactly one piece of length $2$ is required. Searching cuts is exponential, but equal characters form contiguous runs.
>
> Two pointers measure each run: remainder $1$ modulo $3$ cannot be packed; remainder $2$ spends the unique length-$2$ piece and a second such run fails.
>
> After the scan we accept only if that remainder-$2$ run occurred once.

We traverse the string $s$, using two pointers $i$ and $j$ to count the length of each equal substring. If the length modulo $3$ is $1$, it means that the length of this substring does not meet the requirements, so we return `false`. If the length modulo $3$ is $2$, it means that a substring of length $2$ has appeared. If a substring of length $2$ has appeared before, return `false`, otherwise assign the value of $j$ to $i$ and continue to traverse.

After the traversal, check whether a substring of length $2$ has appeared. If not, return `false`, otherwise return `true`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字字符串 s"]) --> A["初始化双指针 i=0 与余 2 段计数 cnt2=0"]
    A --> B["推进右指针 j 统计当前连续相同字符长度 len = j - i"]
    B --> C{"len mod 3 等于 1 或 (等于 2 且 cnt2+1 大于 1)?"}
    C -->|"是"| D(["无法合法拆分，返回 false"])
    C -->|"否"| E["更新 cnt2 与 i = j"]
    E --> F{"字符串扫描完毕?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回 cnt2 是否恰好等于 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1933 Check if String Is Decomposable Into Value-Equal Substrings.js](./1933%20Check%20if%20String%20Is%20Decomposable%20Into%20Value-Equal%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-string-is-decomposable-into-value-equal-substrings/description/
 */

function isDecomposable(s) {
    const n = s.length;
    let cnt2 = 0;
    for(let i = 0; i < n;){
        let j = i;
        while(j < n && s[j] === s[i]){
            ++j;
        }
        if ((j - i) % 3 === 1) {
            return false;
        }
        if ((j - i) % 3 === 2 && ++cnt2 > 1) {
            return false;
        }
        i = j;
    }
    return cnt2 === 1;
}
```

### Go

> 源码：[1933 Check if String Is Decomposable Into Value-Equal Substrings.go](./1933%20Check%20if%20String%20Is%20Decomposable%20Into%20Value-Equal%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/check-if-string-is-decomposable-into-value-equal-substrings/description/

func isDecomposable(s string) bool {
	i, n := 0, len(s)
	cnt2 := 0
	for i < n {
		j := i
		for j < n && s[j] == s[i] {
			j++
		}
		if (j-i)%3 == 1 {
			return false
		}
		if (j-i)%3 == 2 {
			cnt2++
			if cnt2 > 1 {
				return false
			}
		}
		i = j
	}
	return cnt2 == 1
}
```

### Rust

> 源码：[1933 Check if String Is Decomposable Into Value-Equal Substrings.rs](./1933%20Check%20if%20String%20Is%20Decomposable%20Into%20Value-Equal%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-string-is-decomposable-into-value-equal-substrings/description/

impl Solution {
    pub fn is_decomposable(s: String) -> bool {
        let mut count = 0;
        let mut prev = ' ';
        let mut two = false;
        for c in s.chars() {
            dbg!(c);
            dbg!(count);
            if c == prev {
                count += 1;
            } else {
                if count % 3 == 1 {
                    return false;
                }
                if count % 3 == 2 {
                    if two {
                        return false;
                    } else {
                        two = true;
                    }
                }
                count = 1;
                prev = c;
            }
        }
        if count % 3 == 1 {
            return false;
        }
        if count % 3 == 2 {
            if two {
                return false;
            } else {
                two = true;
            }
        }
        two
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1933](https://leetcode.cn/problems/check-if-string-is-decomposable-into-value-equal-substrings/description/) · [LeetCode #1933](https://leetcode.com/problems/check-if-string-is-decomposable-into-value-equal-substrings/description/)。
