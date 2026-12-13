# [1320. 二指输入的的最小距离 (Minimum Distance to Type a Word Using Two Fingers)](https://leetcode.cn/problems/minimum-distance-to-type-a-word-using-two-fingers/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-distance-to-type-a-word-using-two-fingers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-distance-to-type-a-word-using-two-fingers/description/) | 源码：[JavaScript](./1320%20Minimum%20Distance%20to%20Type%20a%20Word%20Using%20Two%20Fingers.js) · [Go](./1320%20Minimum%20Distance%20to%20Type%20a%20Word%20Using%20Two%20Fingers.go) · [Rust](./1320%20Minimum%20Distance%20to%20Type%20a%20Word%20Using%20Two%20Fingers.rs)

## 题目描述

<img height="172" src="./images/image.png" width="284" />
<p>二指输入法定制键盘在 <strong>X-Y</strong> 平面上的布局如上图所示，其中每个大写英文字母都位于某个坐标处。</p>

<ul>
	<li>例如字母&nbsp;<strong>A</strong>&nbsp;位于坐标&nbsp;<strong>(0,0)</strong>，字母&nbsp;<strong>B</strong>&nbsp;位于坐标&nbsp;<strong>(0,1)</strong>，字母&nbsp;<strong>P</strong>&nbsp;位于坐标&nbsp;<strong>(2,3)</strong>&nbsp;且字母 <strong>Z</strong>&nbsp;位于坐标&nbsp;<strong>(4,1)</strong>。</li>
</ul>

<p>给你一个待输入字符串&nbsp;<code>word</code>，请你计算并返回在仅使用两根手指的情况下，键入该字符串需要的最小移动总距离。</p>

<p>坐标<code>&nbsp;<strong>(x<sub>1</sub>,y<sub>1</sub>)</strong> </code>和 <code><strong>(x<sub>2</sub>,y<sub>2</sub>)</strong></code> 之间的 <strong>距离</strong> 是&nbsp;<code><strong>|x<sub>1</sub> - x<sub>2</sub>| + |y<sub>1</sub> - y<sub>2</sub>|</strong></code>。&nbsp;</p>

<p><strong>注意</strong>，两根手指的起始位置是零代价的，不计入移动总距离。你的两根手指的起始位置也不必从首字母或者前两个字母开始。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>word = "CAKE"
<strong>输出：</strong>3
<strong>解释： 
</strong>使用两根手指输入 "CAKE" 的最佳方案之一是： 
手指 1 在字母 'C' 上 -&gt; 移动距离 = 0 
手指 1 在字母 'A' 上 -&gt; 移动距离 = 从字母 'C' 到字母 'A' 的距离 = 2 
手指 2 在字母 'K' 上 -&gt; 移动距离 = 0 
手指 2 在字母 'E' 上 -&gt; 移动距离 = 从字母 'K' 到字母 'E' 的距离  = 1 
总距离 = 3
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>word = "HAPPY"
<strong>输出：</strong>6
<strong>解释： </strong>
使用两根手指输入 "HAPPY" 的最佳方案之一是：
手指 1 在字母 'H' 上 -&gt; 移动距离 = 0
手指 1 在字母 'A' 上 -&gt; 移动距离 = 从字母 'H' 到字母 'A' 的距离 = 2
手指 2 在字母 'P' 上 -&gt; 移动距离 = 0
手指 2 在字母 'P' 上 -&gt; 移动距离 = 从字母 'P' 到字母 'P' 的距离 = 0
手指 1 在字母 'Y' 上 -&gt; 移动距离 = 从字母 'A' 到字母 'Y' 的距离 = 4
总距离 = 6
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= word.length &lt;= 300</code></li>
	<li>每个 <code>word[i]</code>&nbsp;都是一个大写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 两指在 $6\times 5$ 键盘上打完 $\textit{word}$，每步由曼哈顿距离计费，首字母可任选一指且不计费。 $n \le 300$，若按指法搜索全部序列，状态随长度指数增长。打完第 $i$ 个字母后，只需知道两指各自停在哪个字母。
>
> 令 $f[i][j][k]$ 为打完 $\textit{word}[i]$、两指分别在 $j$、 $k$ 的最小花费。第一个字母令一指落在其上、另一指任意，代价为 $0$。之后枚举是哪一指移到当前字母，另一指不动，用键盘曼哈顿距离转移。答案为最后一层的最小值。

