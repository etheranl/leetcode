# [1717. 删除子字符串的最大得分 (Maximum Score From Removing Substrings)](https://leetcode.cn/problems/maximum-score-from-removing-substrings/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-score-from-removing-substrings/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-score-from-removing-substrings/description/) | 源码：[JavaScript](./1717%20Maximum%20Score%20From%20Removing%20Substrings.js) · [Go](./1717%20Maximum%20Score%20From%20Removing%20Substrings.go) · [Rust](./1717%20Maximum%20Score%20From%20Removing%20Substrings.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和两个整数 <code>x</code> 和 <code>y</code> 。你可以执行下面两种操作任意次。</p>

<ul>
	<li>删除子字符串 <code>"ab"</code> 并得到 <code>x</code> 分。
    <ul>
    	<li>比方说，从 <code>"c<strong>ab</strong>xbae"</code> 删除 <code>ab</code> ，得到 <code>"cxbae"</code> 。</li>
    </ul>
    </li>
    <li>删除子字符串<code>"ba"</code> 并得到 <code>y</code> 分。
    <ul>
    	<li>比方说，从 <code>"cabx<strong>ba</strong>e"</code> 删除 <code>ba</code> ，得到 <code>"cabxe"</code> 。</li>
    </ul>
    </li>
</ul>

<p>请返回对 <code>s</code> 字符串执行上面操作若干次能得到的最大得分。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>s = "cdbcbbaaabab", x = 4, y = 5
<b>输出：</b>19
<strong>解释：</strong>
- 删除 "cdbcbbaaa<strong>ba</strong>b" 中加粗的 "ba" ，得到 s = "cdbcbbaaab" ，加 5 分。
- 删除 "cdbcbbaa<strong>ab</strong>" 中加粗的 "ab" ，得到 s = "cdbcbbaa" ，加 4 分。
- 删除 "cdbcb<strong>ba</strong>a" 中加粗的 "ba" ，得到 s = "cdbcba" ，加 5 分。
- 删除 "cdbc<strong>ba</strong>" 中加粗的 "ba" ，得到 s = "cdbc" ，加 5 分。
总得分为 5 + 4 + 5 + 5 = 19 。</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>s = "aabbaaxybbaabb", x = 5, y = 4
<b>输出：</b>20
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= x, y &lt;= 10<sup>4</sup></code></li>
	<li><code>s</code> 只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 每次删除 $ab$ 得 $x$、删除 $ba$ 得 $y$，删除会改变邻接。搜索所有删除顺序在长串上不可行。
>
> 一段仅含 $a,b$ 的子串无论怎么删，最终只剩一种字符，操作次数由两种字母的个数决定。应先删分值更高的模式。
>
> 若 $x<y$ 则交换字母与分值。扫描时优先用计数匹配高分对；遇到其它字符或结束时，再用 $\min(\textit{cnt}_a,\textit{cnt}_b)$ 结算低分对。

我们不妨假设子字符串 "ab" 的得分总是不低于子字符串 "ba" 的得分，如果不是，我们可以交换 "a" 和 "b"，同时交换 $x$ 和 $y$。

接下来，我们只需要考虑字符串中只包含 "a" 和 "b" 的情况。如果字符串中包含其他字符，我们可以将其视为一个分割点，将字符串分割成若干个只包含 "a" 和 "b" 的子字符串，然后分别计算每个子字符串的得分。

我们观察发现，对于一个只包含 "a" 和 "b" 的子字符串，无论采取什么样的操作，最后一定只剩下一种字符，或者空串。由于每次操作都会同时删除一个 "a" 和一个 "b"，因此总的操作次数一定是固定的。我们可以贪心地先删除 "ab"，再删除 "ba"，这样可以保证得分最大。

因此，我们可以使用两个变量 $\textit{cnt1}$ 和 $\textit{cnt2}$ 分别记录 "a" 和 "b" 的数量，然后遍历字符串，根据当前字符的不同情况更新 $\textit{cnt1}$ 和 $\textit{cnt2}$，并计算得分。

对于当前遍历到的字符 $c$：

- 如果 $c$ 是 "a"，由于要先删除 "ab"，因此此时我们不消除该字符，只增加 $\textit{cnt1}$；
- 如果 $c$ 是 "b"，如果此时 $\textit{cnt1} > 0$，我们可以消除一个 "ab"，并增加 $x$ 分，否则我们只能增加 $\textit{cnt2}$；
- 如果 $c$ 是其他字符，那么对于该子字符串，我们剩下了 $\textit{cnt2}$ 个 "b" 和 $\textit{cnt1}$ 个 "a"，我们可以消除 $\min(\textit{cnt1}, \textit{cnt2})$ 个 "ba"，并增加若干个 $y$ 分。

遍历结束后，我们还需要额外处理一下剩余的 "ba"，增加若干个 $y$ 分。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Deleting $ab$ scores $x$ and $ba$ scores $y$; each deletion changes adjacency. Searching deletion orders is infeasible on long strings.
>
> A run of only $a$ and $b$ always ends with a single letter; the number of operations is fixed by the two counts. Higher-scoring pairs should be taken first.
>
> Swap letters and scores when $x<y$. While scanning, match the high-score pair against a counter; at a separator or the end, settle the low-score pair with $\min(\textit{cnt}_a,\textit{cnt}_b)$.

