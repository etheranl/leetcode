# [2151. 基于陈述统计最多好人数 (Maximum Good People Based on Statements)](https://leetcode.cn/problems/maximum-good-people-based-on-statements/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`回溯`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-good-people-based-on-statements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-good-people-based-on-statements/description/) | 源码：[JavaScript](./2151%20Maximum%20Good%20People%20Based%20on%20Statements.js) · [Go](./2151%20Maximum%20Good%20People%20Based%20on%20Statements.go) · [Rust](./2151%20Maximum%20Good%20People%20Based%20on%20Statements.rs)

## 题目描述

<p>游戏中存在两种角色：</p>

<ul>
	<li><strong>好人</strong>：该角色只说真话。</li>
	<li><strong>坏人</strong>：该角色可能说真话，也可能说假话。</li>
</ul>

<p>给你一个下标从 <strong>0</strong> 开始的二维整数数组 <code>statements</code> ，大小为 <code>n x n</code> ，表示 <code>n</code> 个玩家对彼此角色的陈述。具体来说，<code>statements[i][j]</code> 可以是下述值之一：</p>

<ul>
	<li><code>0</code> 表示 <code>i</code> 的陈述认为 <code>j</code> 是 <strong>坏人</strong> 。</li>
	<li><code>1</code> 表示 <code>i</code> 的陈述认为 <code>j</code> 是 <strong>好人</strong> 。</li>
	<li><code>2</code> 表示 <code>i</code> 没有对 <code>j</code> 作出陈述。</li>
</ul>

<p>另外，玩家不会对自己进行陈述。形式上，对所有&nbsp;<code>0 &lt;= i &lt; n</code> ，都有 <code>statements[i][i] = 2</code> 。</p>

<p>根据这 <code>n</code> 个玩家的陈述，返回可以认为是 <strong>好人</strong> 的 <strong>最大</strong> 数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/logic1.jpg" style="width: 600px; height: 262px;">
<pre><strong>输入：</strong>statements = [[2,1,2],[1,2,2],[2,0,2]]
<strong>输出：</strong>2
<strong>解释：</strong>每个人都做一条陈述。
- 0 认为 1 是好人。
- 1 认为 0 是好人。
- 2 认为 1 是坏人。
以 2 为突破点。
- 假设 2 是一个好人：
    - 基于 2 的陈述，1 是坏人。
    - 那么可以确认 1 是坏人，2 是好人。
    - 基于 1 的陈述，由于 1 是坏人，那么他在陈述时可能：
        - 说真话。在这种情况下会出现矛盾，所以假设无效。
        - 说假话。在这种情况下，0 也是坏人并且在陈述时说假话。
    - <strong>在认为 2 是好人的情况下，这组玩家中只有一个好人。</strong>
- 假设 2 是一个坏人：
    - 基于 2 的陈述，由于 2 是坏人，那么他在陈述时可能：
        - 说真话。在这种情况下，0 和 1 都是坏人。
            - <strong>在认为 2 是坏人但说真话的情况下，这组玩家中没有一个好人。</strong>
        - 说假话。在这种情况下，1 是好人。
            - 由于 1 是好人，0 也是好人。
            - <strong>在认为 2 是坏人且说假话的情况下，这组玩家中有两个好人。</strong>
在最佳情况下，至多有两个好人，所以返回 2 。
注意，能得到此结论的方法不止一种。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/logic2.jpg" style="width: 600px; height: 262px;">
<pre><strong>输入：</strong>statements = [[2,0],[0,2]]
<strong>输出：</strong>1
<strong>解释：</strong>每个人都做一条陈述。
- 0 认为 1 是坏人。
- 1 认为 0 是坏人。
以 0 为突破点。
- 假设 0 是一个好人：
    - 基于与 0 的陈述，1 是坏人并说假话。
    - <strong>在认为 0 是好人的情况下，这组玩家中只有一个好人。</strong>
- 假设 0 是一个坏人：
    - 基于 0 的陈述，由于 0 是坏人，那么他在陈述时可能：
        - 说真话。在这种情况下，0 和 1 都是坏人。
            - <strong>在认为 0 是坏人但说真话的情况下，这组玩家中没有一个好人。</strong>
        - 说假话。在这种情况下，1 是好人。
            - <strong>在认为 0 是坏人且说假话的情况下，这组玩家中只有一个好人。</strong>
