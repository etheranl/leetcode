# [434. 字符串中的单词数 (Number of Segments in a String)](https://leetcode.cn/problems/number-of-segments-in-a-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-segments-in-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-segments-in-a-string/description/) | 源码：[JavaScript](./434%20Number%20of%20Segments%20in%20a%20String.js) · [Go](./434%20Number%20of%20Segments%20in%20a%20String.go) · [Rust](./434%20Number%20of%20Segments%20in%20a%20String.rs)

## 题目描述

<p>统计字符串中的单词个数，这里的单词指的是连续的不是空格的字符。</p>

<p>请注意，你可以假定字符串里不包括任何不可打印的字符。</p>

<p><strong>示例:</strong></p>

<pre><strong>输入:</strong> &quot;Hello, my name is John&quot;
<strong>输出:</strong> 5
<strong>解释: </strong>这里的单词是指连续的不是空格的字符，所以 &quot;Hello,&quot; 算作 1 个单词。
</pre>

## 解题思路（中文）

### 方法一：字符串分割

> **思考**
>
> 段由空格分隔。手写扫描要处理首尾与连续空格； $\texttt{split}$ 默认按空白切开并丢掉空段，直接得到段数。
>
> 语言库一次遍历即可，适合作为第一解。

我们将字符串 $s$ 按照空格进行分割，然后统计不为空的单词个数。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: String Splitting

> **Thinking**
>
> Segments are blank-separated. A hand-written scan must handle leading, trailing, and repeated spaces. $\texttt{split}$ already drops empty pieces, so its length is the answer.
>
> The library walk is a fine first solution.

We split the string $s$ by spaces and then count the number of non-empty words.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化单词计数器 count = 0"]
    A --> B["从下标 0 到 n - 1 遍历字符 s[i]"]
    B --> C{"s[i] 非空且位于首部或前一位为空格?"}
    C -->|"是"| D["计数器 count 加 1"]
    C -->|"否"| E["保持 count 不变"]
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["返回 count"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[434 Number of Segments in a String.js](./434%20Number%20of%20Segments%20in%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-segments-in-a-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var countSegments = function (s) {
  let count = 0;
  for (let i = 0; i < s.length; i++) if (s[i] !== ' ' && (i === 0 || s[i - 1] === ' ')) count++;
  return count;
};
```

### Go

> 源码：[434 Number of Segments in a String.go](./434%20Number%20of%20Segments%20in%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/number-of-segments-in-a-string/description/

func countSegments(s string) int {
	ans := 0
	for _, t := range strings.Split(s, " ") {
		if len(t) > 0 {
			ans++
		}
	}
	return ans
}
```

### Rust

> 源码：[434 Number of Segments in a String.rs](./434%20Number%20of%20Segments%20in%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-segments-in-a-string/description/

impl Solution {
    pub fn count_segments(s: String) -> i32 {
        s.split_ascii_whitespace().count() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #434](https://leetcode.cn/problems/number-of-segments-in-a-string/description/) · [LeetCode #434](https://leetcode.com/problems/number-of-segments-in-a-string/description/)。
