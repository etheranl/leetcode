# [2434. 使用机器人打印字典序最小的字符串 (Using a Robot to Print the Lexicographically Smallest String)](https://leetcode.cn/problems/using-a-robot-to-print-the-lexicographically-smallest-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/using-a-robot-to-print-the-lexicographically-smallest-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/using-a-robot-to-print-the-lexicographically-smallest-string/description/) | 源码：[JavaScript](./2434%20Using%20a%20Robot%20to%20Print%20the%20Lexicographically%20Smallest%20String.js) · [Go](./2434%20Using%20a%20Robot%20to%20Print%20the%20Lexicographically%20Smallest%20String.go) · [Rust](./2434%20Using%20a%20Robot%20to%20Print%20the%20Lexicographically%20Smallest%20String.rs)

## 题目描述

<p>给你一个字符串&nbsp;<code>s</code>&nbsp;和一个机器人，机器人当前有一个空字符串&nbsp;<code>t</code>&nbsp;。执行以下操作之一，直到&nbsp;<code>s</code> 和&nbsp;<code>t</code>&nbsp;<strong>都变成空字符串：</strong></p>

<ul>
	<li>删除字符串&nbsp;<code>s</code>&nbsp;的 <strong>第一个</strong>&nbsp;字符，并将该字符给机器人。机器人把这个字符添加到 <code>t</code>&nbsp;的尾部。</li>
	<li>删除字符串&nbsp;<code>t</code>&nbsp;的&nbsp;<strong>最后一个</strong>&nbsp;字符，并将该字符给机器人。机器人将该字符写到纸上。</li>
</ul>

<p>请你返回纸上能写出的字典序最小的字符串。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>s = "zza"
<b>输出：</b>"azz"
<b>解释：</b>用 p 表示写出来的字符串。
一开始，p="" ，s="zza" ，t="" 。
执行第一个操作三次，得到 p="" ，s="" ，t="zza" 。
执行第二个操作三次，得到 p="azz" ，s="" ，t="" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>s = "bac"
<b>输出：</b>"abc"
<b>解释：</b>用 p 表示写出来的字符串。
执行第一个操作两次，得到 p="" ，s="c" ，t="ba" 。
执行第二个操作两次，得到 p="ab" ，s="c" ，t="" 。
执行第一个操作，得到 p="ab" ，s="" ，t="c" 。
执行第二个操作，得到 p="abc" ，s="" ，t="" 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>s = "bdda"
<b>输出：</b>"addb"
<b>解释：</b>用 p 表示写出来的字符串。
一开始，p="" ，s="bdda" ，t="" 。
执行第一个操作四次，得到 p="" ，s="" ，t="bdda" 。
执行第二个操作四次，得到 p="addb" ，s="" ，t="" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 栈

> **思考**
>
> $n \le 10^5$，用栈模拟纸带：字符必须先入栈再弹出到答案。字典序最小意味着能弹出时，若栈顶不大于剩余未读的最小字符，就应立刻弹出。
>
> 先计数剩余字符，维护尚未出现的最小字母 $mi$。依次入栈，并在栈顶 $\le mi$ 时持续出栈。

题目可以转化为，给定一个字符串序列，在借助一个辅助栈的情况下，将其转化为字典序最小的字符串序列。

我们可以用数组 $\textit{cnt}$ 维护字符串 $s$ 中每个字符的出现次数，用栈 $\textit{stk}$ 作为题目中的辅助栈，用变量 $mi$ 维护还未遍历到的字符串中最小的字符。

遍历字符串 $s$，对于每个字符 $c$，我们先将字符 $c$ 在数组 $\textit{cnt}$ 中的出现次数减一，更新 $mi$。然后将字符 $c$ 入栈，此时如果栈顶元素小于等于 $mi$，则循环将栈顶元素出栈，并将出栈的字符加入答案。

遍历结束，返回答案即可。

时间复杂度 $O(n + |\Sigma|)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度，而 $|\Sigma|$ 为字符集大小，本题中 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Greedy + Stack

> **Thinking**
>
> At $n\le 10^5$, the paper tape is a stack: a letter must be pushed before it can be printed. For the lexicographically smallest string, pop whenever the top is no larger than the smallest letter still unread.
>
> Count remaining letters and keep the smallest leftover $mi$. Push each character, then pop while the top is $\le mi$.

