# [3228. 将 1 移动到末尾的最大操作次数 (Maximum Number of Operations to Move Ones to the End)](https://leetcode.cn/problems/maximum-number-of-operations-to-move-ones-to-the-end/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-operations-to-move-ones-to-the-end/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-operations-to-move-ones-to-the-end/description/) | 源码：[JavaScript](./3228%20Maximum%20Number%20of%20Operations%20to%20Move%20Ones%20to%20the%20End.js) · [Go](./3228%20Maximum%20Number%20of%20Operations%20to%20Move%20Ones%20to%20the%20End.go) · [Rust](./3228%20Maximum%20Number%20of%20Operations%20to%20Move%20Ones%20to%20the%20End.rs)

## 题目描述

<p>给你一个 <span data-keyword="binary-string">二进制字符串</span> <code>s</code>。</p>

<p>你可以对这个字符串执行 <strong>任意次</strong> 下述操作：</p>

<ul>
	<li>选择字符串中的任一下标 <code>i</code>（ <code>i + 1 &lt; s.length</code> ），该下标满足 <code>s[i] == '1'</code> 且 <code>s[i + 1] == '0'</code>。</li>
	<li>将字符 <code>s[i]</code> 向 <strong>右移 </strong>直到它到达字符串的末端或另一个 <code>'1'</code>。例如，对于 <code>s = "010010"</code>，如果我们选择 <code>i = 1</code>，结果字符串将会是 <code>s = "0<strong><u>001</u></strong>10"</code>。</li>
</ul>

<p>返回你能执行的<strong> 最大 </strong>操作次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "1001101"</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>可以执行以下操作：</p>

<ul>
	<li>选择下标 <code>i = 0</code>。结果字符串为 <code>s = "<u><strong>001</strong></u>1101"</code>。</li>
	<li>选择下标 <code>i = 4</code>。结果字符串为 <code>s = "0011<u><strong>01</strong></u>1"</code>。</li>
	<li>选择下标 <code>i = 3</code>。结果字符串为 <code>s = "001<strong><u>01</u></strong>11"</code>。</li>
	<li>选择下标 <code>i = 2</code>。结果字符串为 <code>s = "00<strong><u>01</u></strong>111"</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "00111"</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 为 <code>'0'</code> 或 <code>'1'</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 每次把某个 $10$ 变成 $01$，即把一个 $1$ 右移一格。 $n\le 10^5$，模拟每一步移位次数可能达平方。一次操作对应「某个 $1$ 越过其后的一个 $0$」，且同一段 $1$ 可以反复越过后续每个 $0$ 段。
>
> 从左统计已出现的 $1$ 的个数 $\textit{cnt}$，每当遇到由 $1$ 转入 $0$ 的边界，这 $\textit{cnt}$ 个 $1$ 都可以再向右移动一次，答案加上 $\textit{cnt}$。一遍线性。

我们用一个变量 $\textit{ans}$ 记录答案，用一个变量 $\textit{cnt}$ 记录当前的 $1$ 的个数。

然后我们遍历字符串 $s$，如果当前字符是 $1$，则 $\textit{cnt}$ 加一，否则如果存在前一个字符，且前一个字符是 $1$，那么前面的 $\textit{cnt}$ 个 $1$ 可以往后移动，答案加上 $\textit{cnt}$。

最后返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Each operation turns a $10$ into $01$, shifting a $1$ one step right. $n\le 10^5$, so simulating every shift may be quadratic. An operation is “some $1$ crossing the next $0$”, and every $1$ already seen can cross each later $0$-run.
>
> Count ones in $\textit{cnt}$; at a $1\to 0$ boundary those $\textit{cnt}$ ones can each move once more, so add $\textit{cnt}$. One linear pass.

We use a variable $\textit{ans}$ to record the answer and another variable $\textit{cnt}$ to count the current number of $1$s.

Then, we iterate through the string $s$. If the current character is $1$, then we increment $\textit{cnt}$. Otherwise, if there is a previous character and the previous character is $1$, then the previous $\textit{cnt}$ number of $1$s can be moved backward, and we add $\textit{cnt}$ to the answer.

Finally, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制串 s"]) --> A["初始化 ans = 0，已遇 1 个数 cnt = 0"]
    A --> B["从左遍历字符 s[i]"]
    B --> C{"s[i] == '1'?"}
    C -->|"是"| D["cnt += 1"]
    C -->|"否"| E{"前一位 s[i-1] == '1'?"}
    E -->|"是"| F["10 边界累加 ans += cnt"]
    E -->|"否"| B
    D --> B
    F --> B
    B -->|"遍历结束"| Z(["返回最大操作次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3228 Maximum Number of Operations to Move Ones to the End.js](./3228%20Maximum%20Number%20of%20Operations%20to%20Move%20Ones%20to%20the%20End.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-operations-to-move-ones-to-the-end/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function maxOperations(s) {
    let [ans, cnt] = [
        0,
        0
    ];
    const n = s.length;
    for(let i = 0; i < n; ++i){
        if (s[i] === '1') {
            ++cnt;
        } else if (i && s[i - 1] === '1') {
            ans += cnt;
        }
    }
    return ans;
}
```

### Go

> 源码：[3228 Maximum Number of Operations to Move Ones to the End.go](./3228%20Maximum%20Number%20of%20Operations%20to%20Move%20Ones%20to%20the%20End.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-operations-to-move-ones-to-the-end/description/

func maxOperations(s string) (ans int) {
	cnt := 0
	for i, c := range s {
		if c == '1' {
			cnt++
		} else if i > 0 && s[i-1] == '1' {
			ans += cnt
		}
	}
	return
}
```

### Rust

> 源码：[3228 Maximum Number of Operations to Move Ones to the End.rs](./3228%20Maximum%20Number%20of%20Operations%20to%20Move%20Ones%20to%20the%20End.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-operations-to-move-ones-to-the-end/description/

impl Solution {
    pub fn max_operations(s: String) -> i32 {
        let mut ans = 0;
        let mut cnt = 0;
        let n = s.len();
        let bytes = s.as_bytes();
        for i in 0..n {
            if bytes[i] == b'1' {
                cnt += 1;
            } else if i > 0 && bytes[i - 1] == b'1' {
                ans += cnt;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3228](https://leetcode.cn/problems/maximum-number-of-operations-to-move-ones-to-the-end/description/) · [LeetCode #3228](https://leetcode.com/problems/maximum-number-of-operations-to-move-ones-to-the-end/description/)。
