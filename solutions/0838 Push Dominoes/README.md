# [838. 推多米诺 (Push Dominoes)](https://leetcode.cn/problems/push-dominoes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/push-dominoes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/push-dominoes/description/) | 源码：[JavaScript](./838%20Push%20Dominoes.js) · [Go](./838%20Push%20Dominoes.go) · [Rust](./838%20Push%20Dominoes.rs)

## 题目描述

<p><code>n</code> 张多米诺骨牌排成一行，将每张多米诺骨牌垂直竖立。在开始时，同时把一些多米诺骨牌向左或向右推。</p>

<p>每过一秒，倒向左边的多米诺骨牌会推动其左侧相邻的多米诺骨牌。同样地，倒向右边的多米诺骨牌也会推动竖立在其右侧的相邻多米诺骨牌。</p>

<p>如果一张垂直竖立的多米诺骨牌的两侧同时有多米诺骨牌倒下时，由于受力平衡， 该骨牌仍然保持不变。</p>

<p>就这个问题而言，我们会认为一张正在倒下的多米诺骨牌不会对其它正在倒下或已经倒下的多米诺骨牌施加额外的力。</p>

<p>给你一个字符串 <code>dominoes</code> 表示这一行多米诺骨牌的初始状态，其中：</p>

<ul>
	<li><code>dominoes[i] = 'L'</code>，表示第 <code>i</code> 张多米诺骨牌被推向左侧，</li>
	<li><code>dominoes[i] = 'R'</code>，表示第 <code>i</code> 张多米诺骨牌被推向右侧，</li>
	<li><code>dominoes[i] = '.'</code>，表示没有推动第 <code>i</code> 张多米诺骨牌。</li>
</ul>

<p>返回表示最终状态的字符串。</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>dominoes = "RR.L"
<strong>输出：</strong>"RR.L"
<strong>解释：</strong>第一张多米诺骨牌没有给第二张施加额外的力。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/domino.png" style="height: 196px; width: 512px;" />
<pre>
<strong>输入：</strong>dominoes = ".L.R...LR..L.."
<strong>输出：</strong>"LL.RR.LLRRLL.."
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == dominoes.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>dominoes[i]</code> 为 <code>'L'</code>、<code>'R'</code> 或 <code>'.'</code></li>
</ul>

## 解题思路（中文）

### 方法一：多源  BFS

> **思考**
>
> 多米诺同时向左右倒，相向作用会抵消。 $n\le 10^5$，模拟每一秒全体倾倒偏慢。力从已倒下的牌向外传播，等价于多源 BFS。
>
> 初始所有 $L$、 $R$ 入队。某格只在同一时刻收到一种力才倒下；同时收到左右力则保持竖直。按时间分层扩展即可得到最终状态。

把所有初始受到推力的骨牌（`L`  或  `R`）视作 **源点**，它们会同时向外扩散各自的力。用队列按时间层级（0, 1, 2 …）进行  BFS：

我们定义 $\textit{time}[i]$  记录第  _i_  张骨牌第一次受力的时刻，`-1`  表示尚未受力，定义 $\textit{force}[i]$  是一个长度可变的列表，存放该骨牌在同一时刻收到的方向（`'L'`、`'R'`）。初始时把所有  `L/R`  的下标压入队列，并将它们的时间置  0。

当弹出下标  _i_ 时，若  $\textit{force}[i]$  只有一个方向，骨牌就会倒向该方向  $f$。设下一张骨牌下标为

$$
j =
\begin{cases}
i - 1, & f = L,\\
i + 1, & f = R.
\end{cases}
$$

若  $0 \leq j < n$：

- 若 $\textit{time}[j]=-1$，说明  _j_  从未受力，记录 $\textit{time}[j]=\textit{time}[i]+1$ 并入队，同时把  $f$ 写入  $\textit{force}[j]$。
- 若 $\textit{time}[j]=\textit{time}[i]+1$，说明它在同一“下一刻”已受过另一股力，此时只把  $f$ 追加到  $\textit{force}[j]$，形成对冲；后续因  `len(force[j])==2`，它将保持竖直。

队列清空后，所有  $\textit{force}[i]$  长度为  1  的位置倒向对应方向；长度为  2  的位置保持  `.`。最终将字符数组拼接为答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是骨牌的数量。

## Solution Explanation (English)

### Solution 1: Multi-Source BFS

> **Thinking**
>
> Dominoes fall simultaneously; opposing forces cancel. $n\le 10^5$, so a full-board tick simulation is slow. Force spreads from already-fallen tiles, which is a multi-source BFS.
>
> Enqueue every initial $L$ and $R$. A cell falls only if it receives a single force at that time; both directions in the same second leave it upright. Layering by time yields the final string.

Treat all initially pushed dominoes (`L` or `R`) as **sources**, which simultaneously propagate their forces outward. Use a queue to perform BFS layer by layer (0, 1, 2, ...):

We define $\textit{time}[i]$ to record the first moment when the _i_-th domino is affected by a force, with `-1` indicating it has not been affected yet. We also define $\textit{force}[i]$ as a variable-length list that stores the directions (`'L'`, `'R'`) of forces acting on the domino at the same moment. Initially, push all indices of `L/R` dominoes into the queue and set their $\textit{time}$ to 0.

When dequeuing index _i_, if $\textit{force}[i]$ contains only one direction, the domino will fall in that direction $f$. Let the index of the next domino be:

