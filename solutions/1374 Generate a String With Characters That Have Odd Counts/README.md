# [1374. 生成每种字符都是奇数个的字符串 (Generate a String With Characters That Have Odd Counts)](https://leetcode.cn/problems/generate-a-string-with-characters-that-have-odd-counts/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/generate-a-string-with-characters-that-have-odd-counts/description/) · [LeetCode 英文题面](https://leetcode.com/problems/generate-a-string-with-characters-that-have-odd-counts/description/) | 源码：[JavaScript](./1374%20Generate%20a%20String%20With%20Characters%20That%20Have%20Odd%20Counts.js) · [Go](./1374%20Generate%20a%20String%20With%20Characters%20That%20Have%20Odd%20Counts.go) · [Rust](./1374%20Generate%20a%20String%20With%20Characters%20That%20Have%20Odd%20Counts.rs)

## 题目描述

<p>给你一个整数 <code>n</code>，请你返回一个含<em> <code>n</code> </em>个字符的字符串，其中每种字符在该字符串中都恰好出现 <strong>奇数次</strong> <em><strong>。</strong></em></p>

<p>返回的字符串必须只含小写英文字母。如果存在多个满足题目要求的字符串，则返回其中任意一个即可。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 4
<strong>输出：</strong>&quot;pppz&quot;
<strong>解释：</strong>&quot;pppz&quot; 是一个满足题目要求的字符串，因为 &#39;p&#39; 出现 3 次，且 &#39;z&#39; 出现 1 次。当然，还有很多其他字符串也满足题目要求，比如：&quot;ohhh&quot; 和 &quot;love&quot;。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 2
<strong>输出：</strong>&quot;xy&quot;
<strong>解释：</strong>&quot;xy&quot; 是一个满足题目要求的字符串，因为 &#39;x&#39; 和 &#39;y&#39; 各出现 1 次。当然，还有很多其他字符串也满足题目要求，比如：&quot;ag&quot; 和 &quot;ur&quot;。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>n = 7
<strong>输出：</strong>&quot;holasss&quot;
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 500</code></li>
</ul>

## 解题思路（中文）

### 方法一：构造

> **思考**
>
> 构造长为 $n$ 的串，使每个出现过的字符次数均为奇数。 $n$ 为奇数时 $n$ 个 `'a'` 已满足；为偶数时，奇数个 `'a'` 再加一个 `'b'`，两种字符次数都是奇数。

如果 $n$ 为奇数，那么直接构造 $n$ 个 `'a'` 即可。

如果 $n$ 为偶数，那么构造 $n-1$ 个 `'a'` 和 $1$ 个 `'b'` 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串长度。

## Solution Explanation (English)

### Solution 1: Construction

> **Thinking**
>
> Build a string of length $n$ in which every used letter occurs an odd number of times. Odd $n$ is $n$ copies of `'a'`. Even $n$ is $n-1$ `'a'`s plus one `'b'`, so both counts stay odd.

If $n$ is odd, then we can directly construct a string with $n$ `'a'` characters.

If $n$ is even, then we can construct a string with $n-1$ `'a'` characters and $1$ `'b'` character.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标长度 n"]) --> A{"n 是否为偶数?"}
    A -->|"是"| B["构造 n-1 个 a 与 1 个 b"]
    A -->|"否"| C["构造 n 个 a"]
    B --> Z(["返回拼接后的字符串"])
    C --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1374 Generate a String With Characters That Have Odd Counts.js](./1374%20Generate%20a%20String%20With%20Characters%20That%20Have%20Odd%20Counts.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/generate-a-string-with-characters-that-have-odd-counts/description/
 */

/**
 * @param {number} n
 * @return {string}
 */
function generateTheString(n) {
    const ans = Array(n).fill('a');
    if (n % 2 === 0) {
        ans[0] = 'b';
    }
    return ans.join('');
}
```

### Go

> 源码：[1374 Generate a String With Characters That Have Odd Counts.go](./1374%20Generate%20a%20String%20With%20Characters%20That%20Have%20Odd%20Counts.go)

```go
// @desc see:https://leetcode.com/problems/generate-a-string-with-characters-that-have-odd-counts/description/

func generateTheString(n int) string {
	ans := strings.Repeat("a", n-1)
	if n%2 == 0 {
		ans += "b"
	} else {
		ans += "a"
	}
	return ans
}
```

### Rust

> 源码：[1374 Generate a String With Characters That Have Odd Counts.rs](./1374%20Generate%20a%20String%20With%20Characters%20That%20Have%20Odd%20Counts.rs)

```rust
// @desc see:https://leetcode.com/problems/generate-a-string-with-characters-that-have-odd-counts/description/

use std::iter;

impl Solution {
    pub fn generate_the_string(n: i32) -> String {
        let n = n as usize;
        let mut result = String::with_capacity(n);

        if n.is_multiple_of(2) {
            result.extend(iter::repeat_n('a', n - 1));
            result.push('b');
        } else {
            result.extend(iter::repeat_n('a', n));
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1374](https://leetcode.cn/problems/generate-a-string-with-characters-that-have-odd-counts/description/) · [LeetCode #1374](https://leetcode.com/problems/generate-a-string-with-characters-that-have-odd-counts/description/)。
