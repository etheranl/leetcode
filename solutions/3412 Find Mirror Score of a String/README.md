# [3412. 计算字符串的镜像分数 (Find Mirror Score of a String)](https://leetcode.cn/problems/find-mirror-score-of-a-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`哈希表`、`字符串`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-mirror-score-of-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-mirror-score-of-a-string/description/) | 源码：[JavaScript](./3412%20Find%20Mirror%20Score%20of%20a%20String.js) · [Go](./3412%20Find%20Mirror%20Score%20of%20a%20String.go) · [Rust](./3412%20Find%20Mirror%20Score%20of%20a%20String.rs)

## 题目描述

<p>给你一个字符串 <code>s</code>。</p>

<p>英文字母中每个字母的&nbsp;<strong>镜像&nbsp;</strong>定义为反转字母表之后对应位置上的字母。例如，<code>'a'</code> 的镜像是 <code>'z'</code>，<code>'y'</code> 的镜像是 <code>'b'</code>。</p>

<p>最初，字符串 <code>s</code> 中的所有字符都&nbsp;<strong>未标记&nbsp;</strong>。</p>

<p>字符串 <code>s</code>&nbsp;的初始分数为 0 ，你需要对其执行以下过程：</p>

<ul>
	<li>从左到右遍历字符串。</li>
	<li>对于每个下标&nbsp;<code>i</code>，找到距离最近的&nbsp;<strong>未标记</strong> 下标&nbsp;<code>j</code>，下标 <code>j</code> 需要满足&nbsp;<code>j &lt; i</code> 且 <code>s[j]</code> 是 <code>s[i]</code> 的镜像。然后&nbsp;<strong>标记</strong> 下标&nbsp;<code>i</code> 和 <code>j</code>，总分加上&nbsp;<code>i - j</code>&nbsp;的值。</li>
	<li>如果对于下标&nbsp;<code>i</code>，不存在满足条件的下标&nbsp;<code>j</code>，则跳过该下标，继续处理下一个下标，不需要进行标记。</li>
</ul>

<p>返回最终的总分。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "aczzx"</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li><code>i = 0</code>。没有符合条件的下标&nbsp;<code>j</code>，跳过。</li>
	<li><code>i = 1</code>。没有符合条件的下标&nbsp;<code>j</code>，跳过。</li>
	<li><code>i = 2</code>。距离最近的符合条件的下标是 <code>j = 0</code>，因此标记下标&nbsp;0 和 2，然后将总分加上&nbsp;<code>2 - 0 = 2</code>&nbsp;。</li>
	<li><code>i = 3</code>。没有符合条件的下标&nbsp;<code>j</code>，跳过。</li>
	<li><code>i = 4</code>。距离最近的符合条件的下标是 <code>j = 1</code>，因此标记下标&nbsp;1 和 4，然后将总分加上&nbsp;<code>4 - 1 = 3</code>&nbsp;。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">s = "abcdef"</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>对于每个下标&nbsp;<code>i</code>，都不存在满足条件的下标&nbsp;<code>j</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s</code> 仅由小写英文字母组成。</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 每个尚未配对的字符要与其左侧最近的、未标记的镜像字符配对，得分为下标差。 $n\le 10^5$，若每次都向左扫描，最坏平方。
>
> 镜像关系是对合： $x$ 的镜像为 $y$ 当且仅当 $y$ 的镜像为 $x$。配对总是取「最近的未使用镜像」，这正是按字符分栈时的栈顶。
>
> 用哈希表把每种字符尚未配对的下标压栈。扫到 $x$ 时若镜像 $y$ 的栈非空，则弹出最近的 $j$ 并加上 $i-j$；否则把 $i$ 压入 $x$ 的栈。

我们可以用一个哈希表 $d$ 来存储每个未标记的字符的下标列表，其中键是字符，值是下标列表。

