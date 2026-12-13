# [1647. 字符频次唯一的最小删除次数 (Minimum Deletions to Make Character Frequencies Unique)](https://leetcode.cn/problems/minimum-deletions-to-make-character-frequencies-unique/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`哈希表`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-deletions-to-make-character-frequencies-unique/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-deletions-to-make-character-frequencies-unique/description/) | 源码：[JavaScript](./1647%20Minimum%20Deletions%20to%20Make%20Character%20Frequencies%20Unique.js) · [Go](./1647%20Minimum%20Deletions%20to%20Make%20Character%20Frequencies%20Unique.go) · [Rust](./1647%20Minimum%20Deletions%20to%20Make%20Character%20Frequencies%20Unique.rs)

## 题目描述

<p>如果字符串 <code>s</code> 中 <strong>不存在</strong> 两个不同字符 <strong>频次</strong> 相同的情况，就称 <code>s</code> 是 <strong>优质字符串</strong> 。</p>

<p>给你一个字符串 <code>s</code>，返回使 <code>s</code> 成为 <strong>优质字符串</strong> 需要删除的 <strong>最小</strong> 字符数。</p>

<p>字符串中字符的 <strong>频次</strong> 是该字符在字符串中的出现次数。例如，在字符串 <code>"aab"</code> 中，<code>'a'</code> 的频次是 <code>2</code>，而 <code>'b'</code> 的频次是 <code>1</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "aab"
<strong>输出：</strong>0
<strong>解释：</strong><code>s</code> 已经是优质字符串。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "aaabbbcc"
<strong>输出：</strong>2
<strong>解释：</strong>可以删除两个 'b' , 得到优质字符串 "aaabcc" 。
另一种方式是删除一个 'b' 和一个 'c' ，得到优质字符串 "aaabbc" 。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "ceabaacb"
<strong>输出：</strong>2
<strong>解释：</strong>可以删除两个 'c' 得到优质字符串 "eabaab" 。
注意，只需要关注结果字符串中仍然存在的字符。（即，频次为 0 的字符会忽略不计。）
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= s.length <= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅含小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：数组 + 排序

> **思考**
>
> 要使各字母频次互异，只能删字符从而降低频次。字母种类只有 $26$，把频次从大到小排列后，每个值至多占用一个整数槽。
>
> 维护下一个仍可用的上限 $\textit{pre}$：若当前频次 $v \ge \textit{pre}$，必须删到 $\textit{pre}-1$（若 $\textit{pre}$ 已到 $0$ 则全部删掉）。
>
> 否则该频次可原样保留，并把 $\textit{pre}$ 改成 $v$。

我们先用一个长度为 $26$ 的数组 $\textit{cnt}$ 统计字符串 $s$ 中每个字母出现的次数。

然后我们对数组 $\textit{cnt}$ 进行倒序排序。定义一个变量 $\textit{pre}$ 记录当前字母的出现次数。

接下来，遍历数组 $\textit{cnt}$ 每个元素 $v$，如果当前 $\textit{pre}$ 等于 $0$，我们直接将答案加上 $v$；否则，如果 $v \geq \textit{pre}$，我们将答案加上 $v-\textit{pre}+1$，并且将 $\textit{pre}$ 减去 $1$，否则，我们直接将 $\textit{pre}$ 更新为 $v$。然后继续遍历下个元素。

遍历结束，返回答案即可。

时间复杂度 $O(n + |\Sigma| \log |\Sigma|)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $s$ 的长度，而 $|\Sigma|$ 为字母集的大小。本题中 $|\Sigma|=26$。

## Solution Explanation (English)

### Solution 1: Array + Sorting

> **Thinking**
>
> Frequencies must become unique and we may only delete characters. With $26$ letters, sort frequencies decreasingly so each value occupies at most one integer slot.
>
> Keep the next free upper bound $\textit{pre}$. If $v \ge \textit{pre}$, delete down to $\textit{pre}-1$ (or delete all once $\textit{pre}$ is $0$).
>
> Otherwise keep $v$ and set $\textit{pre}=v$.

