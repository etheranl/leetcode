# [1419. 数青蛙 (Minimum Number of Frogs Croaking)](https://leetcode.cn/problems/minimum-number-of-frogs-croaking/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-frogs-croaking/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-frogs-croaking/description/) | 源码：[JavaScript](./1419%20Minimum%20Number%20of%20Frogs%20Croaking.js) · [Go](./1419%20Minimum%20Number%20of%20Frogs%20Croaking.go) · [Rust](./1419%20Minimum%20Number%20of%20Frogs%20Croaking.rs)

## 题目描述

<p>给你一个字符串 <code>croakOfFrogs</code>，它表示不同青蛙发出的蛙鸣声（字符串 <code>"croak"</code> ）的组合。由于同一时间可以有多只青蛙呱呱作响，所以&nbsp;<code>croakOfFrogs</code> 中会混合多个 <code>“croak”</code> <em>。</em></p>

<p>请你返回模拟字符串中所有蛙鸣所需不同青蛙的最少数目。</p>

<p>要想发出蛙鸣 "croak"，青蛙必须 <strong>依序</strong> 输出 <code>‘c’, ’r’, ’o’, ’a’, ’k’</code> 这 5 个字母。如果没有输出全部五个字母，那么它就不会发出声音。如果字符串 <code>croakOfFrogs</code> 不是由若干有效的 "croak" 字符混合而成，请返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>croakOfFrogs = "croakcroak"
<strong>输出：</strong>1 
<strong>解释：</strong>一只青蛙 “呱呱” 两次
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>croakOfFrogs = "crcoakroak"
<strong>输出：</strong>2 
<strong>解释：</strong>最少需要两只青蛙，“呱呱” 声用黑体标注
第一只青蛙 "<strong>cr</strong>c<strong>oak</strong>roak"
第二只青蛙 "cr<strong>c</strong>oak<strong>roak</strong>"
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>croakOfFrogs = "croakcrook"
<strong>输出：</strong>-1
<strong>解释：</strong>给出的字符串不是 "croak<strong>"</strong> 的有效组合。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= croakOfFrogs.length &lt;= 10<sup>5</sup></code></li>
	<li>字符串中的字符只有 <code>'c'</code>, <code>'r'</code>, <code>'o'</code>, <code>'a'</code> 或者 <code>'k'</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 模拟

> **思考**
>
> 若干青蛙的 `croak` 交错出现，长度为 $10^5$，不能回溯匹配每一只青蛙。五个字母必须按 $c\to r\to o\to a\to k$ 的顺序推进。
>
> 用长度为 $5$ 的计数表示当前停在各阶段的叫声。遇到 $c$ 表示新开一只未完成的青蛙；遇到后续字母必须消耗前一阶段，否则非法。 $k$ 完成一只，并发数减一。
>
> 答案是过程中未完成青蛙数的最大值；结束时若仍有未完成者，或长度不是 $5$ 的倍数，则返回 $-1$。

我们注意到，如果字符串 `croakOfFrogs` 是由若干有效的 `"croak"` 字符混合而成，那么它的长度一定是 $5$ 的倍数。因此，如果字符串的长度不是 $5$ 的倍数，可以直接返回 $-1$。

接下来，我们将 `'c'`, `'r'`, `'o'`, `'a'`, `'k'` 这 $5$ 个字母分别对应下标 $0$ 到 $4$，用一个长度为 $5$ 的数组 $\textit{cnt}$ 记录字符串 `croakOfFrogs` 中每个字母出现的次数，其中 $\textit{cnt}[i]$ 表示当前下标为 $i$ 的字母出现的次数。另外，我们定义一个整数变量 $x$ 表示当前未完成蛙鸣的青蛙的数目，需要的青蛙的最少数目 $\textit{ans}$ 即为 $x$ 的最大值。

我们遍历字符串 `croakOfFrogs` 中的每个字母 $c$，找到 $c$ 对应的下标 $i$，然后将 $\textit{cnt}[i]$ 加 $1$。接下来，根据 $i$ 值的不同，我们分别进行如下操作：

- 如果 $i=0$，那么当前有一个新的青蛙开始蛙鸣，因此令 $x$ 的值加 $1$，然后我们更新 $\textit{ans} = \max(\textit{ans}, x)$；
- 否则，如果 $\textit{cnt}[i-1]=0$，那么表示当前没有青蛙可以发出字母 $c$，无法完成蛙鸣，返回 $-1$，否则我们令 $\textit{cnt}[i-1]$ 减 $1$。如果 $i=4$，那么表示青蛙已经完成了一个蛙鸣，因此令 $x$ 的值减 $1$。

遍历结束后，如果 $x=0$，那么说明青蛙已经完成了所有的蛙鸣，返回 $\textit{ans}$，否则返回 $-1$。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 是字符串 $\textit{croakOfFrogs}$ 的长度；而 $C$ 是字符集的大小，本题中 $C=26$。

## Solution Explanation (English)

### Solution 1: Counting + Simulation

> **Thinking**
>
> Several `croak`s interleave and the string can be length $10^5$, so we cannot match frogs one by one. Letters must advance in the order $c\to r\to o\to a\to k$.
>
> A 5-slot counter tracks how many calls sit at each stage. A $c$ starts a new unfinished frog; every later letter must consume the previous stage. A $k$ finishes one frog.
>
> The answer is the peak number of unfinished frogs. Leftover unfinished calls, or a length not divisible by $5$, yield $-1$.