$$
j =
\begin{cases}
i - 1, & f = L,\\
i + 1, & f = R.
\end{cases}
$$

If $0 \leq j < n$:

- If $\textit{time}[j] = -1$, it means _j_ has not been affected yet. Record $\textit{time}[j] = \textit{time}[i] + 1$, enqueue it, and append $f$ to $\textit{force}[j]$.
- If $\textit{time}[j] = \textit{time}[i] + 1$, it means _j_ has already been affected by another force at the same "next moment." In this case, append $f$ to $\textit{force}[j]$, causing a standoff. Subsequently, since $\textit{len}(\textit{force}[j]) = 2$, it will remain upright.

After the queue is emptied, all positions where $\textit{force}[i]$ has a length of 1 will fall in the corresponding direction, while positions with a length of 2 will remain as `.`. Finally, concatenate the character array to form the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of dominoes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入初始状态串 dominoes"]) --> A["所有 L/R 源点入队，设 time = 0"]
    A --> B{"BFS 队列非空?"}
    B -->|"否"| Z(["按各位置受力还原 L/R/. 并返回"])
    B -->|"是"| C{"队首 i 仅受单向力?"}
    C -->|"否"| B
    C -->|"是"| D{"邻位 ni 未受力或同在 t+1 受力?"}
    D -->|"未受力"| E["设 time[ni]=t+1，记录受力并入队"]
    D -->|"同刻受力"| F["追加该方向力以在后续抵消"]
    D -->|"早先已受力"| B
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[838 Push Dominoes.js](./838%20Push%20Dominoes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/push-dominoes/description/
 */

/**
 * @param {string} dominoes
 * @return {string}
 */
function pushDominoes(dominoes) {
    const n = dominoes.length;
    const q = [];
    const time = Array(n).fill(-1);
    const force = Array.from({
        length: n
    }, ()=>[]);
    for(let i = 0; i < n; i++){
        const f = dominoes[i];
        if (f !== '.') {
            q.push(i);
            time[i] = 0;
            force[i].push(f);
        }
    }
    const ans = Array(n).fill('.');
    let head = 0;
    while(head < q.length){
        const i = q[head++];
        if (force[i].length === 1) {
            const f = force[i][0];
            ans[i] = f;
            const j = f === 'L' ? i - 1 : i + 1;
            if (j >= 0 && j < n) {
                const t = time[i];
                if (time[j] === -1) {
                    q.push(j);
                    time[j] = t + 1;
                    force[j].push(f);
                } else if (time[j] === t + 1) {
                    force[j].push(f);
                }
            }
        }
    }
    return ans.join('');
}
```

### Go

> 源码：[838 Push Dominoes.go](./838%20Push%20Dominoes.go)

```go
// @desc see:https://leetcode.com/problems/push-dominoes/description/

func pushDominoes(dominoes string) string {
	n := len(dominoes)
	q := []int{}
	time := make([]int, n)
	for i := range time {
		time[i] = -1
	}
	force := make([][]byte, n)
	for i, c := range dominoes {
		if c != '.' {
			q = append(q, i)
			time[i] = 0
			force[i] = append(force[i], byte(c))
		}
	}

	ans := bytes.Repeat([]byte{'.'}, n)
	for len(q) > 0 {
		i := q[0]
		q = q[1:]
		if len(force[i]) > 1 {
			continue
		}
		f := force[i][0]
		ans[i] = f
		j := i - 1
		if f == 'R' {
			j = i + 1
		}
		if 0 <= j && j < n {
			t := time[i]
			if time[j] == -1 {
				q = append(q, j)
				time[j] = t + 1
				force[j] = append(force[j], f)
			} else if time[j] == t+1 {
				force[j] = append(force[j], f)
			}
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[838 Push Dominoes.rs](./838%20Push%20Dominoes.rs)

```rust
// @desc see:https://leetcode.com/problems/push-dominoes/description/

use std::cmp::Ordering;

impl Solution {
    pub fn push_dominoes(dominoes: String) -> String {
        let mut distances = vec![0; dominoes.len()];
        let mut prev_left = usize::MAX;

        for (distance, (i, c)) in distances.iter_mut().zip(dominoes.bytes().enumerate()).rev() {
            match c {
                b'L' => prev_left = i,
                b'R' => {
                    *distance = usize::MAX;
                    prev_left = usize::MAX;
                }
                _ => {
                    *distance = if prev_left == usize::MAX {
                        usize::MAX
                    } else {
                        prev_left - i
                    }
                }
            }
        }

        let mut dominoes = dominoes.into_bytes();
        let mut prev_right = usize::MAX;

        for (i, (target, right_distance)) in dominoes.iter_mut().zip(distances).enumerate() {
            match target {
                b'L' => prev_right = usize::MAX,
                b'R' => prev_right = i,
                _ => {
                    if prev_right == usize::MAX {
                        if right_distance != usize::MAX {
                            *target = b'L';
                        }
                    } else {
                        match (i - prev_right).cmp(&right_distance) {
                            Ordering::Less => *target = b'R',
                            Ordering::Equal => {}
                            Ordering::Greater => *target = b'L',
                        }
                    }
                }
            }
        }

        String::from_utf8(dominoes).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #838](https://leetcode.cn/problems/push-dominoes/description/) · [LeetCode #838](https://leetcode.com/problems/push-dominoes/description/)。