我们定义 $f[i][j][k]$ 表示输入完 $\textit{word}[i]$，且手指 $1$ 位于位置 $j$，手指 $2$ 位于位置 $k$ 时，最小的移动距离。这里的位置 $j$ 和 $k$ 表示的是字母对应的数字，取值范围为 $[0,..25]$。初始时 $f[i][j][k]=\infty$。

我们实现一个函数 $\textit{dist}(a, b)$，表示位置 $a$ 和位置 $b$ 之间的距离，即 $\textit{dist}(a, b) = |\frac{a}{6} - \frac{b}{6}| + |a \bmod 6 - b \bmod 6|$。

接下来，我们考虑输入 $\textit{word}[0]$，即只有一个字母的情况，此时有两种选择：

- 手指 $1$ 位于 $\textit{word}[0]$ 所在的位置，手指 $2$ 位于任意位置，此时 $f[0][\textit{word}[0]][k] = 0$，其中 $k \in [0,..25]$。
- 手指 $2$ 位于 $\textit{word}[0]$ 所在的位置，手指 $1$ 位于任意位置，此时 $f[0][k][\textit{word}[0]] = 0$，其中 $k \in [0,..25]$。

然后我们考虑输入 $\textit{word}[1,..n-1]$，我们记上一个字母和当前字母所在的位置分别为 $a$ 和 $b$，接下来我们进行分情况讨论：

如果当前手指 $1$ 位于位置 $b$，我们枚举手指 $2$ 的位置 $j$，假如上一个位置 $a$ 也是手指 $1$ 的位置，那么此时有 $f[i][b][j]=\min(f[i][b][j], f[i-1][a][j]+\textit{dist}(a, b))$。如果手指 $2$ 的位置与上一个位置 $a$ 相同，即 $j=a$，那么我们枚举上一个位置的手指 $1$ 所在的位置 $k$，此时有 $f[i][j][j]=\min(f[i][b][j], f[i-1][k][a]+\textit{dist}(k, b))$。

同理，如果当前手指 $2$ 位于位置 $b$，我们枚举手指 $1$ 的位置 $j$，假如上一个位置 $a$ 也是手指 $2$ 的位置，那么此时有 $f[i][j][b]=\min(f[i][j][b], f[i-1][j][a]+\textit{dist}(a, b))$。如果手指 $1$ 的位置与上一个位置 $a$ 相同，即 $j=a$，那么我们枚举上一个位置的手指 $2$ 所在的位置 $k$，此时有 $f[i][j][b]=\min(f[i][j][b], f[i-1][a][k]+\textit{dist}(k, b))$。

最后，我们枚举最后一个位置的手指 $1$ 和手指 $2$ 所在的位置，取最小值即为答案。

时间复杂度 $O(n|\Sigma|^2)$，空间复杂度 $O(n|\Sigma|^2)$。其中 $n$ 为字符串 $\textit{word}$ 的长度，而 $|\Sigma|$ 为字母表的大小，本题中 $|\Sigma|=26$。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Two fingers type $\textit{word}$ on a $6\times 5$ keyboard; each move costs Manhattan distance, and the first letter is free. Searching every fingering for $n \le 300$ grows exponentially. After letter $i$ we only need where the two fingers rest.
>
> Let $f[i][j][k]$ be the min cost after typing $\textit{word}[i]$ with fingers on $j$ and $k$. The first letter sits under one finger at cost $0$. Later we move exactly one finger onto the next letter and add the keyboard distance. The answer is the minimum on the last layer.

We define $f[i][j][k]$ to represent the minimum distance after typing $\textit{word}[i]$, with finger 1 at position $j$ and finger 2 at position $k$. Here, positions $j$ and $k$ represent the numbers corresponding to the letters, ranging from $[0,..25]$. Initially, $f[i][j][k] = \infty$.

We implement a function $\textit{dist}(a, b)$ to represent the distance between positions $a$ and $b$, i.e., $\textit{dist}(a, b) = |\frac{a}{6} - \frac{b}{6}| + |a \bmod 6 - b \bmod 6|$.

Next, we consider typing $\textit{word}[0]$, i.e., the case with only one letter. There are two choices:

