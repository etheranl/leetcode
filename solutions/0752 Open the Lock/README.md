# [752. 打开转盘锁 (Open the Lock)](https://leetcode.cn/problems/open-the-lock/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`哈希表`、`字符串`、`双向搜索`
>
> [力扣中文题面](https://leetcode.cn/problems/open-the-lock/description/) · [LeetCode 英文题面](https://leetcode.com/problems/open-the-lock/description/) | 源码：[JavaScript](./752%20Open%20the%20Lock.js) · [Go](./752%20Open%20the%20Lock.go) · [Rust](./752%20Open%20the%20Lock.rs)

## 题目描述

<p>你有一个带有四个圆形拨轮的转盘锁。每个拨轮都有10个数字： <code>'0', '1', '2', '3', '4', '5', '6', '7', '8', '9'</code> 。每个拨轮可以自由旋转：例如把 <code>'9'</code> 变为&nbsp;<code>'0'</code>，<code>'0'</code> 变为 <code>'9'</code> 。每次旋转都只能旋转一个拨轮的一位数字。</p>

<p>锁的初始数字为 <code>'0000'</code> ，一个代表四个拨轮的数字的字符串。</p>

<p>列表 <code>deadends</code> 包含了一组死亡数字，一旦拨轮的数字和列表里的任何一个元素相同，这个锁将会被永久锁定，无法再被旋转。</p>

<p>字符串 <code>target</code> 代表可以解锁的数字，你需要给出解锁需要的最小旋转次数，如果无论如何不能解锁，返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>deadends = ["0201","0101","0102","1212","2002"], target = "0202"
<strong>输出：</strong>6
<strong>解释：</strong>
可能的移动序列为 "0000" -&gt; "1000" -&gt; "1100" -&gt; "1200" -&gt; "1201" -&gt; "1202" -&gt; "0202"。
注意 "0000" -&gt; "0001" -&gt; "0002" -&gt; "0102" -&gt; "0202" 这样的序列是不能解锁的，
因为当拨动到 "0102" 时这个锁就会被锁定。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> deadends = ["8888"], target = "0009"
<strong>输出：</strong>1
<strong>解释：</strong>把最后一位反向旋转一次即可 "0000" -&gt; "0009"。
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> deadends = ["8887","8889","8878","8898","8788","8988","7888","9888"], target = "8888"
<strong>输出：</strong>-1
<strong>解释：</strong>无法旋转到目标数字且不被锁定。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;=&nbsp;deadends.length &lt;= 500</code></li>
	<li><code><font face="monospace">deadends[i].length == 4</font></code></li>
	<li><code><font face="monospace">target.length == 4</font></code></li>
	<li><code>target</code> <strong>不在</strong> <code>deadends</code> 之中</li>
	<li><code>target</code> 和 <code>deadends[i]</code> 仅由若干位数字组成</li>
</ul>

## 解题思路（中文）

### 方法一：朴素 BFS

> **思考**
>
> 四位转盘每次转动一位，避开死亡数字，求到目标的最少步数。状态空间 $10^4$，每点至多 $8$ 个邻居，最短路即 BFS。
>
> 死亡数字与已访问点一并加入集合，避免入队。起点本身若在死亡集合中则无解；目标为 `0000` 则零步。
>
> 按层扩展，邻居由四位各自 $\pm 1$（环形）生成。第一次到达目标的层数即答案。

直接用朴素 BFS。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A 4-digit lock, one wheel per move, avoiding dead ends. $10^4$ states and $8$ neighbors each: unweighted shortest path is BFS.
>
> Dead ends and visited codes share a set. If `0000` is dead the answer is $-1$; if it is the target, $0$.
>
> Expand by layer; neighbors flip one digit by $\pm 1$ on a wheel. The first time we see the target is the distance.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 deadends 与 target"]) --> A["将死亡数字标为已访问并检查起点 0000"]
    A --> B["起点入队启动 BFS 逐层搜索"]
    B --> C{"队首状态等于 target?"}
    C -->|"是"| D(["返回当前步数"])
    C -->|"否"| E["对四位分别加 1 或减 1 环形生成 8 个邻居"]
    E --> F["将未访问邻居标记后入队"]
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[752 Open the Lock.js](./752%20Open%20the%20Lock.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/open-the-lock/description/
 */

/**
 * @param {string[]} deadends
 * @param {string} target
 * @return {number}
 */
function openLock(deadends, target) {
    const vis = Array(10_000);
    const q = [
        [
            0,
            0,
            0,
            0,
            0
        ]
    ];
    const t = +target;
    deadends.forEach((s)=>vis[+s] = true);
    for (const [a, b, c, d, ans] of q){
        const key = a * 1000 + b * 100 + c * 10 + d;
        if (vis[key]) {
            continue;
        }
        vis[key] = true;
        if (key === t) {
            return ans;
        }
        for(let i = 0; i < 4; i++){
            const next = [
                a,
                b,
                c,
                d,
                ans + 1
            ];
            const prev = [
                a,
                b,
                c,
                d,
                ans + 1
            ];
            next[i] = (next[i] + 11) % 10;
            prev[i] = (prev[i] + 9) % 10;
            q.push(prev, next);
        }
    }
    return -1;
}
```

### Go

> 源码：[752 Open the Lock.go](./752%20Open%20the%20Lock.go)

```go
// @desc see:https://leetcode.com/problems/open-the-lock/description/

func openLock(deadends []string, target string) int {
	if target == "0000" {
		return 0
	}
	s := make(map[string]bool)
	for _, d := range deadends {
		s[d] = true
	}
	if s["0000"] {
		return -1
	}
	q := []string{"0000"}
	s["0000"] = true
	ans := 0
	next := func(t string) []string {
		s := []byte(t)
		var res []string
		for i, b := range s {
			s[i] = b - 1
			if s[i] < '0' {
				s[i] = '9'
			}
			res = append(res, string(s))
			s[i] = b + 1
			if s[i] > '9' {
				s[i] = '0'
			}
			res = append(res, string(s))
			s[i] = b
		}
		return res
	}
	for len(q) > 0 {
		ans++
		for n := len(q); n > 0; n-- {
			p := q[0]
			q = q[1:]
			for _, t := range next(p) {
				if target == t {
					return ans
				}
				if !s[t] {
					q = append(q, t)
					s[t] = true
				}
			}
		}
	}
	return -1
}
```

### Rust

> 源码：[752 Open the Lock.rs](./752%20Open%20the%20Lock.rs)

```rust
// @desc see:https://leetcode.com/problems/open-the-lock/description/

use std::collections::VecDeque;
use std::mem;

impl Solution {
    fn get_nexts(current: u16) -> [u16; 8] {
        let mut result = [0; 8];
        let mut base = 1;

        for i in 0..4 {
            let (next_1, next_2) = match (current / base) % 10 {
                0 => (current + base, current + base * 9),
                9 => (current - base * 9, current - base),
                _ => (current - base, current + base),
            };

            result[i * 2] = next_1;
            result[i * 2 + 1] = next_2;
            base *= 10;
        }

        result
    }

    pub fn open_lock(deadends: Vec<String>, target: String) -> i32 {
        if target == "0000" {
            0
        } else {
            let mut visited = [false; 10000];

            for deadend in deadends {
                visited[deadend.parse::<usize>().unwrap()] = true;
            }

            if !mem::replace(&mut visited[0], true) {
                let target = target.parse::<u16>().unwrap();
                let mut result = 1;
                let mut queue = VecDeque::from([0]);

                loop {
                    for _ in 0..queue.len() {
                        let current = queue.pop_front().unwrap();

                        for &next in &Self::get_nexts(current) {
                            if next == target {
                                return result;
                            }

                            if !mem::replace(&mut visited[usize::from(next)], true) {
                                queue.push_back(next);
                            }
                        }
                    }

                    if queue.is_empty() {
                        break;
                    }

                    result += 1;
                }
            }

            -1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #752](https://leetcode.cn/problems/open-the-lock/description/) · [LeetCode #752](https://leetcode.com/problems/open-the-lock/description/)。
