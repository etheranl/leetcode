# [2109. 向字符串添加空格 (Adding Spaces to a String)](https://leetcode.cn/problems/adding-spaces-to-a-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/adding-spaces-to-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/adding-spaces-to-a-string/description/) | 源码：[JavaScript](./2109%20Adding%20Spaces%20to%20a%20String.js) · [Go](./2109%20Adding%20Spaces%20to%20a%20String.go) · [Rust](./2109%20Adding%20Spaces%20to%20a%20String.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的字符串 <code>s</code> ，以及一个下标从 <strong>0</strong> 开始的整数数组 <code>spaces</code> 。</p>

<p>数组 <code>spaces</code> 描述原字符串中需要添加空格的下标。每个空格都应该插入到给定索引处的字符值 <strong>之前</strong> 。</p>

<ul>
	<li>例如，<code>s = "EnjoyYourCoffee"</code> 且 <code>spaces = [5, 9]</code> ，那么我们需要在 <code>'Y'</code> 和 <code>'C'</code> 之前添加空格，这两个字符分别位于下标 <code>5</code> 和下标 <code>9</code> 。因此，最终得到 <code>"Enjoy <em><strong>Y</strong></em>our <em><strong>C</strong></em>offee"</code> 。</li>
</ul>

<p>请你添加空格，并返回修改后的字符串<em>。</em></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "LeetcodeHelpsMeLearn", spaces = [8,13,15]
<strong>输出：</strong>"Leetcode Helps Me Learn"
<strong>解释：</strong>
下标 8、13 和 15 对应 "Leetcode<em><strong>H</strong></em>elps<em><strong>M</strong></em>e<em><strong>L</strong></em>earn" 中加粗斜体字符。
接着在这些字符前添加空格。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "icodeinpython", spaces = [1,5,7,9]
<strong>输出：</strong>"i code in py thon"
<strong>解释：</strong>
下标 1、5、7 和 9 对应 "i<em><strong>c</strong></em>ode<em><strong>i</strong></em>n<em><strong>p</strong></em>y<em><strong>t</strong></em>hon" 中加粗斜体字符。
接着在这些字符前添加空格。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "spacing", spaces = [0,1,2,3,4,5,6]
<strong>输出：</strong>" s p a c i n g"
<strong>解释：</strong>
字符串的第一个字符前可以添加空格。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 3 * 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由大小写英文字母组成</li>
	<li><code>1 &lt;= spaces.length &lt;= 3 * 10<sup>5</sup></code></li>
	<li><code>0 &lt;= spaces[i] &lt;= s.length - 1</code></li>
	<li><code>spaces</code> 中的所有值 <strong>严格递增</strong></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 要在给定下标处插入空格且保持原相对顺序。若每次对字符串做插入，后面字符反复移动，总代价可达二次。
>
> $\textit{spaces}$ 已递增，与 $s$ 的下标同步扫描即可在线性时间内决定每个位置是否先写空格。
>
> 用指针 $j$ 指向下一个空格位置，遍历 $s$ 时若当前下标等于 $\textit{spaces}[j]$ 则先追加空格，再追加字符，最后拼接。

我们可以用双指针 $i$ 和 $j$ 分别指向字符串 $s$ 和数组 $\textit{spaces}$ 的头部，然后从头到尾遍历字符串 $s$，当 $i$ 等于 $\textit{spaces}[j]$ 时，我们往结果字符串中添加一个空格，然后 $j$ 自增 $1$。接下来，我们将 $s[i]$ 添加到结果字符串中，然后 $i$ 自增 $1$。继续这个过程，直到遍历完字符串 $s$。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是字符串 $s$ 和数组 $\textit{spaces}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> Spaces must be inserted at given indices without changing the relative order of $s$. Inserting into a string in place would shift the suffix repeatedly and can become quadratic.
>
> $\textit{spaces}$ is increasing, so it can be consumed in lockstep with the indices of $s$ in linear time.
>
> A pointer $j$ marks the next space. While scanning $s$, if the current index equals $\textit{spaces}[j]$ we append a space first, then the character, and finally join the buffer.

We can use two pointers $i$ and $j$ to point to the beginning of the string $s$ and the array $\textit{spaces}$, respectively. Then, we iterate through the string $s$ from the beginning to the end. When $i$ equals $\textit{spaces}[j]$, we add a space to the result string, and then increment $j$ by $1$. Next, we add $s[i]$ to the result string, and then increment $i$ by $1$. We continue this process until we have iterated through the entire string $s$.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the lengths of the string $s$ and the array $\textit{spaces}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 s 与递增下标 spaces, 初始化 ans 与指针 j = 0"]) --> A["遍历字符串下标 i = 0 到 s.length - 1"]
    A --> B{"j 小于 spaces.length 且 i 等于 spaces[j]?"}
    B -->|"是"| C["向 ans 追加空格, j 加 1"]
    C --> D["向 ans 追加字符 s[i]"]
    B -->|"否"| D
    D --> E{"s 遍历完成?"}
    E -->|"否"| A
    E -->|"是"| Z(["拼接 ans 为字符串并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2109 Adding Spaces to a String.js](./2109%20Adding%20Spaces%20to%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/adding-spaces-to-a-string/description/
 */

/**
 * @param {string} s
 * @param {number[]} spaces
 * @return {string}
 */
function addSpaces(s, spaces) {
    const ans = [];
    for(let i = 0, j = 0; i < s.length; i++){
        if (i === spaces[j]) {
            ans.push(' ');
            j++;
        }
        ans.push(s[i]);
    }
    return ans.join('');
}
```

### Go

> 源码：[2109 Adding Spaces to a String.go](./2109%20Adding%20Spaces%20to%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/adding-spaces-to-a-string/description/

func addSpaces(s string, spaces []int) string {
	var ans []byte
	for i, j := 0, 0; i < len(s); i++ {
		if j < len(spaces) && i == spaces[j] {
			ans = append(ans, ' ')
			j++
		}
		ans = append(ans, s[i])
	}
	return string(ans)
}
```

### Rust

> 源码：[2109 Adding Spaces to a String.rs](./2109%20Adding%20Spaces%20to%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/adding-spaces-to-a-string/description/

impl Solution {
    pub fn add_spaces(s: String, indices: Vec<i32>) -> String {
        let mut result = String::with_capacity(s.len() + indices.len());
        let mut prev_end = 0;

        for i in indices {
            let i = i.cast_unsigned() as usize;

            result.push_str(&s[prev_end..i]);
            result.push(' ');
            prev_end = i;
        }

        result.push_str(&s[prev_end..s.len()]);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2109](https://leetcode.cn/problems/adding-spaces-to-a-string/description/) · [LeetCode #2109](https://leetcode.com/problems/adding-spaces-to-a-string/description/)。
