# [3106. 满足距离约束且字典序最小的字符串 (Lexicographically Smallest String After Operations With Constraint)](https://leetcode.cn/problems/lexicographically-smallest-string-after-operations-with-constraint/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/lexicographically-smallest-string-after-operations-with-constraint/description/) · [LeetCode 英文题面](https://leetcode.com/problems/lexicographically-smallest-string-after-operations-with-constraint/description/) | 源码：[JavaScript](./3106%20Lexicographically%20Smallest%20String%20After%20Operations%20With%20Constraint.js) · [Go](./3106%20Lexicographically%20Smallest%20String%20After%20Operations%20With%20Constraint.go) · [Rust](./3106%20Lexicographically%20Smallest%20String%20After%20Operations%20With%20Constraint.rs)

## 题目描述

<p>给你一个字符串 <code>s</code> 和一个整数 <code>k</code> 。</p>

<p>定义函数 <code>distance(s<sub>1</sub>, s<sub>2</sub>)</code> ，用于衡量两个长度为 <code>n</code> 的字符串 <code>s<sub>1</sub></code> 和 <code>s<sub>2</sub></code> 之间的距离，即：</p>

<ul>
	<li>字符 <code>'a'</code> 到 <code>'z'</code> 按 <strong>循环 </strong>顺序排列，对于区间 <code>[0, n - 1]</code> 中的 <code>i</code> ，计算所有「 <code>s<sub>1</sub>[i]</code> 和 <code>s<sub>2</sub>[i]</code> 之间<strong> 最小距离</strong>」的 <strong>和 </strong>。</li>
</ul>

<p>例如，<code>distance("ab", "cd") == 4</code> ，且 <code>distance("a", "z") == 1</code> 。</p>

<p>你可以对字符串 <code>s</code> 执行<strong> 任意次 </strong>操作。在每次操作中，可以将 <code>s</code> 中的一个字母 <strong>改变 </strong>为<strong> 任意 </strong>其他小写英文字母。</p>

<p>返回一个字符串，表示在执行一些操作后你可以得到的 <strong>字典序最小</strong> 的字符串 <code>t</code> ，且满足 <code>distance(s, t) &lt;= k</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "zbbz", k = 3
<strong>输出：</strong>"aaaz"
<strong>解释：</strong>在这个例子中，可以执行以下操作：
将 s[0] 改为 'a' ，s 变为 "abbz" 。
将 s[1] 改为 'a' ，s 变为 "aabz" 。
将 s[2] 改为 'a' ，s 变为 "aaaz" 。
"zbbz" 和 "aaaz" 之间的距离等于 k = 3 。
可以证明 "aaaz" 是在任意次操作后能够得到的字典序最小的字符串。
因此，答案是 "aaaz" 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "xaxcd", k = 4
<strong>输出：</strong>"aawcd"
<strong>解释：</strong>在这个例子中，可以执行以下操作：
将 s[0] 改为 'a' ，s 变为 "aaxcd" 。
将 s[2] 改为 'w' ，s 变为 "aawcd" 。
"xaxcd" 和 "aawcd" 之间的距离等于 k = 4 。
可以证明 "aawcd" 是在任意次操作后能够得到的字典序最小的字符串。
因此，答案是 "aawcd" 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "lol", k = 0
<strong>输出：</strong>"lol"
<strong>解释：</strong>在这个例子中，k = 0，更改任何字符都会使得距离大于 0 。
因此，答案是 "lol" 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>0 &lt;= k &lt;= 2000</code></li>
	<li><code>s</code> 只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 每次可将一个字符沿字母环移动，总代价不超过 $k$，目标是字典序最小。若对剩余代价做全局搜索，状态空间随位置与 $k$ 膨胀。
>
> 字典序由左到右决定，贪心地把左侧字符尽量改小不会妨碍右侧。单个字符改到更小字母的最小环距离为 $\min(c_1-c_2,\,26-(c_1-c_2))$。
>
> 因此从左到右枚举每个位置，在小于当前字符的字母中找代价不超过剩余 $k$ 的最小者，扣去代价后继续。字母表大小为 $26$，枚举即可。

