# [2024. 考试的最大困扰度 (Maximize the Confusion of an Exam)](https://leetcode.cn/problems/maximize-the-confusion-of-an-exam/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`二分查找`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-the-confusion-of-an-exam/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-the-confusion-of-an-exam/description/) | 源码：[JavaScript](./2024%20Maximize%20the%20Confusion%20of%20an%20Exam.js) · [Go](./2024%20Maximize%20the%20Confusion%20of%20an%20Exam.go) · [Rust](./2024%20Maximize%20the%20Confusion%20of%20an%20Exam.rs)

## 题目描述

<p>一位老师正在出一场由 <code>n</code>&nbsp;道判断题构成的考试，每道题的答案为 true （用 <code><span style="">'T'</span></code> 表示）或者 false （用 <code>'F'</code>&nbsp;表示）。老师想增加学生对自己做出答案的不确定性，方法是&nbsp;<strong>最大化&nbsp;</strong>有 <strong>连续相同</strong>&nbsp;结果的题数。（也就是连续出现 true 或者连续出现 false）。</p>

<p>给你一个字符串&nbsp;<code>answerKey</code>&nbsp;，其中&nbsp;<code>answerKey[i]</code>&nbsp;是第 <code>i</code>&nbsp;个问题的正确结果。除此以外，还给你一个整数 <code>k</code>&nbsp;，表示你能进行以下操作的最多次数：</p>

<ul>
	<li>每次操作中，将问题的正确答案改为&nbsp;<code>'T'</code> 或者&nbsp;<code>'F'</code>&nbsp;（也就是将 <code>answerKey[i]</code> 改为&nbsp;<code>'T'</code>&nbsp;或者&nbsp;<code>'F'</code>&nbsp;）。</li>
</ul>

<p>请你返回在不超过 <code>k</code>&nbsp;次操作的情况下，<strong>最大</strong>&nbsp;连续 <code>'T'</code>&nbsp;或者 <code>'F'</code>&nbsp;的数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>answerKey = "TTFF", k = 2
<b>输出：</b>4
<b>解释：</b>我们可以将两个 'F' 都变为 'T' ，得到 answerKey = "<em><strong>TTTT</strong></em>" 。
总共有四个连续的 'T' 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>answerKey = "TFFT", k = 1
<b>输出：</b>3
<b>解释：</b>我们可以将最前面的 'T' 换成 'F' ，得到 answerKey = "<em><strong>FFF</strong></em>T" 。
或者，我们可以将第二个 'T' 换成 'F' ，得到 answerKey = "T<em><strong>FFF</strong></em>" 。
两种情况下，都有三个连续的 'F' 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>answerKey = "TTFTTFTT", k = 1
<b>输出：</b>5
<b>解释：</b>我们可以将第一个 'F' 换成 'T' ，得到 answerKey = "<em><strong>TTTTT</strong></em>FTT" 。
或者我们可以将第二个 'F' 换成 'T' ，得到 answerKey = "TTF<em><strong>TTTTT</strong></em>" 。
两种情况下，都有五个连续的 'T' 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == answerKey.length</code></li>
	<li><code>1 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>answerKey[i]</code>&nbsp;要么是&nbsp;<code>'T'</code> ，要么是&nbsp;<code>'F'</code></li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 最多改 $k$ 个位置，使最长连续段最大。 $n \le 5 \times 10^4$，不能枚举每个区间再数修改次数。改成全 `T` 与全 `F` 互不影响，可分别求。
>
> 窗口内「异类」个数不超过 $k$ 时，窗口即可变成目标字符。右端右移，超额则左端右移。
>
> 两次滑动窗口取较大长度。代码中窗口始终合法，长度为 $n-l$。

我们设计一个函数 $f(c)$，表示最多替换 $k$ 个字符 $c$ 的情况下，最长的连续字符的长度，其中 $c$ 可以是 'T' 或 'F'。答案就是 $\max(f('T'), f('F'))$。

我们遍历字符串 $\textit{answerKey}$，用一个变量 $\textit{cnt}$ 记录当前窗口内字符 $c$ 的个数，当 $\textit{cnt} > k$ 时，我们将窗口的左指针右移一位。遍历结束后，窗口的长度即为最大连续字符的长度。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串的长度。

相似题目：

