# [2259. 移除指定数字得到的最大结果 (Remove Digit From Number to Maximize Result)](https://leetcode.cn/problems/remove-digit-from-number-to-maximize-result/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-digit-from-number-to-maximize-result/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-digit-from-number-to-maximize-result/description/) | 源码：[JavaScript](./2259%20Remove%20Digit%20From%20Number%20to%20Maximize%20Result.js) · [Go](./2259%20Remove%20Digit%20From%20Number%20to%20Maximize%20Result.go) · [Rust](./2259%20Remove%20Digit%20From%20Number%20to%20Maximize%20Result.rs)

## 题目描述

<p>给你一个表示某个正整数的字符串 <code>number</code> 和一个字符 <code>digit</code> 。</p>

<p>从 <code>number</code> 中 <strong>恰好</strong> 移除 <strong>一个</strong> 等于&nbsp;<code>digit</code> 的字符后，找出并返回按 <strong>十进制</strong> 表示 <strong>最大</strong> 的结果字符串。生成的测试用例满足 <code>digit</code> 在 <code>number</code> 中出现至少一次。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>number = "123", digit = '3'
<strong>输出：</strong>"12"
<strong>解释：</strong>"123" 中只有一个 '3' ，在移除 '3' 之后，结果为 "12" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>number = "1231", digit = '1'
<strong>输出：</strong>"231"
<strong>解释：</strong>可以移除第一个 '1' 得到 "231" 或者移除第二个 '1' 得到 "123" 。
由于 231 &gt; 123 ，返回 "231" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>number = "551", digit = '5'
<strong>输出：</strong>"51"
<strong>解释：</strong>可以从 "551" 中移除第一个或者第二个 '5' 。
两种方案的结果都是 "51" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= number.length &lt;= 100</code></li>
	<li><code>number</code> 由数字 <code>'1'</code> 到 <code>'9'</code> 组成</li>
	<li><code>digit</code> 是 <code>'1'</code> 到 <code>'9'</code> 中的一个数字</li>
	<li><code>digit</code> 在 <code>number</code> 中出现至少一次</li>
</ul>

## 解题思路（中文）

### 方法一：暴力枚举

> **思考**
>
> 必须删去恰好一个给定数字，使剩下的十进制串最大。长度不超过 $100$，每种删除位置拼出新串再取最大即可。
>
> 枚举所有等于 $\textit{digit}$ 的下标 $i$，比较 $\textit{number}[:i]+\textit{number}[i+1:]$。字符串比较与数值比较一致。

我们可以枚举字符串 $\textit{number}$ 的所有位置 $i$，如果 $\textit{number}[i] = \textit{digit}$，那么我们取 $\textit{number}$ 的前缀 $\textit{number}[0:i]$ 和后缀 $\textit{number}[i+1:]$ 拼接起来，即为移除 $\textit{number}[i]$ 后的结果。我们取所有可能的结果中最大的即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $\textit{number}$ 的长度。

## Solution Explanation (English)

### Solution 1: Brute Force Enumeration

> **Thinking**
>
> We must delete exactly one occurrence of a given digit to maximize the remaining decimal string. The length is at most $100$, so building the string for every deletion is enough.
>
> Enumerate indices $i$ equal to $\textit{digit}$ and take the maximum of $\textit{number}[:i]+\textit{number}[i+1:]$. Lexicographic order matches numeric order.

We can enumerate all positions $i$ in the string $\textit{number}$. If $\textit{number}[i] = \textit{digit}$, we take the prefix $\textit{number}[0:i]$ and the suffix $\textit{number}[i+1:]$ of $\textit{number}$ and concatenate them. This gives the result after removing $\textit{number}[i]$. We then take the maximum of all possible results.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the string $\textit{number}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 number 与 digit"]) --> A["从左向右扫描下标 i"]
    A --> B{"number[i] == digit?"}
    B -->|"是"| C["更新最后位置 last = i"]
    B -->|"否"| A
    C --> D{"number[i] 小于 number[i+1]?"}
    D -->|"是"| E["删去当前位置最赚，提前跳出"]
    D -->|"否"| A
    E --> Z(["拼接去掉 last 字符的新串并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2259 Remove Digit From Number to Maximize Result.js](./2259%20Remove%20Digit%20From%20Number%20to%20Maximize%20Result.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-digit-from-number-to-maximize-result/description/
 */

/**
 * @param {string} number
 * @param {character} digit
 * @return {string}
 */
function removeDigit(number, digit) {
    const n = number.length;
    let last = -1;
    for(let i = 0; i < n; ++i){
        if (number[i] === digit) {
            last = i;
            if (i + 1 < n && number[i] < number[i + 1]) {
                break;
            }
        }
    }
    return number.substring(0, last) + number.substring(last + 1);
}
```

### Go

> 源码：[2259 Remove Digit From Number to Maximize Result.go](./2259%20Remove%20Digit%20From%20Number%20to%20Maximize%20Result.go)

```go
// @desc see:https://leetcode.com/problems/remove-digit-from-number-to-maximize-result/description/

func removeDigit(number string, digit byte) string {
	ans := "0"
	for i, d := range number {
		if d == rune(digit) {
			t := number[:i] + number[i+1:]
			if strings.Compare(ans, t) < 0 {
				ans = t
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[2259 Remove Digit From Number to Maximize Result.rs](./2259%20Remove%20Digit%20From%20Number%20to%20Maximize%20Result.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-digit-from-number-to-maximize-result/description/

impl Solution {
    pub fn remove_digit(number: String, digit: char) -> String {
        let digit = digit as u8;
        let mut iter = number.bytes().enumerate();
        let mut remove = 0;

        'outer: while let Some((mut i, mut left)) = iter.next() {
            while left == digit {
                remove = i;

                if let Some((j, right)) = iter.next() {
                    if left < right {
                        break 'outer;
                    }

                    i = j;
                    left = right;
                } else {
                    break 'outer;
                }
            }
        }

        let mut number = number;

        number.remove(remove);

        number
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2259](https://leetcode.cn/problems/remove-digit-from-number-to-maximize-result/description/) · [LeetCode #2259](https://leetcode.com/problems/remove-digit-from-number-to-maximize-result/description/)。