我们遍历字符串 $s$，对于每个字符 $x$，我们找到其镜像字符 $y$，如果 $d$ 中存在 $y$，我们就取出 $y$ 对应的下标列表 $ls$，取出 $ls$ 的最后一个元素 $j$，并将 $j$ 从 $ls$ 中移除。如果 $ls$ 变为空，我们就将 $y$ 从 $d$ 中移除。此时，我们就找到了一个满足条件的下标对 $(j, i)$，并将 $i - j$ 加到答案中。否则，我们将 $x$ 加入到 $d$ 中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> An unmarked character pairs with the nearest unmarked mirror to its left; the score is the index gap. A leftward scan at every position is quadratic for $n\le 10^5$.
>
> Mirroring is an involution. Pairing with the closest unused mirror is exactly a pop from a per-character stack.
>
> We keep a stack of unused indices for each letter. On seeing $x$, if the stack of its mirror $y$ is nonempty we pop $j$ and add $i-j$; otherwise we push $i$ onto the stack of $x$.

We can use a hash table $d$ to store the index list of each unmarked character, where the key is the character and the value is the list of indices.

We traverse the string $s$, and for each character $x$, we find its mirror character $y$. If $d$ contains $y$, we take out the index list $ls$ corresponding to $y$, take out the last element $j$ from $ls$, and remove $j$ from $ls$. If $ls$ becomes empty, we remove $y$ from $d$. At this point, we have found a pair of indices $(j, i)$ that meet the condition, and we add $i - j$ to the answer. Otherwise, we add $x$ to $d$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入小写字母串 s"]) --> A["初始化 26 个字母的下标栈映射 d"]
    A --> B["从左到右遍历字符 x = s[i]"]
    B --> C["计算镜像字符 y = 'a' + 'z' - x"]
    C --> D{"镜像字符 y 的栈非空?"}
    D -->|"是"| E["弹出最近下标 j，总分 ans 加上 i - j"]
    D -->|"否"| F["将当前下标 i 压入字符 x 的栈"]
    E --> Z(["遍历结束返回镜像总分 ans"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3412 Find Mirror Score of a String.js](./3412%20Find%20Mirror%20Score%20of%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-mirror-score-of-a-string/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function calculateScore(s) {
    const d = new Map();
    const n = s.length;
    let ans = 0;
    for(let i = 0; i < n; i++){
        const x = s[i];
        const y = String.fromCharCode('a'.charCodeAt(0) + 'z'.charCodeAt(0) - x.charCodeAt(0));
        if (d.has(y)) {
            const ls = d.get(y);
            const j = ls.pop();
            if (ls.length === 0) {
                d.delete(y);
            }
            ans += i - j;
        } else {
            if (!d.has(x)) {
                d.set(x, []);
            }
            d.get(x).push(i);
        }
    }
    return ans;
}
```

### Go

> 源码：[3412 Find Mirror Score of a String.go](./3412%20Find%20Mirror%20Score%20of%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/find-mirror-score-of-a-string/description/

func calculateScore(s string) (ans int64) {
	d := make(map[rune][]int)
	for i, x := range s {
		y := 'a' + 'z' - x
		if ls, ok := d[y]; ok {
			j := ls[len(ls)-1]
			d[y] = ls[:len(ls)-1]
			if len(d[y]) == 0 {
				delete(d, y)
			}
			ans += int64(i - j)
		} else {
			d[x] = append(d[x], i)
		}
	}
	return
}
```

### Rust

> 源码：[3412 Find Mirror Score of a String.rs](./3412%20Find%20Mirror%20Score%20of%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/find-mirror-score-of-a-string/description/

impl Solution {
    pub fn calculate_score(s: String) -> i64 {
        let mut stacks = [const { Vec::<u32>::new() }; 26];
        let mut result = 0;

        (0..).zip(s.bytes()).for_each(|(i, c)| {
            let c = usize::from(c);

            if let Some(j) = stacks[usize::from(25 + b'a') - c].pop() {
                result += u64::from(i - j);
            } else {
                stacks[c - usize::from(b'a')].push(i);
            }
        });

        result.cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3412](https://leetcode.cn/problems/find-mirror-score-of-a-string/description/) · [LeetCode #3412](https://leetcode.com/problems/find-mirror-score-of-a-string/description/)。