- Finger 1 is at the position of $\textit{word}[0]$, and finger 2 is at any position. In this case, $f[0][\textit{word}[0]][k] = 0$, where $k \in [0,..25]$.
- Finger 2 is at the position of $\textit{word}[0]$, and finger 1 is at any position. In this case, $f[0][k][\textit{word}[0]] = 0$, where $k \in [0,..25]$.

Then we consider typing $\textit{word}[1,..n-1]$. Let the positions of the previous letter and the current letter be $a$ and $b$, respectively. Next, we discuss the following cases:

If the current finger 1 is at position $b$, we enumerate the position $j$ of finger 2. If the previous position $a$ was also the position of finger 1, then $f[i][b][j] = \min(f[i][b][j], f[i-1][a][j] + \textit{dist}(a, b))$. If the position of finger 2 is the same as the previous position $a$, i.e., $j = a$, then we enumerate the position $k$ of finger 1 in the previous position. In this case, $f[i][b][j] = \min(f[i][b][j], f[i-1][k][a] + \textit{dist}(k, b))$.

Similarly, if the current finger 2 is at position $b$, we enumerate the position $j$ of finger 1. If the previous position $a$ was also the position of finger 2, then $f[i][j][b] = \min(f[i][j][b], f[i-1][j][a] + \textit{dist}(a, b))$. If the position of finger 1 is the same as the previous position $a$, i.e., $j = a$, then we enumerate the position $k$ of finger 2 in the previous position. In this case, $f[i][j][b] = \min(f[i][j][b], f[i-1][a][k] + \textit{dist}(k, b))$.

Finally, we enumerate the positions of finger 1 and finger 2 at the last position and take the minimum value as the answer.

