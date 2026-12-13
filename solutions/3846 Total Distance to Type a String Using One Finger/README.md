# [3846. 使用单指输入字符串的总距离 (Total Distance to Type a String Using One Finger) 🔒](https://leetcode.cn/problems/total-distance-to-type-a-string-using-one-finger/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/total-distance-to-type-a-string-using-one-finger/description/) · [LeetCode 英文题面](https://leetcode.com/problems/total-distance-to-type-a-string-using-one-finger/description/) | 源码：[JavaScript](./3846%20Total%20Distance%20to%20Type%20a%20String%20Using%20One%20Finger.js) · [Go](./3846%20Total%20Distance%20to%20Type%20a%20String%20Using%20One%20Finger.go) · [Rust](./3846%20Total%20Distance%20to%20Type%20a%20String%20Using%20One%20Finger.rs)

## 题目描述

有一个特殊的键盘，其按键排列成如下矩形网格。
<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<td style="border: 1px solid black;">q</td>
			<td style="border: 1px solid black;">w</td>
			<td style="border: 1px solid black;">e</td>
			<td style="border: 1px solid black;">r</td>
			<td style="border: 1px solid black;">t</td>
			<td style="border: 1px solid black;">y</td>
			<td style="border: 1px solid black;">u</td>
			<td style="border: 1px solid black;">i</td>
			<td style="border: 1px solid black;">o</td>
			<td style="border: 1px solid black;">p</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">a</td>
			<td style="border: 1px solid black;">s</td>
			<td style="border: 1px solid black;">d</td>
			<td style="border: 1px solid black;">f</td>
			<td style="border: 1px solid black;">g</td>
			<td style="border: 1px solid black;">h</td>
			<td style="border: 1px solid black;">j</td>
			<td style="border: 1px solid black;">k</td>
			<td style="border: 1px solid black;">l</td>
			<td style="border: 1px solid black;">&nbsp;</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">z</td>
			<td style="border: 1px solid black;">x</td>
			<td style="border: 1px solid black;">c</td>
			<td style="border: 1px solid black;">v</td>
			<td style="border: 1px solid black;">b</td>
			<td style="border: 1px solid black;">n</td>
			<td style="border: 1px solid black;">m</td>
			<td style="border: 1px solid black;">&nbsp;</td>
			<td style="border: 1px solid black;">&nbsp;</td>
			<td style="border: 1px solid black;">&nbsp;</td>
		</tr>
	</tbody>
</table>

<p>给定一个只包含小写英文字母的字符串&nbsp;<code>s</code>。返回一个整数，表示使用仅一个手指输入字符串 <code>s</code> 的总距离。手指初始位置在字母键 <code>'a'</code> 上。</p>

<p>两个位于&nbsp;<code>(r1, c1)</code> 和&nbsp;<code>(r2, c2)</code>&nbsp;的按键距离是&nbsp;<code>|r1 - r2| + |c1 - c2|</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "hello"</span></p>

<p><span class="example-io"><b>输出：</b>17</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>你的手指从&nbsp;<code>'a'</code>&nbsp;开始，位于&nbsp;<code>(1, 0)</code>。</li>
	<li>移动到&nbsp;<code>'h'</code>，位于&nbsp;<code>(1, 5)</code>。距离是&nbsp;<code>|1 - 1| + |0 - 5| = 5</code>。</li>
	<li>移动到 <code>'e'</code>，位于&nbsp;<code>(0, 2)</code>。距离是&nbsp;<code>|1 - 0| + |5 - 2| = 4</code>。</li>
	<li>移动到 <code>'l'</code>，位于&nbsp;<code>(1, 8)</code>。距离是&nbsp;<code>|0 - 1| + |2 - 8| = 7</code>。</li>
	<li>移动到 <code>'l'</code>，位于&nbsp;<code>(1, 8)</code>。距离是&nbsp;<code>|1 - 1| + |8 - 8| = 0</code>。</li>
	<li>移动到 <code>'o'</code>，位于&nbsp;<code>(0, 8)</code>。距离是&nbsp;<code>|1 - 0| + |8 - 8| = 1</code>。</li>
	<li>总距离是&nbsp;<code>5 + 4 + 7 + 0 + 1 = 17</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>s = "a"</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>你的手指从&nbsp;<code>'a'</code>&nbsp;开始，位于&nbsp;<code>(1, 0)</code>。</li>
	<li>移动到&nbsp;<code>'a'</code>，位于&nbsp;<code>(1, 0)</code>。距离是&nbsp;<code>|1 - 1| + |0 - 0| = 0</code>。</li>
	<li>总距离为 0。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>4</sup></code></li>
	<li><code>s</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 单指从 $\texttt{a}$ 出发，按 $s$ 的字母顺序移动，距离为网格曼哈顿距离。 $|s| \le 10^4$，按键布局固定。
