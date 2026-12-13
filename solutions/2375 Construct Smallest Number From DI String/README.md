# [2375. 根据模式串构造最小数字 (Construct Smallest Number From DI String)](https://leetcode.cn/problems/construct-smallest-number-from-di-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`字符串`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/construct-smallest-number-from-di-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/construct-smallest-number-from-di-string/description/) | 源码：[JavaScript](./2375%20Construct%20Smallest%20Number%20From%20DI%20String.js) · [Go](./2375%20Construct%20Smallest%20Number%20From%20DI%20String.go) · [Rust](./2375%20Construct%20Smallest%20Number%20From%20DI%20String.rs)

## 题目描述

<p>给你下标从 <strong>0</strong> 开始、长度为 <code>n</code>&nbsp;的字符串&nbsp;<code>pattern</code>&nbsp;，它包含两种字符，<code>'I'</code>&nbsp;表示 <strong>上升</strong>&nbsp;，<code>'D'</code>&nbsp;表示 <strong>下降</strong>&nbsp;。</p>

<p>你需要构造一个下标从 <strong>0</strong>&nbsp;开始长度为&nbsp;<code>n + 1</code>&nbsp;的字符串，且它要满足以下条件：</p>

<ul>
	<li><code>num</code>&nbsp;包含数字&nbsp;<code>'1'</code>&nbsp;到&nbsp;<code>'9'</code>&nbsp;，其中每个数字&nbsp;<strong>至多</strong>&nbsp;使用一次。</li>
	<li>如果&nbsp;<code>pattern[i] == 'I'</code>&nbsp;，那么&nbsp;<code>num[i] &lt; num[i + 1]</code>&nbsp;。</li>
	<li>如果&nbsp;<code>pattern[i] == 'D'</code>&nbsp;，那么&nbsp;<code>num[i] &gt; num[i + 1]</code>&nbsp;。</li>
</ul>

<p>请你返回满足上述条件字典序 <strong>最小</strong>&nbsp;的字符串<em>&nbsp;</em><code>num</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>pattern = "IIIDIDDD"
<b>输出：</b>"123549876"
<strong>解释：
</strong>下标 0 ，1 ，2 和 4 处，我们需要使 num[i] &lt; num[i+1] 。
下标 3 ，5 ，6 和 7 处，我们需要使 num[i] &gt; num[i+1] 。
一些可能的 num 的值为 "245639871" ，"135749862" 和 "123849765" 。
"123549876" 是满足条件最小的数字。
注意，"123414321" 不是可行解因为数字 '1' 使用次数超过 1 次。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>pattern = "DDD"
<b>输出：</b>"4321"
<strong>解释：</strong>
一些可能的 num 的值为 "9876" ，"7321" 和 "8742" 。
"4321" 是满足条件最小的数字。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= pattern.length &lt;= 8</code></li>
	<li><code>pattern</code>&nbsp;只包含字符&nbsp;<code>'I'</code> 和&nbsp;<code>'D'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 要用 $1..9$ 各至多一次排出满足 $I/D$ 的最短数字串，且字典序最小。 $\textit{pattern}$ 长至多 $8$，全排列不超过 $9!$，按从小到大搜索即可。
>
> DFS 按位尝试未用数字：已有前缀时用上一个模式约束升降。先试小数字，第一次填满的串即最小解，随即停止。

定义 $\textit{dfs}(u)$，其中 $u$ 表示当前答案字符串的长度。从 $u=0$ 开始搜索，直至找到第一个符合条件的字符串。