First, we use an array $\textit{cnt}$ of length $26$ to count the occurrences of each letter in the string $s$.

Then, we sort the array $\textit{cnt}$ in descending order. We define a variable $\textit{pre}$ to record the current number of occurrences of the letter.

Next, we traverse each element $v$ in the array $\textit{cnt}$. If the current $\textit{pre}$ is $0$, we directly add $v$ to the answer. Otherwise, if $v \geq \textit{pre}$, we add $v - \textit{pre} + 1$ to the answer and decrement $\textit{pre}$ by $1$. Otherwise, we directly update $\textit{pre}$ to $v$. Then, we continue to the next element.

After traversing, we return the answer.

The time complexity is $O(n + |\Sigma| \log |\Sigma|)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $s$, and $|\Sigma|$ is the size of the alphabet. In this problem, $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["统计各字母频次并按降序排列"]
    A --> B["维护下一可用频次上限 pre = 无穷大, ans = 0"]
    B --> C["依次遍历每个频次 v"]
    C --> D{"v ≥ pre?"}
    D -->|"是"| E["删至 max(0, pre-1) 累计入 ans, pre = max(0, pre-1)"]
    D -->|"否"| F["保留频次 v, 更新 pre = v"]
    E --> G{"还有频次?"}
    F --> G
    G -->|"是"| C
    G -->|"否"| Z(["返回最少删除次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1647 Minimum Deletions to Make Character Frequencies Unique.js](./1647%20Minimum%20Deletions%20to%20Make%20Character%20Frequencies%20Unique.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-deletions-to-make-character-frequencies-unique/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minDeletions(s) {
    let map = {};
    for (let c of s){
        map[c] = (map[c] || 0) + 1;
    }
    let ans = 0;
    let vals = Object.values(map);
    vals.sort((a, b)=>a - b);
    for(let i = 1; i < vals.length; ++i){
        while(vals[i] > 0 && i != vals.indexOf(vals[i])){
            --vals[i];
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[1647 Minimum Deletions to Make Character Frequencies Unique.go](./1647%20Minimum%20Deletions%20to%20Make%20Character%20Frequencies%20Unique.go)

```go
// @desc see:https://leetcode.com/problems/minimum-deletions-to-make-character-frequencies-unique/description/

func minDeletions(s string) (ans int) {
	cnt := make([]int, 26)
	for _, c := range s {
		cnt[c-'a']++
	}
	sort.Sort(sort.Reverse(sort.IntSlice(cnt)))
	pre := 1 << 30
	for _, v := range cnt {
		if pre == 0 {
			ans += v
		} else if v >= pre {
			ans += v - pre + 1
			pre--
		} else {
			pre = v
		}
	}
	return
}
```

### Rust

> 源码：[1647 Minimum Deletions to Make Character Frequencies Unique.rs](./1647%20Minimum%20Deletions%20to%20Make%20Character%20Frequencies%20Unique.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-deletions-to-make-character-frequencies-unique/description/

impl Solution {
    #[allow(dead_code)]
    pub fn min_deletions(s: String) -> i32 {
        let mut cnt = vec![0; 26];
        let mut ans = 0;

        for c in s.chars() {
            cnt[((c as u8) - ('a' as u8)) as usize] += 1;
        }

        cnt.sort_by(|&lhs, &rhs| rhs.cmp(&lhs));

        for i in 1..26 {
            while cnt[i] >= cnt[i - 1] && cnt[i] > 0 {
                cnt[i] -= 1;
                ans += 1;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1647](https://leetcode.cn/problems/minimum-deletions-to-make-character-frequencies-unique/description/) · [LeetCode #1647](https://leetcode.com/problems/minimum-deletions-to-make-character-frequencies-unique/description/)。
