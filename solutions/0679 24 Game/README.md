# [679. 24 点游戏 (24 Game)](https://leetcode.cn/problems/24-game/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`回溯`
>
> [力扣中文题面](https://leetcode.cn/problems/24-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/24-game/description/) | 源码：[JavaScript](./679%2024%20Game.js) · [Go](./679%2024%20Game.go) · [Rust](./679%2024%20Game.rs)

## 题目描述

<p>给定一个长度为4的整数数组&nbsp;<code>cards</code>&nbsp;。你有 <code>4</code> 张卡片，每张卡片上都包含一个范围在 <code>[1,9]</code> 的数字。您应该使用运算符&nbsp;<code>['+', '-', '*', '/']</code>&nbsp;和括号&nbsp;<code>'('</code>&nbsp;和&nbsp;<code>')'</code>&nbsp;将这些卡片上的数字排列成数学表达式，以获得值24。</p>

<p>你须遵守以下规则:</p>

<ul>
	<li>除法运算符 <code>'/'</code> 表示实数除法，而不是整数除法。
    <ul>
    	<li>例如，&nbsp;<code>4 /(1 - 2 / 3)= 4 /(1 / 3)= 12</code>&nbsp;。</li>
    </ul>
    </li>
    <li>每个运算都在两个数字之间。特别是，不能使用 <code>“-”</code> 作为一元运算符。
    <ul>
    	<li>例如，如果 <code>cards =[1,1,1,1]</code> ，则表达式 <code>“-1 -1 -1 -1”</code> 是 <strong>不允许</strong> 的。</li>
    </ul>
    </li>
    <li>你不能把数字串在一起
    <ul>
    	<li>例如，如果 <code>cards =[1,2,1,2]</code> ，则表达式 <code>“12 + 12”</code> 无效。</li>
    </ul>
    </li>
</ul>

<p>如果可以得到这样的表达式，其计算结果为 <code>24</code> ，则返回 <code>true </code>，否则返回 <code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> cards = [4, 1, 8, 7]
<strong>输出:</strong> true
<strong>解释:</strong> (8-4) * (7-1) = 24
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> cards = [1, 2, 1, 2]
<strong>输出:</strong> false
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>cards.length == 4</code></li>
	<li><code>1 &lt;= cards[i] &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 四张牌用加减乘除算到 $24$，中间可任意加括号。牌只有四张，状态空间很小。
>
> 每次任取两数做四则得到新数，与剩余数组成更短序列再递归；只剩一个数时与 $24$ 比较（浮点容差）。除数 $0$ 跳过。

我们设计一个函数 $\textit{dfs}(\textit{nums})$，其中 $\textit{nums}$ 表示当前的数字序列，函数返回一个布尔值，表示是否存在一种排列方式，使得这个数字序列可以得到 $24$。

如果 $\textit{nums}$ 的长度为 $1$，那么只有当这个数字等于 $24$ 时，我们才返回 $\textit{true}$，否则返回 $\textit{false}$。

否则，我们可以枚举 $\textit{nums}$ 中的任意两个数 $a$ 和 $b$ 作为左右两个操作数，枚举 $a$ 和 $b$ 之间的运算符 $op$，那么 $a\ op\ b$ 的结果就可以作为新的数字序列的一个元素，我们将其加入到新的数字序列中，并从 $\textit{nums}$ 中移除 $a$ 和 $b$，然后递归地调用 $\textit{dfs}$ 函数，如果返回 $\textit{true}$，那么我们就找到了一种排列方式，使得这个数字序列可以得到 $24$，我们就返回 $\textit{true}$。

如果枚举完所有的情况都没有返回 $\textit{true}$，那么我们就返回 $\textit{false}$。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> Four cards and the four operations must make $24$. The state space is tiny.
>
> Pick two numbers, apply $+,-,*,/$, and recurse on the shorter list. A singleton within $10^{-6}$ of $24$ succeeds; skip division by zero.

We design a function $\textit{dfs}(\textit{nums})$, where $\textit{nums}$ represents the current number sequence. The function returns a boolean value indicating whether there exists a permutation that makes this number sequence equal to $24$.

If the length of $\textit{nums}$ is $1$, we return $\textit{true}$ only when this number is $24$, otherwise we return $\textit{false}$.

Otherwise, we can enumerate any two numbers $a$ and $b$ in $\textit{nums}$ as the left and right operands, and enumerate the operator $op$ between $a$ and $b$. The result of $a\ op\ b$ can be used as an element of the new number sequence. We add it to the new number sequence and remove $a$ and $b$ from $\textit{nums}$, then recursively call the $\textit{dfs}$ function. If it returns $\textit{true}$, it means we have found a permutation that makes this number sequence equal to $24$, and we return $\textit{true}$.

If none of the enumerated cases return $\textit{true}$, we return $\textit{false}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 4 张牌数字列表 cards"]) --> A["启动回溯函数 dfs(nums)"]
    A --> B{"nums 长度等于 1?"}
    B -->|"是"| C(["判断 abs(nums[0] - 24) 小于 1e-6 并返回"])
    B -->|"否"| D["枚举任意两张不同牌 nums[i], nums[j]"]
    D --> E["尝试加减乘除（跳过除数近 0）生成新数"]
    E --> F["将新数与剩余牌组成 nxt 递归 dfs(nxt)"]
    F --> G{"任一分支返回 true?"}
    G -->|"是"| T(["剪枝返回 true"])
    G -->|"否"| D
```

## 代码实现 / Implementation

### JavaScript

> 源码：[679 24 Game.js](./679%2024%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/24-game/description/
 */

/**
 * @param {number[]} cards
 * @return {boolean}
 */
function judgePoint24(cards) {
    const ops = [
        '+',
        '-',
        '*',
        '/'
    ];
    const dfs = (nums)=>{
        const n = nums.length;
        if (n === 1) {
            return Math.abs(nums[0] - 24) < 1e-6;
        }
        let ok = false;
        for(let i = 0; i < n; i++){
            for(let j = 0; j < n; j++){
                if (i !== j) {
                    const nxt = [];
                    for(let k = 0; k < n; k++){
                        if (k !== i && k !== j) {
                            nxt.push(nums[k]);
                        }
                    }
                    for (const op of ops){
                        switch(op){
                            case '/':
                                if (nums[j] === 0) {
                                    continue;
                                }
                                nxt.push(nums[i] / nums[j]);
                                break;
                            case '*':
                                nxt.push(nums[i] * nums[j]);
                                break;
                            case '+':
                                nxt.push(nums[i] + nums[j]);
                                break;
                            case '-':
                                nxt.push(nums[i] - nums[j]);
                                break;
                        }
                        ok = ok || dfs(nxt);
                        if (ok) {
                            return true;
                        }
                        nxt.pop();
                    }
                }
            }
        }
        return ok;
    };
    return dfs(cards);
}
```

### Go

> 源码：[679 24 Game.go](./679%2024%20Game.go)

```go
// @desc see:https://leetcode.com/problems/24-game/description/

func judgePoint24(cards []int) bool {
	ops := [4]rune{'+', '-', '*', '/'}
	nums := make([]float64, len(cards))
	for i, num := range cards {
		nums[i] = float64(num)
	}
	var dfs func([]float64) bool
	dfs = func(nums []float64) bool {
		n := len(nums)
		if n == 1 {
			return math.Abs(nums[0]-24) < 1e-6
		}
		ok := false
		for i := 0; i < n; i++ {
			for j := 0; j < n; j++ {
				if i != j {
					var nxt []float64
					for k := 0; k < n; k++ {
						if k != i && k != j {
							nxt = append(nxt, nums[k])
						}
					}
					for _, op := range ops {
						switch op {
						case '/':
							if nums[j] == 0 {
								continue
							}
							nxt = append(nxt, nums[i]/nums[j])
						case '*':
							nxt = append(nxt, nums[i]*nums[j])
						case '+':
							nxt = append(nxt, nums[i]+nums[j])
						case '-':
							nxt = append(nxt, nums[i]-nums[j])
						}
						ok = ok || dfs(nxt)
						if ok {
							return true
						}
						nxt = nxt[:len(nxt)-1]
					}
				}
			}
		}
		return ok
	}

	return dfs(nums)
}
```

### Rust

> 源码：[679 24 Game.rs](./679%2024%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/24-game/description/

impl Solution {
    pub fn judge_point24(cards: Vec<i32>) -> bool {
        fn dfs(nums: Vec<f64>) -> bool {
            let n = nums.len();
            if n == 1 {
                return (nums[0] - 24.0).abs() < 1e-6;
            }
            for i in 0..n {
                for j in 0..n {
                    if i == j {
                        continue;
                    }
                    let mut nxt = Vec::new();
                    for k in 0..n {
                        if k != i && k != j {
                            nxt.push(nums[k]);
                        }
                    }
                    for op in 0..4 {
                        let mut nxt2 = nxt.clone();
                        match op {
                            0 => {
                                nxt2.push(nums[i] + nums[j]);
                            }
                            1 => {
                                nxt2.push(nums[i] - nums[j]);
                            }
                            2 => {
                                nxt2.push(nums[i] * nums[j]);
                            }
                            3 => {
                                if nums[j].abs() < 1e-6 {
                                    continue;
                                }
                                nxt2.push(nums[i] / nums[j]);
                            }
                            _ => {}
                        }
                        if dfs(nxt2) {
                            return true;
                        }
                    }
                }
            }
            false
        }

        let nums: Vec<f64> = cards.into_iter().map(|x| x as f64).collect();
        dfs(nums)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #679](https://leetcode.cn/problems/24-game/description/) · [LeetCode #679](https://leetcode.com/problems/24-game/description/)。