- [487. 最大连续 1 的个数 II](https://github.com/doocs/leetcode/blob/main/solution/0400-0499/0487.Max%20Consecutive%20Ones%20II/README.md)
- [1004. 最大连续 1 的个数 III](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1004.Max%20Consecutive%20Ones%20III/README.md)

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> We may flip at most $k$ answers to maximize a monochrome run. $n \le 5 \times 10^4$ forbids scanning every interval. Flipping toward `T` and toward `F` are independent.
>
> A window is feasible while it contains at most $k$ opposite letters. Advance the right end; if over budget, advance the left.
>
> Two sliding windows yield the answer; the code keeps a valid window of length $n-l$.

We design a function $f(c)$, which represents the longest length of consecutive characters under the condition that at most $k$ characters $c$ can be replaced, where $c$ can be 'T' or 'F'. The answer is $\max(f('T'), f('F'))$.

We iterate through the string $\textit{answerKey}$, using a variable $\textit{cnt}$ to record the number of characters $c$ within the current window. When $\textit{cnt} > k$, we move the left pointer of the window one position to the right. After the iteration ends, the length of the window is the maximum length of consecutive characters.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

Similar problems:

- [487. Max Consecutive Ones II](https://github.com/doocs/leetcode/blob/main/solution/0400-0499/0487.Max%20Consecutive%20Ones%20II/README_EN.md)
- [1004. Max Consecutive Ones III](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1004.Max%20Consecutive%20Ones%20III/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入答题串 answerKey 与最大修改数 k"]) --> A["定义滑动窗口函数 f(c)：统计窗口内等于 c 的字符数"]
    A --> B["右端扩展窗口；若计数 cnt 大于 k 则左指针 l 右移收缩"]
    B --> C["遍历结束后合法最大窗口宽度为 n - l"]
    C --> D["分别计算保留 'F' 的 f('T') 与保留 'T' 的 f('F')"]
    D --> Z(["返回两者最大值 max(f('T'), f('F'))"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2024 Maximize the Confusion of an Exam.js](./2024%20Maximize%20the%20Confusion%20of%20an%20Exam.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-the-confusion-of-an-exam/description/
 */

/**
 * @param {string} answerKey
 * @param {number} k
 * @return {number}
 */
function maxConsecutiveAnswers(answerKey, k) {
    const n = answerKey.length;
    const f = (c)=>{
        let [l, cnt] = [
            0,
            0
        ];
        for (const ch of answerKey){
            cnt += ch === c ? 1 : 0;
            if (cnt > k) {
                cnt -= answerKey[l++] === c ? 1 : 0;
            }
        }
        return n - l;
    };
    return Math.max(f('T'), f('F'));
}
```

### Go

> 源码：[2024 Maximize the Confusion of an Exam.go](./2024%20Maximize%20the%20Confusion%20of%20an%20Exam.go)

```go
// @desc see:https://leetcode.com/problems/maximize-the-confusion-of-an-exam/description/

func maxConsecutiveAnswers(answerKey string, k int) int {
	f := func(c byte) int {
		l, cnt := 0, 0
		for _, ch := range answerKey {
			if byte(ch) == c {
				cnt++
			}
			if cnt > k {
				if answerKey[l] == c {
					cnt--
				}
				l++
			}
		}
		return len(answerKey) - l
	}
	return max(f('T'), f('F'))
}
```

### Rust

> 源码：[2024 Maximize the Confusion of an Exam.rs](./2024%20Maximize%20the%20Confusion%20of%20an%20Exam.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-the-confusion-of-an-exam/description/

impl Solution {
    pub fn max_consecutive_answers(answer_key: String, k: i32) -> i32 {
        let n = answer_key.len();
        let k = k as usize;
        let s: Vec<char> = answer_key.chars().collect();

        let f = |c: char| -> usize {
            let mut l = 0;
            let mut cnt = 0;
            for &ch in &s {
                cnt += if ch == c { 1 } else { 0 };
                if cnt > k {
                    cnt -= if s[l] == c { 1 } else { 0 };
                    l += 1;
                }
            }
            n - l
        };

        std::cmp::max(f('T'), f('F')) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2024](https://leetcode.cn/problems/maximize-the-confusion-of-an-exam/description/) · [LeetCode #2024](https://leetcode.com/problems/maximize-the-confusion-of-an-exam/description/)。
