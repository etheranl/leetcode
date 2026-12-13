# [2710. 移除字符串中的尾随零 (Remove Trailing Zeros From a String)](https://leetcode.cn/problems/remove-trailing-zeros-from-a-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-trailing-zeros-from-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-trailing-zeros-from-a-string/description/) | 源码：[JavaScript](./2710%20Remove%20Trailing%20Zeros%20From%20a%20String.js) · [Go](./2710%20Remove%20Trailing%20Zeros%20From%20a%20String.go) · [Rust](./2710%20Remove%20Trailing%20Zeros%20From%20a%20String.rs)

## 题目描述

<p>给你一个用字符串表示的正整数 <code>num</code> ，请你以字符串形式返回不含尾随零的整数<em> </em><code>num</code><em> </em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>num = "51230100"
<strong>输出：</strong>"512301"
<strong>解释：</strong>整数 "51230100" 有 2 个尾随零，移除并返回整数 "512301" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>num = "123"
<strong>输出：</strong>"123"
<strong>解释：</strong>整数 "123" 不含尾随零，返回整数 "123" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num.length &lt;= 1000</code></li>
	<li><code>num</code> 仅由数字 <code>0</code> 到 <code>9</code> 组成</li>
	<li><code>num</code> 不含前导零</li>
</ul>

## 解题思路（中文）

### 方法一：遍历

> **思考**
>
> 只需去掉十进制表示末尾的 $0$，中间与开头的 $0$ 都要保留。从左扫描无法在见到末尾前判断哪些 $0$ 该删。
>
> 从右剥掉连续的 $0$ 即得结果，对应一次 $\textit{rstrip}$。

我们可以从后往前遍历字符串，遇到第一个不是 `0` 的字符时停止遍历，然后返回从头开始到这个字符的子串。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Traversal

> **Thinking**
>
> Only trailing zeros of the decimal representation should be removed; zeros in the middle or at the front stay. A left-to-right scan cannot tell which zeros are trailing until the end is known.
>
> Stripping consecutive zeros from the right is exactly $\textit{rstrip}$.

We can traverse the string from the end to the beginning, stopping when we encounter the first character that is not `0`. Then, we return the substring from the beginning to this character.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字字符串 num"]) --> A["设下标指针 i = num.length - 1"]
    A --> B{"num[i] == '0'?"}
    B -->|"是"| C["指针左移 --i"]
    C --> B
    B -->|"否"| D["截取前缀 num.substring(0, i + 1)"]
    D --> Z(["返回去除尾随零后的字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2710 Remove Trailing Zeros From a String.js](./2710%20Remove%20Trailing%20Zeros%20From%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-trailing-zeros-from-a-string/description/
 */

/**
 * @param {string} num
 * @return {string}
 */
function removeTrailingZeros(num) {
    let i = num.length - 1;
    while(num[i] === '0'){
        --i;
    }
    return num.substring(0, i + 1);
}
```

### Go

> 源码：[2710 Remove Trailing Zeros From a String.go](./2710%20Remove%20Trailing%20Zeros%20From%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/remove-trailing-zeros-from-a-string/description/

func removeTrailingZeros(num string) string {
	i := len(num) - 1
	for num[i] == '0' {
		i--
	}
	return num[:i+1]
}
```

### Rust

> 源码：[2710 Remove Trailing Zeros From a String.rs](./2710%20Remove%20Trailing%20Zeros%20From%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-trailing-zeros-from-a-string/description/

impl Solution {
    pub fn remove_trailing_zeros(num: String) -> String {
        let mut i = num.len() - 1;

        while num.chars().nth(i) == Some('0') {
            i -= 1;
        }

        num[..i + 1].to_string()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2710](https://leetcode.cn/problems/remove-trailing-zeros-from-a-string/description/) · [LeetCode #2710](https://leetcode.com/problems/remove-trailing-zeros-from-a-string/description/)。
