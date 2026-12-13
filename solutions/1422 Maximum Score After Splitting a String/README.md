# [1422. 分割字符串的最大得分 (Maximum Score After Splitting a String)](https://leetcode.cn/problems/maximum-score-after-splitting-a-string/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-score-after-splitting-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-score-after-splitting-a-string/description/) | 源码：[JavaScript](./1422%20Maximum%20Score%20After%20Splitting%20a%20String.js) · [Go](./1422%20Maximum%20Score%20After%20Splitting%20a%20String.go) · [Rust](./1422%20Maximum%20Score%20After%20Splitting%20a%20String.rs)

## 题目描述

<p>给你一个由若干 0 和 1 组成的字符串 <code>s</code> ，请你计算并返回将该字符串分割成两个 <strong>非空</strong> 子字符串（即&nbsp;<strong>左</strong> 子字符串和 <strong>右</strong> 子字符串）所能获得的最大得分。</p>

<p>「分割字符串的得分」为 <strong>左</strong> 子字符串中 <strong>0</strong> 的数量加上 <strong>右</strong> 子字符串中 <strong>1</strong> 的数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>s = &quot;011101&quot;
<strong>输出：</strong>5 
<strong>解释：</strong>
将字符串 s 划分为两个非空子字符串的可行方案有：
左子字符串 = &quot;0&quot; 且 右子字符串 = &quot;11101&quot;，得分 = 1 + 4 = 5 
左子字符串 = &quot;01&quot; 且 右子字符串 = &quot;1101&quot;，得分 = 1 + 3 = 4 
左子字符串 = &quot;011&quot; 且 右子字符串 = &quot;101&quot;，得分 = 1 + 2 = 3 
左子字符串 = &quot;0111&quot; 且 右子字符串 = &quot;01&quot;，得分 = 1 + 1 = 2 
左子字符串 = &quot;01110&quot; 且 右子字符串 = &quot;1&quot;，得分 = 2 + 1 = 3
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>s = &quot;00111&quot;
<strong>输出：</strong>5
<strong>解释：</strong>当 左子字符串 = &quot;00&quot; 且 右子字符串 = &quot;111&quot; 时，我们得到最大得分 = 2 + 3 = 5
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>s = &quot;1111&quot;
<strong>输出：</strong>3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 500</code></li>
	<li>字符串 <code>s</code> 仅由字符 <code>&#39;0&#39;</code> 和 <code>&#39;1&#39;</code> 组成。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> $n\le 500$，对每个切点分别数左右 $0$、 $1$ 可行，但会重复扫描。分数是左段 $0$ 的个数加右段 $1$ 的个数。
>
> 先统计全串的 $1$ 作为右段初值，再从左到右移动切点：遇 $0$ 则左计数加一，遇 $1$ 则右计数减一，维护 $l+r$ 的最大值。最后一位不能切开。

我们用两个变量 $l$ 和 $r$ 分别记录左子字符串中 $0$ 的数量和右子字符串中 $1$ 的数量。初始时 $l = 0$，而 $r$ 则等于字符串 $s$ 中 $1$ 的数量。

遍历字符串 $s$ 的前 $n - 1$ 个字符，对于每一个位置 $i$，如果 $s[i] = 0$，则 $l$ 自增 $1$，否则 $r$ 自减 $1$。然后我们更新答案为 $l + r$ 的最大值。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> $n\le 500$ allows recounting at every split, but the score is only zeros on the left plus ones on the right.
>
> Start with the total number of ones on the right. Moving the cut: a $0$ increments the left, a $1$ decrements the right. Track the maximum $l+r$, and never cut after the last character.

We use two variables $l$ and $r$ to record the number of 0s in the left substring and the number of 1s in the right substring, respectively. Initially, $l = 0$, and $r$ is equal to the number of 1s in the string $s$.

We traverse the first $n - 1$ characters of the string $s$. For each position $i$, if $s[i] = 0$, then $l$ is incremented by 1; otherwise, $r$ is decremented by 1. Then we update the answer to be the maximum value of $l + r$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 01 字符串 s"]) --> A["统计全串 '1' 的总数作为右段初值 r，左段 l = 0"]
    A --> B["枚举分割点下标 i = 0 到 len - 2"]
    B --> C{"s[i] 等于 '0'?"}
    C -->|"是"| D["左段 '0' 计数 l 加 1"]
    C -->|"否"| E["右段 '1' 计数 r 减 1"]
    D --> F["更新最大得分 ans = max(ans, l + r)"]
    E --> F
    F --> G{"是否枚举完所有合法切点?"}
    G -->|"否"| B
    G -->|"是"| Z(["返回最大得分 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1422 Maximum Score After Splitting a String.js](./1422%20Maximum%20Score%20After%20Splitting%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-score-after-splitting-a-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function maxScore(s) {
    let [l, r] = [
        0,
        0
    ];
    for (const c of s){
        r += c === '1' ? 1 : 0;
    }
    let ans = 0;
    for(let i = 0; i < s.length - 1; ++i){
        if (s[i] === '0') {
            ++l;
        } else {
            --r;
        }
        ans = Math.max(ans, l + r);
    }
    return ans;
}
```

### Go

> 源码：[1422 Maximum Score After Splitting a String.go](./1422%20Maximum%20Score%20After%20Splitting%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/maximum-score-after-splitting-a-string/description/

func maxScore(s string) (ans int) {
	l, r := 0, strings.Count(s, "1")
	for _, c := range s[:len(s)-1] {
		if c == '0' {
			l++
		} else {
			r--
		}
		ans = max(ans, l+r)
	}
	return
}
```

### Rust

> 源码：[1422 Maximum Score After Splitting a String.rs](./1422%20Maximum%20Score%20After%20Splitting%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-score-after-splitting-a-string/description/

impl Solution {
    pub fn max_score(s: String) -> i32 {
        let mut l = 0;
        let mut r = s.bytes().filter(|&b| b == b'1').count() as i32;
        let mut ans = 0;
        let cs = s.as_bytes();
        for i in 0..s.len() - 1 {
            l += ((cs[i] - b'0') ^ 1) as i32;
            r -= (cs[i] - b'0') as i32;
            ans = ans.max(l + r);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1422](https://leetcode.cn/problems/maximum-score-after-splitting-a-string/description/) · [LeetCode #1422](https://leetcode.com/problems/maximum-score-after-splitting-a-string/description/)。