在最佳情况下，至多有一个好人，所以返回 1 。 
注意，能得到此结论的方法不止一种。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == statements.length == statements[i].length</code></li>
	<li><code>2 &lt;= n &lt;= 15</code></li>
	<li><code>statements[i][j]</code> 的值为 <code>0</code>、<code>1</code> 或 <code>2</code></li>
	<li><code>statements[i][i] == 2</code></li>
</ul>

## 解题思路（中文）

### 方法一：二进制枚举

> **思考**
>
> 每人可好可坏，好人的证词必须与假设一致，坏人的证词任意。 $n\le 15$，可枚举 $2^n$ 种好人集合。
>
> 对掩码中的每一位好人，核对其对其他人的 $0/1$ 陈述是否与掩码相符；矛盾则该掩码非法，否则人数可参与比较。
>
> 枚举全部非空掩码（含全坏，人数为 $0$），取合法掩码中 $1$ 的个数最大值。

二进制枚举好人的状态 $\textit{mask}$，由于“好人只说真话”，我们借此判断 $\textit{statements}$ 与 $\textit{mask}$ 是否存在矛盾，不存在则获取 $\textit{mask}$ 中好人的数量 $\textit{cnt}$。迭代获取最大的合法 $\textit{cnt}$。

时间复杂度 $O(2^n n^2)$。其中 $n$ 表示 $\textit{statements}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each person is good or bad; a good person’s statements must match the hypothesis, a bad person’s may not. With $n\le 15$ we may enumerate $2^n$ subsets of good people.
>
> For every bit set in a mask, check that each $0/1$ statement about others agrees with the mask; a contradiction rejects the mask, otherwise its popcount is a candidate.
>
> Take the maximum popcount over all masks.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入陈述矩阵 statements (n×n), 置 ans = 0"]) --> A["枚举 1..2^n-1 的好人状态掩码 mask"]
    A --> B["检查所有被设为好人的 i 对他人 j 的陈述 v"]
    B --> C{"v 小于 2 且 mask 第 j 位 ≠ v?"}
    C -->|"是"| D["陈述自相矛盾, 舍弃当前 mask"]
    C -->|"否"| E["所有好人证词自洽, 用 bitCount(mask) 更新 ans"]
    D --> A
    E --> A
    E -->|"枚举结束"| Z(["返回合法好人数最大值 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2151 Maximum Good People Based on Statements.js](./2151%20Maximum%20Good%20People%20Based%20on%20Statements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-good-people-based-on-statements/description/
 */

/**
 * @param {number[][]} statements
 * @return {number}
 */
function maximumGood(statements) {
    const n = statements.length;
    function check(mask) {
        let cnt = 0;
        for(let i = 0; i < n; ++i){
            if (mask >> i & 1) {
                for(let j = 0; j < n; ++j){
                    const v = statements[i][j];
                    if (v < 2 && (mask >> j & 1) != v) {
                        return 0;
                    }
                }
                ++cnt;
            }
        }
        return cnt;
    }
    let ans = 0;
    for(let mask = 1; mask < 1 << n; ++mask){
        ans = Math.max(ans, check(mask));
    }
    return ans;
}
```

### Go

> 源码：[2151 Maximum Good People Based on Statements.go](./2151%20Maximum%20Good%20People%20Based%20on%20Statements.go)

```go
// @desc see:https://leetcode.com/problems/maximum-good-people-based-on-statements/description/

func maximumGood(statements [][]int) int {
	n := len(statements)
	check := func(mask int) int {
		cnt := 0
		for i, s := range statements {
			if ((mask >> i) & 1) == 1 {
				for j, v := range s {
					if v < 2 && ((mask>>j)&1) != v {
						return 0
					}
				}
				cnt++
			}
		}
		return cnt
	}
	ans := 0
	for mask := 1; mask < 1<<n; mask++ {
		ans = max(ans, check(mask))
	}
	return ans
}
```

### Rust

> 源码：[2151 Maximum Good People Based on Statements.rs](./2151%20Maximum%20Good%20People%20Based%20on%20Statements.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-good-people-based-on-statements/description/

impl Solution {
    pub fn maximum_good(statements: Vec<Vec<i32>>) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2151](https://leetcode.cn/problems/maximum-good-people-based-on-statements/description/) · [LeetCode #2151](https://leetcode.com/problems/maximum-good-people-based-on-statements/description/)。