We can assume that the score of substring "ab" is always no less than the score of substring "ba". If not, we can swap "a" and "b", and simultaneously swap $x$ and $y$.

Next, we only need to consider the case where the string contains only "a" and "b". If the string contains other characters, we can treat them as split points, dividing the string into several substrings that contain only "a" and "b", and then calculate the score for each substring separately.

We observe that for a substring containing only "a" and "b", no matter what operations we take, we will eventually be left with only one type of character, or an empty string. Since each operation removes one "a" and one "b" simultaneously, the total number of operations is fixed. We can greedily remove "ab" first, then remove "ba", which ensures the maximum score.

Therefore, we can use two variables $\textit{cnt1}$ and $\textit{cnt2}$ to record the counts of "a" and "b" respectively, then traverse the string and update $\textit{cnt1}$ and $\textit{cnt2}$ according to different cases of the current character, while calculating the score.

For the current character $c$ being traversed:

- If $c$ is "a", since we want to remove "ab" first, we don't eliminate this character at this time, only increment $\textit{cnt1}$;
- If $c$ is "b", if $\textit{cnt1} > 0$ at this time, we can eliminate one "ab" and add $x$ points; otherwise, we can only increment $\textit{cnt2}$;
- If $c$ is another character, then for this substring, we have $\textit{cnt2}$ "b"s and $\textit{cnt1}$ "a"s left. We can eliminate $\min(\textit{cnt1}, \textit{cnt2})$ "ba"s and add several $y$ points.

After traversal, we need to handle the remaining "ba"s and add several $y$ points.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与分值 x, y"]) --> A{"x 小于 y?"}
    A -->|"是"| B["交换 x 与 y 及字母 a 与 b，保证优先删高分模式 ab"]
    A -->|"否"| C["初始化 ans = 0，计数 cnt1 = 0, cnt2 = 0"]
    B --> C
    C --> D["遍历字符 c：遇 a 则 cnt1++，遇 b 先消 a 得 x 分否则 cnt2++"]
    D --> E["遇其他字符时结算剩余 min(cnt1, cnt2) * y 分并清零计数"]
    E --> D
    D --> Z(["末尾补结算后返回最大得分 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1717 Maximum Score From Removing Substrings.js](./1717%20Maximum%20Score%20From%20Removing%20Substrings.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-score-from-removing-substrings/description/
 */

/**
 * @param {string} s
 * @param {number} x
 * @param {number} y
 * @return {number}
 */
function maximumGain(s, x, y) {
    let [a, b] = ['a', 'b'];
    if (x < y) {
        [x, y] = [y, x];
        [a, b] = [b, a];
    }

    let [ans, cnt1, cnt2] = [0, 0, 0];
    for (let c of s) {
        if (c === a) {
            cnt1++;
        } else if (c === b) {
            if (cnt1) {
                ans += x;
                cnt1--;
            } else {
                cnt2++;
            }
        } else {
            ans += Math.min(cnt1, cnt2) * y;
            cnt1 = 0;
            cnt2 = 0;
        }
    }
    ans += Math.min(cnt1, cnt2) * y;
    return ans;
}
```

### Go

> 源码：[1717 Maximum Score From Removing Substrings.go](./1717%20Maximum%20Score%20From%20Removing%20Substrings.go)

```go
// @desc see:https://leetcode.com/problems/maximum-score-from-removing-substrings/description/

func maximumGain(s string, x int, y int) (ans int) {
	a, b := 'a', 'b'
	if x < y {
		x, y = y, x
		a, b = b, a
	}

	var cnt1, cnt2 int
	for _, c := range s {
		if c == a {
			cnt1++
		} else if c == b {
			if cnt1 > 0 {
				ans += x
				cnt1--
			} else {
				cnt2++
			}
		} else {
			ans += min(cnt1, cnt2) * y
			cnt1, cnt2 = 0, 0
		}
	}
	ans += min(cnt1, cnt2) * y
	return
}
```

### Rust

> 源码：[1717 Maximum Score From Removing Substrings.rs](./1717%20Maximum%20Score%20From%20Removing%20Substrings.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-score-from-removing-substrings/description/

impl Solution {
    pub fn maximum_gain(s: String, mut x: i32, mut y: i32) -> i32 {
        let (mut a, mut b) = ('a', 'b');
        if x < y {
            std::mem::swap(&mut x, &mut y);
            std::mem::swap(&mut a, &mut b);
        }

        let mut ans = 0;
        let mut cnt1 = 0;
        let mut cnt2 = 0;

        for c in s.chars() {
            if c == a {
                cnt1 += 1;
            } else if c == b {
                if cnt1 > 0 {
                    ans += x;
                    cnt1 -= 1;
                } else {
                    cnt2 += 1;
                }
            } else {
                ans += cnt1.min(cnt2) * y;
                cnt1 = 0;
                cnt2 = 0;
            }
        }

        ans += cnt1.min(cnt2) * y;
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1717](https://leetcode.cn/problems/maximum-score-from-removing-substrings/description/) · [LeetCode #1717](https://leetcode.com/problems/maximum-score-from-removing-substrings/description/)。