The time complexity is $O(n|\Sigma|^2)$, and the space complexity is $O(n|\Sigma|^2)$, where $n$ is the length of the string $\textit{word}$, and $|\Sigma|$ is the size of the alphabet, which is $26$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入单词 word"]) --> A["构建 26 字母在 6×5 键盘坐标映射"]
    A --> B["记忆化 dp(idx, f1, f2): 剩余最小距离"]
    B --> C{"idx = word.length?"}
    C -->|"是"| D(["返回 0"])
    C -->|"否"| E["算左指移到 word[idx] 花费加后续状态"]
    E --> F["算右指移到 word[idx] 花费加后续状态"]
    F --> G(["取两指方案较小值存入 memo 并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1320 Minimum Distance to Type a Word Using Two Fingers.js](./1320%20Minimum%20Distance%20to%20Type%20a%20Word%20Using%20Two%20Fingers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-distance-to-type-a-word-using-two-fingers/description/
 */

/**
 * @param {string} word
 * @return {number}
 */
var minimumDistance = function(word) {
  const memo = {};
  return dp(0, null, null);

  function dp(index, finger1, finger2) {
    if (index === word.length) return 0;

    const key = `${index},${finger1},${finger2}`;
    if (memo[key] !== undefined) return memo[key];

    const nextChar = word[index];
    const moveFinger1 = distance(finger1, nextChar) + dp(index + 1, nextChar, finger2);
    const moveFinger2 = distance(finger2, nextChar) + dp(index + 1, finger1, nextChar);

    memo[key] = Math.min(moveFinger1, moveFinger2);
    return memo[key];
  }

  function getPosition(char) {
    const code = char.charCodeAt(0) - 65;
    return [Math.floor(code / 6), code % 6];
  }

  function distance(from, to) {
    if (from === null) return 0;
    const [x1, y1] = getPosition(from);
    const [x2, y2] = getPosition(to);
    return Math.abs(x1 - x2) + Math.abs(y1 - y2);
  }
};
```

### Go

> 源码：[1320 Minimum Distance to Type a Word Using Two Fingers.go](./1320%20Minimum%20Distance%20to%20Type%20a%20Word%20Using%20Two%20Fingers.go)

```go
// @desc see:https://leetcode.com/problems/minimum-distance-to-type-a-word-using-two-fingers/description/

func minimumDistance(word string) int {
	n := len(word)
	f := make([][26][26]int, n)
	const inf = 1 << 30
	for i := range f {
		for j := range f[i] {
			for k := range f[i][j] {
				f[i][j][k] = inf
			}
		}
	}
	for j := range f[0] {
		f[0][word[0]-'A'][j] = 0
		f[0][j][word[0]-'A'] = 0
	}
	dist := func(a, b int) int {
		x1, y1 := a/6, a%6
		x2, y2 := b/6, b%6
		return abs(x1-x2) + abs(y1-y2)
	}
	for i := 1; i < n; i++ {
		a, b := int(word[i-1]-'A'), int(word[i]-'A')
		d := dist(a, b)
		for j := 0; j < 26; j++ {
			f[i][b][j] = min(f[i][b][j], f[i-1][a][j]+d)
			f[i][j][b] = min(f[i][j][b], f[i-1][j][a]+d)
			if j == a {
				for k := 0; k < 26; k++ {
					t := dist(k, b)
					f[i][b][j] = min(f[i][b][j], f[i-1][k][a]+t)
					f[i][j][b] = min(f[i][j][b], f[i-1][a][k]+t)
				}
			}
		}
	}
	ans := inf
	for j := 0; j < 26; j++ {
		ans = min(ans, f[n-1][word[n-1]-'A'][j])
		ans = min(ans, f[n-1][j][word[n-1]-'A'])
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

> 源码：[1320 Minimum Distance to Type a Word Using Two Fingers.rs](./1320%20Minimum%20Distance%20to%20Type%20a%20Word%20Using%20Two%20Fingers.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-distance-to-type-a-word-using-two-fingers/description/

use std::cmp::Ordering;
use std::collections::BinaryHeap;

struct QueueItem {
    distance: u16,
    length: u16,
    left_finger: u8,
    right_finger: u8,
}

impl Eq for QueueItem {}

impl PartialEq for QueueItem {
    fn eq(&self, other: &Self) -> bool {
        Ord::cmp(self, other) == Ordering::Equal
    }
}

impl PartialOrd for QueueItem {
    fn partial_cmp(&self, other: &Self) -> Option<Ordering> {
        Some(Ord::cmp(self, other))
    }
}

impl Ord for QueueItem {
    fn cmp(&self, other: &Self) -> Ordering {
        Ord::cmp(&other.distance, &self.distance)
    }
}

impl Solution {
    fn distance(from: u8, to: u8) -> u16 {
        let from_row = from / 6;
        let from_column = from % 6;
        let to_row = to / 6;
        let to_column = to % 6;

        u16::from(from_row.abs_diff(to_row) + from_column.abs_diff(to_column))
    }

    pub fn minimum_distance(word: String) -> i32 {
        let word = word.into_bytes();
        let mut distances = vec![u16::MAX; 26 * word.len()];
        let mut queue = BinaryHeap::new();

        let mut item = QueueItem {
            distance: 0,
            length: 1,
            left_finger: u8::MAX,
            right_finger: word[0] - b'A',
        };

        while let Some(&next_character) = word.get(usize::from(item.length)) {
            let next_length = item.length + 1;
            let next_character = next_character - b'A';

            for (next_distance, next_left) in [
                (
                    if item.left_finger == u8::MAX {
                        item.distance
                    } else {
                        item.distance + Self::distance(item.left_finger, next_character)
                    },
                    item.right_finger,
                ),
                (
                    item.distance + Self::distance(item.right_finger, next_character),
                    item.left_finger,
                ),
            ] {
                if next_left == u8::MAX || {
                    let current_distance = &mut distances[26 * usize::from(item.length) + usize::from(next_left)];

                    if next_distance < *current_distance {
                        *current_distance = next_distance;

                        true
                    } else {
                        false
                    }
                } {
                    queue.push(QueueItem {
                        distance: next_distance,
                        length: next_length,
                        left_finger: next_left,
                        right_finger: next_character,
                    });
                }
            }

            loop {
                let next = queue.pop().unwrap();

                if next.left_finger == u8::MAX
                    || next.distance == distances[26 * (usize::from(next.length) - 1) + usize::from(next.left_finger)]
                {
                    item = next;

                    break;
                }
            }
        }

        i32::from(item.distance)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1320](https://leetcode.cn/problems/minimum-distance-to-type-a-word-using-two-fingers/description/) · [LeetCode #1320](https://leetcode.com/problems/minimum-distance-to-type-a-word-using-two-fingers/description/)。