We note that if the string `croakOfFrogs` is composed of several valid `"croak"` characters mixed together, its length must be a multiple of $5$. Therefore, if the length of the string is not a multiple of $5$, we can directly return $-1$.

Next, we map the letters `'c'`, `'r'`, `'o'`, `'a'`, `'k'` to indices $0$ to $4$, respectively, and use an array $\textit{cnt}$ of length $5$ to record the number of occurrences of each letter in the string `croakOfFrogs`, where $\textit{cnt}[i]$ represents the number of occurrences of the letter at index $i$. Additionally, we define an integer variable $x$ to represent the number of frogs that have not completed their croak, and the minimum number of frogs needed $\textit{ans}$ is the maximum value of $x$.

We traverse each letter $c$ in the string `croakOfFrogs`, find the index $i$ corresponding to $c$, and then increment $\textit{cnt}[i]$ by $1$. Next, depending on the value of $i$, we perform the following operations:

- If $i=0$, then a new frog starts croaking, so we increment $x$ by $1$, and then update $\textit{ans} = \max(\textit{ans}, x)$;
- Otherwise, if $\textit{cnt}[i-1]=0$, it means that there is no frog that can make the sound $c$, and the croak cannot be completed, so we return $-1$. Otherwise, we decrement $\textit{cnt}[i-1]$ by $1$. If $i=4$, it means that a frog has completed a croak, so we decrement $x$ by $1$.

After traversing, if $x=0$, it means that all frogs have completed their croaks, and we return $\textit{ans}$. Otherwise, we return $-1$.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the length of the string $\textit{croakOfFrogs}$, and $C$ is the size of the character set, in this problem $C=26$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入鸣叫串 croakOfFrogs"]) --> A{"串长是否为 5 的倍数?"}
    A -->|"否"| B(["非法输入，返回 -1"])
    A -->|"是"| C["遍历字符 c，维护 c,r,o,a,k 阶段计数与并发数 x"]
    C --> D{"c 为 'c' 或前驱阶段计数大于 0?"}
    D -->|"否"| B
    D -->|"是"| E["'c' 增并发数更新最大值；非 'c' 减前驱，'k' 减并发数"]
    E --> F{"遍历结束且未完成并发数 x = 0?"}
    F -->|"是"| Z(["返回最大并发青蛙数 ans"])
    F -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1419 Minimum Number of Frogs Croaking.js](./1419%20Minimum%20Number%20of%20Frogs%20Croaking.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-frogs-croaking/description/
 */

/**
 * @param {string} croakOfFrogs
 * @return {number}
 */
function minNumberOfFrogs(croakOfFrogs) {
    const n = croakOfFrogs.length;
    if (n % 5 !== 0) {
        return -1;
    }
    const idx = (c)=>'croak'.indexOf(c);
    const cnt = [
        0,
        0,
        0,
        0,
        0
    ];
    let ans = 0;
    let x = 0;
    for (const c of croakOfFrogs){
        const i = idx(c);
        ++cnt[i];
        if (i === 0) {
            ans = Math.max(ans, ++x);
        } else {
            if (--cnt[i - 1] < 0) {
                return -1;
            }
            if (i === 4) {
                --x;
            }
        }
    }
    return x > 0 ? -1 : ans;
}
```

### Go

> 源码：[1419 Minimum Number of Frogs Croaking.go](./1419%20Minimum%20Number%20of%20Frogs%20Croaking.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-frogs-croaking/description/

func minNumberOfFrogs(croakOfFrogs string) int {
	n := len(croakOfFrogs)
	if n%5 != 0 {
		return -1
	}
	idx := [26]int{}
	for i, c := range "croak" {
		idx[c-'a'] = i
	}
	cnt := [5]int{}
	ans, x := 0, 0
	for _, c := range croakOfFrogs {
		i := idx[c-'a']
		cnt[i]++
		if i == 0 {
			x++
			ans = max(ans, x)
		} else {
			cnt[i-1]--
			if cnt[i-1] < 0 {
				return -1
			}
			if i == 4 {
				x--
			}
		}
	}
	if x > 0 {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[1419 Minimum Number of Frogs Croaking.rs](./1419%20Minimum%20Number%20of%20Frogs%20Croaking.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-frogs-croaking/description/

impl Solution {
    pub fn min_number_of_frogs(croak_of_frogs: String) -> i32 {
        let mut state_c = 0;
        let mut state_cr = 0;
        let mut state_cro = 0;
        let mut state_croa = 0;
        let mut in_progress = 0_u32;
        let mut max_in_progress = 0_u32;

        for c in croak_of_frogs.into_bytes() {
            match c {
                b'c' => {
                    state_c += 1;
                    in_progress += 1;
                    max_in_progress = max_in_progress.max(in_progress);
                }
                b'r' => {
                    if state_c == 0 {
                        return -1;
                    }

                    state_c -= 1;
                    state_cr += 1;
                }
                b'o' => {
                    if state_cr == 0 {
                        return -1;
                    }

                    state_cr -= 1;
                    state_cro += 1;
                }
                b'a' => {
                    if state_cro == 0 {
                        return -1;
                    }

                    state_cro -= 1;
                    state_croa += 1;
                }
                _ => {
                    if state_croa == 0 {
                        return -1;
                    }

                    state_croa -= 1;
                    in_progress -= 1;
                }
            }
        }

        if in_progress == 0 { max_in_progress as _ } else { -1 }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1419](https://leetcode.cn/problems/minimum-number-of-frogs-croaking/description/) · [LeetCode #1419](https://leetcode.com/problems/minimum-number-of-frogs-croaking/description/)。