我们可以遍历字符串 $s$ 的每个位置，对于每个位置，我们枚举所有小于当前字符的字符，计算改变到这个字符的代价 $d$，如果 $d \leq k$，我们就将当前位置的字符改为这个字符，并将 $k$ 减去 $d$，然后结束枚举，继续遍历下一个位置。

遍历结束后，我们就得到了一个满足条件的字符串。

时间复杂度 $O(n|\Sigma|)$，空间复杂度 $O(n)$。其中 $n$ 是字符串 $s$ 的长度；而 $|\Sigma|$ 是字符集的大小，本题中 $|\Sigma| \leq 26$。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> A character may move around the alphabet ring at a total cost of at most $k$, and the string should become lexicographically smallest. A global search over remaining budget grows with both position and $k$.
>
> Lexicographic order is decided from the left, so shrinking a prefix as much as possible never hurts later positions. The cheapest ring distance from $c_1$ to a smaller $c_2$ is $\min(c_1-c_2,\,26-(c_1-c_2))$.
>
> From left to right, try letters smaller than the current one and take the cheapest feasible change, then subtract its cost from $k$. The alphabet has size $26$, so the inner enumeration is constant.

We can traverse each position of the string $s$. For each position, we enumerate all characters less than the current character, calculate the cost $d$ to change to this character. If $d \leq k$, we change the current character to this character, subtract $d$ from $k$, end the enumeration, and continue to the next position.

After the traversal, we get a string that meets the conditions.

The time complexity is $O(n|\Sigma|)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$, and $|\Sigma|$ is the size of the character set. In this problem, $|\Sigma| \leq 26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s 与预算 k"]) --> A["从左到右遍历位置 i"]
    A --> B["从小到大枚举目标字母 c 从 a 开始"]
    B --> C["计算环上最小距离 d = min(差, 26-差)"]
    C --> D{"d ≤ 剩余预算 k?"}
    D -->|"是"| E["将 s[i] 替换为 c, 扣减 k -= d 后处理下一位"]
    D -->|"否"| B
    E --> Z(["返回字典序最小字符串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3106 Lexicographically Smallest String After Operations With Constraint.js](./3106%20Lexicographically%20Smallest%20String%20After%20Operations%20With%20Constraint.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-operations-with-constraint/description/
 */

/**
 * @param {string} s
 * @param {number} k
 * @return {string}
 */
function getSmallestString(s, k) {
    const cs = s.split('');
    for(let i = 0; i < s.length; ++i){
        for(let j = 97; j < s[i].charCodeAt(0); ++j){
            const d = Math.min(s[i].charCodeAt(0) - j, 26 - s[i].charCodeAt(0) + j);
            if (d <= k) {
                cs[i] = String.fromCharCode(j);
                k -= d;
                break;
            }
        }
    }
    return cs.join('');
}
```

### Go

> 源码：[3106 Lexicographically Smallest String After Operations With Constraint.go](./3106%20Lexicographically%20Smallest%20String%20After%20Operations%20With%20Constraint.go)

```go
// @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-operations-with-constraint/description/

func getSmallestString(s string, k int) string {
	cs := []byte(s)
	for i, c1 := range cs {
		for c2 := byte('a'); c2 < c1; c2++ {
			d := int(min(c1-c2, 26-c1+c2))
			if d <= k {
				cs[i] = c2
				k -= d
				break
			}
		}
	}
	return string(cs)
}
```

### Rust

> 源码：[3106 Lexicographically Smallest String After Operations With Constraint.rs](./3106%20Lexicographically%20Smallest%20String%20After%20Operations%20With%20Constraint.rs)

```rust
// @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-operations-with-constraint/description/

impl Solution {
    pub fn get_smallest_string(s: String, k: i32) -> String {
        let mut s = s.into_bytes();
        let mut k = k.cast_unsigned();

        for c in &mut s {
            let diff = u32::from(u8::min(*c - b'a', b'z' + 1 - *c));

            if diff <= k {
                *c = b'a';
                k -= diff;
            } else {
                *c -= k as u8;

                break;
            }
        }

        String::from_utf8(s).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3106](https://leetcode.cn/problems/lexicographically-smallest-string-after-operations-with-constraint/description/) · [LeetCode #3106](https://leetcode.com/problems/lexicographically-smallest-string-after-operations-with-constraint/description/)。
