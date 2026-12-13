# [3491. 电话号码前缀 (Phone Number Prefix) 🔒](https://leetcode.cn/problems/phone-number-prefix/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字典树`、`数组`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/phone-number-prefix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/phone-number-prefix/description/) | 源码：[JavaScript](./3491%20Phone%20Number%20Prefix.js) · [Go](./3491%20Phone%20Number%20Prefix.go) · [Rust](./3491%20Phone%20Number%20Prefix.rs)

## 题目描述

<p>给定一个字符串数组&nbsp;<code>numbers</code>&nbsp;表示电话号码。如果没有电话号码是任何其他电话号码的前缀，则返回 <code>true</code>；否则，返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">numbers = ["1","2","4","3"]</span></p>

<p><span class="example-io"><b>输出：</b>true</span></p>

<p><strong>解释：</strong></p>

<p>没有数字是其它数字的前缀，所以输出为&nbsp;<code>true</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>numbers = ["001","007","15","00153"]</span></p>

<p><span class="example-io"><b>输出：</b>false</span></p>

<p><b>解释：</b></p>

<p>字符串&nbsp;<code>"001"</code>&nbsp;是字符串&nbsp;<code>"00153"</code>&nbsp;的前缀。因此，输出是&nbsp;<code>false</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= numbers.length &lt;= 50</code></li>
	<li><code>1 &lt;= numbers[i].length &lt;= 50</code></li>
	<li>所有数字只包含&nbsp;<code>'0'</code> 到&nbsp;<code>'9'</code>&nbsp;的数位。</li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 前缀判断

> **思考**
>
> 判断是否有号码是另一号码的前缀。至多 $50$ 个串，长度 $50$，排序后两两检查即可。
>
> 短串才可能成为长串的前缀，先按长度排序，检查时只需看它左边更短的串。
>
> 对每个 $s$ 判断 $\textit{numbers}[:i]$ 中是否有 $t$ 使 $s.\textit{startswith}(t)$。有则返回假。

我们可以先对 $\textit{numbers}$ 数组按照字符串长度进行排序，然后遍历数组中的每一个字符串 $s$，判断此前是否有字符串 $t$ 是 $s$ 的前缀，如果有，说明存在一个字符串是另一个字符串的前缀，返回 $\textit{false}$。如果遍历完所有字符串都没有找到前缀关系，返回 $\textit{true}$。

时间复杂度 $O(n^2m + n \log n)$，空间复杂度 $O(m + \log n)$。其中 $n$ 是 $\textit{numbers}$ 数组的长度，而 $m$ 是 $\textit{numbers}$ 数组中字符串的平均长度。

## Solution Explanation (English)

### Solution 1: Sorting + Prefix Checking

> **Thinking**
>
> We ask whether any number is a prefix of another. At most $50$ strings of length $50$, so a sort plus pairwise checks suffice.
>
> Only a shorter string can be a prefix, so we sort by length and compare each $s$ with the ones on its left.
>
> If any earlier $t$ satisfies $s.\textit{startswith}(t)$, return false.

We can first sort the array $\textit{numbers}$ based on the length of strings. Then, we iterate through each string $s$ in the array and check if there is any previous string $t$ that is a prefix of $s$. If such a string exists, it means there is a string that is a prefix of another string, so we return $\textit{false}$. If we have checked all strings and haven't found any prefix relationships, we return $\textit{true}$.

The time complexity is $O(n^2m + n \log n)$, and the space complexity is $O(m + \log n)$, where $n$ is the length of the array $\textit{numbers}$, and $m$ is the average length of strings in the array $\textit{numbers}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入电话号码数组 numbers"]) --> A["将所有号码按字符串长度升序排序"]
    A --> B["外层遍历下标 i，内层枚举更短串 j 小于 i"]
    B --> C{"numbers[i] 以 numbers[j] 开头?"}
    C -->|"是"| D(["存在前缀关系，返回 false"])
    C -->|"否"| B
    B -->|"全部无冲突"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3491 Phone Number Prefix.js](./3491%20Phone%20Number%20Prefix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/phone-number-prefix/description/
 */

function phonePrefix(numbers) {
    numbers.sort((a, b)=>a.length - b.length);
    for(let i = 0; i < numbers.length; i++){
        for(let j = 0; j < i; j++){
            if (numbers[i].startsWith(numbers[j])) {
                return false;
            }
        }
    }
    return true;
}
```

### Go

> 源码：[3491 Phone Number Prefix.go](./3491%20Phone%20Number%20Prefix.go)

```go
// @desc see:https://leetcode.com/problems/phone-number-prefix/description/

func phonePrefix(numbers []string) bool {
	sort.Slice(numbers, func(i, j int) bool {
		return len(numbers[i]) < len(numbers[j])
	})
	for i, s := range numbers {
		for _, t := range numbers[:i] {
			if strings.HasPrefix(s, t) {
				return false
			}
		}
	}
	return true
}
```

### Rust

> 源码：[3491 Phone Number Prefix.rs](./3491%20Phone%20Number%20Prefix.rs)

```rust
// @desc see:https://leetcode.com/problems/phone-number-prefix/description/

impl Solution {
    pub fn phone_prefix(mut numbers: Vec<String>) -> bool {
        numbers.sort();
        !numbers.windows(2).any(|w| w[1].starts_with(&w[0]))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3491](https://leetcode.cn/problems/phone-number-prefix/description/) · [LeetCode #3491](https://leetcode.com/problems/phone-number-prefix/description/)。