>
> 相邻两次按键的距离只取决于两字母坐标，与更早历史无关。
>
> 预处理三行键盘坐标，沿 $s$ 累加相邻曼哈顿距离，起点视为 $\texttt{a}$。
>
> 一次扫描即总路程。

我们定义一个哈希表 $\textit{pos}$，用来存储每个字符在键盘上的位置。对于字符串 $s$ 中的每个字符，我们计算从上一个字符到当前字符的距离，并将其累加到答案中。最后返回答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(|\Sigma|)$。其中 $n$ 是字符串 $s$ 的长度，而 $\Sigma$ 是字符集，这里是 26 个小写英文字母。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> One finger starts at $\texttt{a}$ and types $s$ in order, paying Manhattan distance on the keyboard grid. $|s| \le 10^4$ and the layout is fixed.
>
> The distance between two successive keys depends only on those two coordinates.
>
> Precompute the three-row positions, then accumulate adjacent Manhattan distances from an implicit start at $\texttt{a}$.
>
> One scan is the total travel.

We define a hash table $\textit{pos}$ to store the position of each character on the keyboard. For each character in string $s$, we calculate the distance from the previous character to the current character and accumulate it to the answer. Finally, we return the answer.

The time complexity is $O(n)$, and the space complexity is $O(|\Sigma|)$, where $n$ is the length of string $s$, and $\Sigma$ is the character set, which here is 26 lowercase English letters.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入目标字符串 s"]) --> A["预处理 26 个字母在三行键盘的坐标表 pos"]
    A --> B["初始化上一按键 pre = a 与总距离 ans = 0"]
    B --> C["顺序遍历字符串 s 中每个字符 cur"]
    C --> D["计算 pos[pre] 与 pos[cur] 的曼哈顿距离并累加"]
    D --> E["更新 pre = cur"]
    E --> C
    C -->|"遍历结束"| Z(["返回总移动距离 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3846 Total Distance to Type a String Using One Finger.js](./3846%20Total%20Distance%20to%20Type%20a%20String%20Using%20One%20Finger.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/total-distance-to-type-a-string-using-one-finger/description/
 */

const pos = {};
const keys = [
    'qwertyuiop',
    'asdfghjkl',
    'zxcvbnm'
];
keys.forEach((row, i)=>{
    [
        ...row
    ].forEach((key, j)=>{
        pos[key] = [
            i,
            j
        ];
    });
});
function totalDistance(s) {
    let pre = 'a';
    let ans = 0;
    for (const cur of s){
        const [x1, y1] = pos[pre];
        const [x2, y2] = pos[cur];
        ans += Math.abs(x1 - x2) + Math.abs(y1 - y2);
        pre = cur;
    }
    return ans;
}
```

### Go

> 源码：[3846 Total Distance to Type a String Using One Finger.go](./3846%20Total%20Distance%20to%20Type%20a%20String%20Using%20One%20Finger.go)

```go
// @desc see:https://leetcode.com/problems/total-distance-to-type-a-string-using-one-finger/description/

var pos map[byte][2]int

func init() {
	pos = make(map[byte][2]int)
	keys := []string{"qwertyuiop", "asdfghjkl", "zxcvbnm"}
	for i, row := range keys {
		for j := 0; j < len(row); j++ {
			pos[row[j]] = [2]int{i, j}
		}
	}
}

func totalDistance(s string) int {
	pre := byte('a')
	ans := 0

	for i := 0; i < len(s); i++ {
		cur := s[i]
		p1 := pos[pre]
		p2 := pos[cur]
		ans += abs(p1[0]-p2[0]) + abs(p1[1]-p2[1])
		pre = cur
	}

	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[3846 Total Distance to Type a String Using One Finger.rs](./3846%20Total%20Distance%20to%20Type%20a%20String%20Using%20One%20Finger.rs)

```rust
// @desc see:https://leetcode.com/problems/total-distance-to-type-a-string-using-one-finger/description/

impl Solution {
    pub fn total_distance(s: String) -> i32 {
        let mut pos = [(0i32, 0i32); 26];
        for (r, row) in ["qwertyuiop", "asdfghjkl", "zxcvbnm"].iter().enumerate() {
            for (c, b) in row.bytes().enumerate() {
                pos[(b - b'a') as usize] = (r as i32, c as i32);
            }
        }
        let mut pre = pos[0];
        let mut ans = 0;
        for b in s.bytes() {
            let cur = pos[(b - b'a') as usize];
            ans += (pre.0 - cur.0).abs() + (pre.1 - cur.1).abs();
            pre = cur;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3846](https://leetcode.cn/problems/total-distance-to-type-a-string-using-one-finger/description/) · [LeetCode #3846](https://leetcode.com/problems/total-distance-to-type-a-string-using-one-finger/description/)。