The problem can be transformed into: given a string sequence, use an auxiliary stack to convert it into the lexicographically smallest string sequence.

We can use an array $\textit{cnt}$ to maintain the count of each character in string $s$, use a stack $\textit{stk}$ as the auxiliary stack mentioned in the problem, and use a variable $mi$ to keep track of the smallest character not yet traversed in the string.

Traverse the string $s$. For each character $c$, first decrement its count in the array $\textit{cnt}$ and update $mi$. Then push $c$ onto the stack. At this point, if the top element of the stack is less than or equal to $mi$, repeatedly pop the top element from the stack and add it to the answer.

After the traversal, return the answer.

The time complexity is $O(n + |\Sigma|)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$ and $|\Sigma|$ is the size of the character set, which is $26$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["计数 s 各字符余量 cnt，初始化栈 stk 与最小字符 mi = a"]
    A --> B["遍历字符 c，扣减 cnt[c] 并将 c 压入栈 stk"]
    B --> C{"cnt[mi] == 0（当前最小字母已耗尽）?"}
    C -->|"是"| D["递增字母 mi 寻找下一仍有剩余的最小字母"]
    D --> C
    C -->|"否"| E{"栈非空且栈顶字符 ≤ 剩余最小字母 mi?"}
    E -->|"是"| F["弹出栈顶字符追加至答案 ans"]
    F --> E
    E -->|"否"| Z(["遍历结束，拼接并返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2434 Using a Robot to Print the Lexicographically Smallest String.js](./2434%20Using%20a%20Robot%20to%20Print%20the%20Lexicographically%20Smallest%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/using-a-robot-to-print-the-lexicographically-smallest-string/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function robotWithString(s) {
    const cnt = new Map();
    for (const c of s){
        cnt.set(c, (cnt.get(c) || 0) + 1);
    }
    const ans = [];
    const stk = [];
    let mi = 'a';
    for (const c of s){
        cnt.set(c, (cnt.get(c) || 0) - 1);
        while(mi < 'z' && (cnt.get(mi) || 0) === 0){
            mi = String.fromCharCode(mi.charCodeAt(0) + 1);
        }
        stk.push(c);
        while(stk.length > 0 && stk[stk.length - 1] <= mi){
            ans.push(stk.pop());
        }
    }
    return ans.join('');
}
```

### Go

> 源码：[2434 Using a Robot to Print the Lexicographically Smallest String.go](./2434%20Using%20a%20Robot%20to%20Print%20the%20Lexicographically%20Smallest%20String.go)

```go
// @desc see:https://leetcode.com/problems/using-a-robot-to-print-the-lexicographically-smallest-string/description/

func robotWithString(s string) string {
	cnt := make([]int, 26)
	for _, c := range s {
		cnt[c-'a']++
	}
	mi := byte('a')
	stk := []byte{}
	ans := []byte{}
	for i := range s {
		cnt[s[i]-'a']--
		for mi < 'z' && cnt[mi-'a'] == 0 {
			mi++
		}
		stk = append(stk, s[i])
		for len(stk) > 0 && stk[len(stk)-1] <= mi {
			ans = append(ans, stk[len(stk)-1])
			stk = stk[:len(stk)-1]
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[2434 Using a Robot to Print the Lexicographically Smallest String.rs](./2434%20Using%20a%20Robot%20to%20Print%20the%20Lexicographically%20Smallest%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/using-a-robot-to-print-the-lexicographically-smallest-string/description/

impl Solution {
    pub fn robot_with_string(s: String) -> String {
        let mut cnt = [0; 26];
        for &c in s.as_bytes() {
            cnt[(c - b'a') as usize] += 1;
        }

        let mut ans = Vec::with_capacity(s.len());
        let mut stk = Vec::new();
        let mut mi = 0;

        for &c in s.as_bytes() {
            cnt[(c - b'a') as usize] -= 1;
            while mi < 26 && cnt[mi] == 0 {
                mi += 1;
            }
            stk.push(c);
            while let Some(&top) = stk.last() {
                if (top - b'a') as usize <= mi {
                    ans.push(stk.pop().unwrap());
                } else {
                    break;
                }
            }
        }

        String::from_utf8(ans).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2434](https://leetcode.cn/problems/using-a-robot-to-print-the-lexicographically-smallest-string/description/) · [LeetCode #2434](https://leetcode.com/problems/using-a-robot-to-print-the-lexicographically-smallest-string/description/)。
