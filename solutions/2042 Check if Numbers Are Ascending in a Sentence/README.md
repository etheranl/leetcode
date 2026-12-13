# [2042. 检查句子中的数字是否递增 (Check if Numbers Are Ascending in a Sentence)](https://leetcode.cn/problems/check-if-numbers-are-ascending-in-a-sentence/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-numbers-are-ascending-in-a-sentence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-numbers-are-ascending-in-a-sentence/description/) | 源码：[JavaScript](./2042%20Check%20if%20Numbers%20Are%20Ascending%20in%20a%20Sentence.js) · [Go](./2042%20Check%20if%20Numbers%20Are%20Ascending%20in%20a%20Sentence.go) · [Rust](./2042%20Check%20if%20Numbers%20Are%20Ascending%20in%20a%20Sentence.rs)

## 题目描述

<p>句子是由若干 <strong>token</strong> 组成的一个列表，<strong>token</strong> 间用 <strong>单个</strong> 空格分隔，句子没有前导或尾随空格。每个 token 要么是一个由数字 <code>0-9</code> 组成的不含前导零的 <strong>正整数</strong>&nbsp;，要么是一个由小写英文字母组成的 <strong>单词</strong> 。</p>

<ul>
	<li>示例，<code>"a puppy has 2 eyes 4 legs"</code> 是一个由 7 个 token 组成的句子：<code>"2"</code> 和 <code>"4"</code> 是数字，其他像&nbsp;<code>"puppy"</code> 这样的 tokens 属于单词。</li>
</ul>

<p>给你一个表示句子的字符串 <code>s</code> ，你需要检查 <code>s</code> 中的 <strong>全部</strong> 数字是否从左到右严格递增（即，除了最后一个数字，<code>s</code> 中的 <strong>每个</strong> 数字都严格小于它 <strong>右侧</strong> 的数字）。</p>

<p>如果满足题目要求，返回 <code>true</code>&nbsp;，否则，返回<em> </em><code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="example-1" src="./images/example1.png" style="width: 637px; height: 48px;" /></p>

<pre>
<strong>输入：</strong>s = "1 box has 3 blue 4 red 6 green and 12 yellow marbles"
<strong>输出：</strong>true
<strong>解释：</strong>句子中的数字是：1, 3, 4, 6, 12 。
这些数字是按从左到右严格递增的 1 &lt; 3 &lt; 4 &lt; 6 &lt; 12 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "hello world 5 x 5"
<strong>输出：</strong>false
<strong>解释：</strong>句子中的数字是：<em><strong>5</strong></em>, <strong><em>5</em></strong> 。这些数字不是严格递增的。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="example-3" src="./images/example3.png" style="width: 794px; height: 48px;" /></p>

<pre>
<strong>输入：</strong>s = "sunset is at 7 51 pm overnight lows will be in the low 50 and 60 s"
<strong>输出：</strong>false
<strong>解释：</strong>s 中的数字是：7, <em><strong>51</strong></em>, <em><strong>50</strong></em>, 60 。这些数字不是严格递增的。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>s = "4 5 11 26"
<strong>输出：</strong>true
<strong>解释：</strong>s 中的数字是：4, 5, 11, 26 。
这些数字是按从左到右严格递增的：4 &lt; 5 &lt; 11 &lt; 26 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= s.length &lt;= 200</code></li>
	<li><code>s</code> 由小写英文字母、空格和数字 <code>0</code> 到 <code>9</code> 组成（包含 <code>0</code> 和 <code>9</code>）</li>
	<li><code>s</code> 中数字 token 的数目在 <code>2</code> 和 <code>100</code> 之间（包含 <code>2</code> 和 <code>100</code>）</li>
	<li><code>s</code> 中的 token 之间由单个空格分隔</li>
	<li><code>s</code> 中至少有 <strong>两个</strong> 数字</li>
	<li><code>s</code> 中的每个数字都是一个 <strong>小于</strong> <code>100</code> 的 <strong>正</strong> 数，且不含前导零</li>
	<li><code>s</code> 不含前导或尾随空格</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 句子长度 $\le 200$，按空格拆出 token 后只需检查数字是否严格递增。非数字 token 忽略。
>
> 维护上一个数字 $\textit{pre}$，当前数字 $\le \textit{pre}$ 则失败。全部通过则成功。

我们可以将字符串 $s$ 按空格分割成若干个单词。然后遍历每个单词，判断其是否为数字，若是数字，则将其转换为整数，与前一个数字比较，若不严格递增，返回 `false`，否则，将当前数字赋值给前一个数字，继续遍历。

遍历结束，说明字符串中的数字严格递增，返回 `true`。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The sentence is at most $200$ characters. After splitting on spaces, check that numeric tokens strictly increase and ignore the rest.
>
> Keep the previous number $\textit{pre}$; fail if the current value is $\le \textit{pre}$.

We can split the string $s$ into several words by spaces. Then, for each word, check if it is a number. If it is a number, convert it to an integer, compare it with the previous number. If it is not strictly increasing, return `false`. Otherwise, assign the current number to the previous number and continue the traversal.

If the traversal ends, it means that the numbers in the string are strictly increasing, so return `true`.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入句子字符串 s"]) --> A["按空格拆分为单词序列, 置 pre = -1"]
    A --> B["遍历当前单词并判断是否为数字"]
    B -->|"非数字"| B
    B -->|"数字 num"| C{"num ≤ pre?"}
    C -->|"是"| D(["返回 false"])
    C -->|"否"| E["更新 pre = num 继续遍历"]
    E --> B
    B -->|"遍历完成"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2042 Check if Numbers Are Ascending in a Sentence.js](./2042%20Check%20if%20Numbers%20Are%20Ascending%20in%20a%20Sentence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-numbers-are-ascending-in-a-sentence/description/
 */

/**
 * @param {string} s
 * @return {boolean}
 */
function areNumbersAscending(s) {
    let pre = -1;
    for (const cur of s.split(' ')){
        if (cur[0] <= '9') {
            const num = Number(cur);
            if (num <= pre) {
                return false;
            }
            pre = num;
        }
    }
    return true;
}
```

### Go

> 源码：[2042 Check if Numbers Are Ascending in a Sentence.go](./2042%20Check%20if%20Numbers%20Are%20Ascending%20in%20a%20Sentence.go)

```go
// @desc see:https://leetcode.com/problems/check-if-numbers-are-ascending-in-a-sentence/description/

func areNumbersAscending(s string) bool {
	pre := 0
	for _, t := range strings.Split(s, " ") {
		if t[0] <= '9' {
			cur, _ := strconv.Atoi(t)
			if pre >= cur {
				return false
			}
			pre = cur
		}
	}
	return true
}
```

### Rust

> 源码：[2042 Check if Numbers Are Ascending in a Sentence.rs](./2042%20Check%20if%20Numbers%20Are%20Ascending%20in%20a%20Sentence.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-numbers-are-ascending-in-a-sentence/description/

impl Solution {
    pub fn are_numbers_ascending(s: String) -> bool {
        let mut pre = -1;
        for cur in s.split(' ') {
            if cur.as_bytes()[0] <= b'9' {
                let num = cur.parse::<i32>().unwrap();
                if num <= pre {
                    return false;
                }
                pre = num;
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2042](https://leetcode.cn/problems/check-if-numbers-are-ascending-in-a-sentence/description/) · [LeetCode #2042](https://leetcode.com/problems/check-if-numbers-are-ascending-in-a-sentence/description/)。
