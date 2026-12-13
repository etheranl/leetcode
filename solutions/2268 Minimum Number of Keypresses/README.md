# [2268. 最少按键次数 (Minimum Number of Keypresses) 🔒](https://leetcode.cn/problems/minimum-number-of-keypresses/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`哈希表`、`字符串`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-keypresses/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-keypresses/description/) | 源码：[JavaScript](./2268%20Minimum%20Number%20of%20Keypresses.js) · [Go](./2268%20Minimum%20Number%20of%20Keypresses.go) · [Rust](./2268%20Minimum%20Number%20of%20Keypresses.rs)

## 题目描述

<p>你有一个 9 键键盘，按键按 1 到 9 编号，每个按键对应着几个英文小写字母。你可以决定每个按键对应哪些英文字母，但要满足如下条件：</p>

<ul>
	<li>26 个英文小写字母必须全部映射到这 9 个按键上。</li>
	<li>每个英文字母只能映射到 <strong>恰好</strong> 一个按键上。</li>
	<li>每个按键 <strong>最多</strong> 对应 3 个英文字母。</li>
</ul>

<p>如果想打出按键上的第一个字母，只需要按一次。如果想打出按键上的第二个字母，则需要按两次，依次类推。</p>

<p>给你一个字符串 <code>s</code> ，返回基于你设计的键盘打出 <code>s</code> 需要的<strong> 最少</strong> 按键次数。</p>

<p><b>注意：</b>字母映射到每个按键上，映射的顺序无法进行更改。</p>

<p>&nbsp;</p>

<p><strong>示例 1 ：</strong></p>
<img src="./images/image-20220505184346-1.png" style="width: 300px; height: 293px;" />
<pre>
<strong>输入：</strong>s = "apple"
<strong>输出：</strong>5
<strong>解释：</strong>上图所示为设置键盘的最佳方法之一。
按按键 1 一次输入 'a' 。
按按键 6 一次输入 'p' 。
按按键 6 一次输入 'p' 。
按按键 5 一次输入 'l' 。
按按键 3 一次输入 'e' 。
总共按按键 5 次，所以返回 5 。</pre>

<p><strong>示例 2 ：</strong></p>
<img src="./images/image-20220505203823-1.png" style="width: 300px; height: 288px;" />
<pre>
<strong>输入：</strong>s = "abcdefghijkl"
<strong>输出：</strong>15
<strong>解释：</strong>上图所示为设置键盘的最佳方法之一。
字母 'a' 到 'i' 每个只需要按一次按键。
按按键 1 两次输入 'j' 。
按按键 2 两次输入 'k' 。
按按键 3 两次输入 'l' 。
总共按按键 15 次，所以返回 15 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 贪心

> **思考**
>
> 九个按键，每个最多映射三个字母，按键次数等于该字母在映射中的位置。 $|s| \le 10^5$，应让出现次数多的字母占用靠前的键位。
>
> 统计频率后从大到小排列：前 $9$ 个字母各按 $1$ 次，接下来 $9$ 个按 $2$ 次，以此类推。第 $i$ 个频率乘当前层数 $k$，每放满 $9$ 个就把 $k$ 加一。

我们首先统计字符串 $s$ 中每个字符出现的次数，记录在数组或者哈希表 $\textit{cnt}$ 中。

题目要求按键次数最少，那么出现最多的 $9$ 个字符应该对应按键 $1$ 到按键 $9$，出现次数第 $10$ 到第 $18$ 多的字符再次对应按键 $1$ 到按键 $9$，以此类推。

因此，我们可以将 $\textit{cnt}$ 中的值按照从大到小的顺序排序，然后按照 $1$ 到 $9$ 的顺序依次分配给按键，每次分配完 $9$ 个字符后，按键次数加 $1$。

时间复杂度 $O(n + |\Sigma| \log |\Sigma|)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $s$ 的长度，而 $\Sigma$ 是字符串 $s$ 中出现的字符集合，本题中 $\Sigma$ 是小写字母集合，因此 $|\Sigma| = 26$。

## Solution Explanation (English)

### Solution 1: Counting + Greedy

> **Thinking**
>
> Nine keys, each with up to three letters; the press count is the letter's position on its key. $|s| \le 10^5$, so frequent letters should take the first slots.
>
> Sort frequencies decreasingly: the first nine letters cost $1$, the next nine cost $2$, and so on. Multiply the $i$-th frequency by the current layer $k$, incrementing $k$ every nine letters.

First, we count the occurrence of each character in the string $s$, and record it in an array or hash table $\textit{cnt}$.

The problem requires minimizing the number of key presses, so the $9$ most frequent characters should correspond to keys $1$ to $9$, the $10$th to $18$th most frequent characters should correspond to keys $1$ to $9$ again, and so on.

Therefore, we can sort the values in $\textit{cnt}$ in descending order, and then allocate them to the keys in the order from $1$ to $9$, adding $1$ to the number of key presses after allocating every $9$ characters.

The time complexity is $O(n + |\Sigma| \log |\Sigma|)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of the string $s$, and $\Sigma$ is the set of characters appearing in the string $s$. In this problem, $\Sigma$ is the set of lowercase letters, so $|\Sigma| = 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["统计 26 个字母出现频次"]
    A --> B["将频次数组按从大到小排序"]
    B --> C["按每 9 个字母递增按键层数 k = 1, 2, 3"]
    C --> D["依次累加 k × freq[i]"]
    D --> Z(["返回最少总按键次数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2268 Minimum Number of Keypresses.js](./2268%20Minimum%20Number%20of%20Keypresses.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-keypresses/description/
 */

function minimumKeypresses(s) {
    const cnt = Array(26).fill(0);
    const a = 'a'.charCodeAt(0);
    for (const c of s){
        ++cnt[c.charCodeAt(0) - a];
    }
    cnt.sort((a, b)=>b - a);
    let [ans, k] = [
        0,
        1
    ];
    for(let i = 1; i <= 26; ++i){
        ans += k * cnt[i - 1];
        if (i % 9 === 0) {
            ++k;
        }
    }
    return ans;
}
```

### Go

> 源码：[2268 Minimum Number of Keypresses.go](./2268%20Minimum%20Number%20of%20Keypresses.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-keypresses/description/

func minimumKeypresses(s string) (ans int) {
	cnt := make([]int, 26)
	for _, c := range s {
		cnt[c-'a']++
	}
	sort.Ints(cnt)
	k := 1
	for i := 1; i <= 26; i++ {
		ans += k * cnt[26-i]
		if i%9 == 0 {
			k++
		}
	}
	return
}
```

### Rust

> 源码：[2268 Minimum Number of Keypresses.rs](./2268%20Minimum%20Number%20of%20Keypresses.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-keypresses/description/

impl Solution {
    pub fn minimum_keypresses(s: String) -> i32 {
        let mut cnt = [0i32; 26];
        for &b in s.as_bytes() {
            cnt[(b - b'a') as usize] += 1;
        }
        cnt.sort_unstable_by(|a, b| b.cmp(a));
        let mut ans = 0;
        for (i, &c) in cnt.iter().enumerate() {
            ans += (i as i32 / 9 + 1) * c;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2268](https://leetcode.cn/problems/minimum-number-of-keypresses/description/) · [LeetCode #2268](https://leetcode.com/problems/minimum-number-of-keypresses/description/)。