时间复杂度 $O(n!)$，空间复杂度 $O(n)$。其中 $n$ 表示字符串 $\textit{pattern}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We must use digits $1..9$ at most once, obey $I/D$, and take the lexicographically smallest string. $|\textit{pattern}| \le 8$, so $9!$ permutations are searchable in increasing order.
>
> DFS tries unused digits; an existing prefix applies the last $I$ or $D$. Smaller digits first, so the first complete string is optimal and the search stops.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入模式串 pattern"]) --> A["初始化访问标记 vis 与结果序列 res"]
    A --> B["DFS 从第 0 位起按数字 1..9 从小到大试填"]
    B --> C{"数字未被使用且满足前位 I 升 / D 降约束?"}
    C -->|"是"| D["标记已用, 填入当前位并递归下一位"]
    C -->|"否"| B
    D --> E{"已填满 n + 1 位?"}
    E -->|"是"| Z(["首个完整串即最小数字, 立即返回"])
    E -->|"否"| F["回溯撤销标记并尝试更大数字"]
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2375 Construct Smallest Number From DI String.js](./2375%20Construct%20Smallest%20Number%20From%20DI%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/construct-smallest-number-from-di-string/description/
 */

/**
 * @param {string} pattern
 * @return {string}
 */
function smallestNumber(pattern) {
    const n = pattern.length;
    const res = new Array(n + 1).fill('');
    const vis = new Array(n + 1).fill(false);
    const dfs = (i, num)=>{
        if (i === n) {
            return;
        }
        if (vis[num]) {
            vis[num] = false;
            if (pattern[i] === 'I') {
                dfs(i - 1, num - 1);
            } else {
                dfs(i - 1, num + 1);
            }
            return;
        }
        vis[num] = true;
        res[i] = num;
        if (pattern[i] === 'I') {
            for(let j = res[i] + 1; j <= n + 1; j++){
                if (!vis[j]) {
                    dfs(i + 1, j);
                    return;
                }
            }
            vis[num] = false;
            dfs(i, num - 1);
        } else {
            for(let j = res[i] - 1; j > 0; j--){
                if (!vis[j]) {
                    dfs(i + 1, j);
                    return;
                }
            }
            vis[num] = false;
            dfs(i, num + 1);
        }
    };
    dfs(0, 1);
    for(let i = 1; i <= n + 1; i++){
        if (!vis[i]) {
            res[n] = i;
            break;
        }
    }
    return res.join('');
}
```

### Go

> 源码：[2375 Construct Smallest Number From DI String.go](./2375%20Construct%20Smallest%20Number%20From%20DI%20String.go)

```go
// @desc see:https://leetcode.com/problems/construct-smallest-number-from-di-string/description/

func smallestNumber(pattern string) string {
	vis := make([]bool, 10)
	t := []byte{}
	ans := ""
	var dfs func(u int)
	dfs = func(u int) {
		if ans != "" {
			return
		}
		if u == len(pattern)+1 {
			ans = string(t)
			return
		}
		for i := 1; i < 10; i++ {
			if !vis[i] {
				if u > 0 && pattern[u-1] == 'I' && int(t[len(t)-1]-'0') >= i {
					continue
				}
				if u > 0 && pattern[u-1] == 'D' && int(t[len(t)-1]-'0') <= i {
					continue
				}
				vis[i] = true
				t = append(t, byte('0'+i))
				dfs(u + 1)
				vis[i] = false
				t = t[:len(t)-1]
			}
		}
	}
	dfs(0)
	return ans
}
```

### Rust

> 源码：[2375 Construct Smallest Number From DI String.rs](./2375%20Construct%20Smallest%20Number%20From%20DI%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/construct-smallest-number-from-di-string/description/

impl Solution {
    pub fn smallest_number(pattern: String) -> String {
        let n = pattern.len();
        let mut result = String::with_capacity(n + 1);
        let mut prev = b'I';
        let mut length = 0;
        let mut c = b'1';

        for direction in pattern.bytes() {
            if direction == prev {
                length += 1;
            } else {
                if prev == b'I' {
                    result.extend((c - length..c).map(char::from));
                    length = 1;
                } else {
                    result.extend((c - length..=c).map(char::from).rev());
                    length = 0;
                }

                prev = direction;
            }

            c += 1;
        }

        drop(pattern);

        let iter = (c - length..=c).map(char::from);

        if prev == b'I' {
            result.extend(iter);
        } else {
            result.extend(iter.rev());
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2375](https://leetcode.cn/problems/construct-smallest-number-from-di-string/description/) · [LeetCode #2375](https://leetcode.com/problems/construct-smallest-number-from-di-string/description/)。
