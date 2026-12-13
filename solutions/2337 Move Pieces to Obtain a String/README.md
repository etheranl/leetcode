# [2337. 移动片段得到字符串 (Move Pieces to Obtain a String)](https://leetcode.cn/problems/move-pieces-to-obtain-a-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/move-pieces-to-obtain-a-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/move-pieces-to-obtain-a-string/description/) | 源码：[JavaScript](./2337%20Move%20Pieces%20to%20Obtain%20a%20String.js) · [Go](./2337%20Move%20Pieces%20to%20Obtain%20a%20String.go) · [Rust](./2337%20Move%20Pieces%20to%20Obtain%20a%20String.rs)

## 题目描述

<p>给你两个字符串 <code>start</code> 和 <code>target</code> ，长度均为 <code>n</code> 。每个字符串 <strong>仅</strong> 由字符 <code>'L'</code>、<code>'R'</code> 和 <code>'_'</code> 组成，其中：</p>

<ul>
	<li>字符 <code>'L'</code> 和 <code>'R'</code> 表示片段，其中片段 <code>'L'</code> 只有在其左侧直接存在一个 <strong>空位</strong> 时才能向 <strong>左</strong> 移动，而片段 <code>'R'</code> 只有在其右侧直接存在一个 <strong>空位</strong> 时才能向 <strong>右</strong> 移动。</li>
	<li>字符 <code>'_'</code> 表示可以被 <strong>任意</strong> <code>'L'</code> 或 <code>'R'</code> 片段占据的空位。</li>
</ul>

<p>如果在移动字符串 <code>start</code> 中的片段任意次之后可以得到字符串 <code>target</code> ，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>start = "_L__R__R_", target = "L______RR"
<strong>输出：</strong>true
<strong>解释：</strong>可以从字符串 start 获得 target ，需要进行下面的移动：
- 将第一个片段向左移动一步，字符串现在变为 "<strong>L</strong>___R__R_" 。
- 将最后一个片段向右移动一步，字符串现在变为 "L___R___<strong>R</strong>" 。
- 将第二个片段向右移动三步，字符串现在变为 "L______<strong>R</strong>R" 。
可以从字符串 start 得到 target ，所以返回 true 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>start = "R_L_", target = "__LR"
<strong>输出：</strong>false
<strong>解释：</strong>字符串 start 中的 'R' 片段可以向右移动一步得到 "_<strong>R</strong>L_" 。
但是，在这一步之后，不存在可以移动的片段，所以无法从字符串 start 得到 target 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>start = "_R", target = "R_"
<strong>输出：</strong>false
<strong>解释：</strong>字符串 start 中的片段只能向右移动，所以无法从字符串 start 得到 target 。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == start.length == target.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>start</code> 和 <code>target</code> 由字符 <code>'L'</code>、<code>'R'</code> 和 <code>'_'</code> 组成</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> `L` 只能左移、`R` 只能右移，且二者不能穿过对方。 $n \le 10^5$，模拟逐步移动过慢。去掉空位后，两串的字母序列必须相同。
>
> 抽出非 `_` 字符及其下标。对应字母不同则失败；`L` 的起点不能在目标右侧，`R` 不能在目标左侧。

替换操作实际上是将 `L` 往左移动（`L` 左边为 `_` 时才能移动），`R` 往右移动（`R` 右边是 `_` 时才能移动），但 `L` 无法穿过 `R`。所以，如果去掉 `start` 和 `target` 中的所有 `_`，剩下的字符应该是相同的，否则返回 `false`。

我们使用双指针 $i$ 和 $j$ 从头到尾遍历 `start` 和 `target`：

- 如果当前字符为 `L` 且 $i\lt j$，那么这个 `L` 无法向右移动，返回 `false`；
- 如果当前字符为 `R` 且 $i\gt j$，那么这个 `R` 无法向左移动，返回 `false`。

如果双指针均遍历到末尾，返回 `true`。

时间复杂度 $O(n)$。其中 $n$ 表示字符串 $\textit{start}$ 或 $\textit{target}$ 的长度。

相似题目：

- [777. 在 LR 字符串中交换相邻字符](https://github.com/doocs/leetcode/blob/main/solution/0700-0799/0777.Swap%20Adjacent%20in%20LR%20String/README.md)

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> `L` moves only left, `R` only right, and they cannot pass. $n \le 10^5$ rules out step-by-step simulation. After dropping blanks, the letter sequences must match.
>
> Extract non-`_` characters with indices. Mismatched letters fail; an `L` cannot start to the right of its target, nor an `R` to the left.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 start 与 target"]) --> A["比较去掉下划线后的字符序列"]
    A --> B{"两序列是否一致?"}
    B -->|"否"| F(["返回 false"])
    B -->|"是"| C["双指针 i, j 跳过下划线对齐对应字符"]
    C --> D{"L 满足 i ≥ j 且 R 满足 i ≤ j?"}
    D -->|"否"| F
    D -->|"是"| E{"已遍历到末尾?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2337 Move Pieces to Obtain a String.js](./2337%20Move%20Pieces%20to%20Obtain%20a%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/move-pieces-to-obtain-a-string/description/
 */

/**
 * @param {string} start
 * @param {string} target
 * @return {boolean}
 */
function canChange(start, target) {
    if ([
        ...start
    ].filter((c)=>c !== '_').join('') !== [
        ...target
    ].filter((c)=>c !== '_').join('')) {
        return false;
    }
    const n = start.length;
    let i = 0;
    let j = 0;
    while(i < n || j < n){
        while(start[i] === '_'){
            i++;
        }
        while(target[j] === '_'){
            j++;
        }
        if (start[i] === 'R') {
            if (i > j) {
                return false;
            }
        }
        if (start[i] === 'L') {
            if (i < j) {
                return false;
            }
        }
        i++;
        j++;
    }
    return true;
}
```

### Go

> 源码：[2337 Move Pieces to Obtain a String.go](./2337%20Move%20Pieces%20to%20Obtain%20a%20String.go)

```go
// @desc see:https://leetcode.com/problems/move-pieces-to-obtain-a-string/description/

func canChange(start string, target string) bool {
	f := func(s string) [][]int {
		res := [][]int{}
		for i, c := range s {
			if c == 'L' {
				res = append(res, []int{1, i})
			} else if c == 'R' {
				res = append(res, []int{2, i})
			}
		}
		return res
	}

	a, b := f(start), f(target)
	if len(a) != len(b) {
		return false
	}
	for i, x := range a {
		y := b[i]
		if x[0] != y[0] {
			return false
		}
		if x[0] == 1 && x[1] < y[1] {
			return false
		}
		if x[0] == 2 && x[1] > y[1] {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[2337 Move Pieces to Obtain a String.rs](./2337%20Move%20Pieces%20to%20Obtain%20a%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/move-pieces-to-obtain-a-string/description/

impl Solution {
    pub fn can_change(start: String, target: String) -> bool {
        let top = start.as_bytes();
        let bottom = target.as_bytes();
        let mut i = 0;
        let mut j = 0;

        while let Some(&y) = bottom.get(j) {
            match y {
                b'L' => loop {
                    if let Some(&x) = top.get(i) {
                        match x {
                            b'L' => {
                                if i < j {
                                    return false;
                                }

                                i += 1;

                                break;
                            }
                            b'R' => return false,
                            _ => i += 1,
                        }
                    } else {
                        return false;
                    }
                },
                b'R' => {
                    let window = &top[..=j];

                    loop {
                        if let Some(&x) = window.get(i) {
                            match x {
                                b'L' => return false,
                                b'R' => {
                                    i += 1;

                                    break;
                                }
                                _ => i += 1,
                            }
                        } else {
                            return false;
                        }
                    }
                }
                _ => {}
            }

            j += 1;
        }

        while let Some(&c) = top.get(i) {
            if c != b'_' {
                return false;
            }

            i += 1;
        }

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2337](https://leetcode.cn/problems/move-pieces-to-obtain-a-string/description/) · [LeetCode #2337](https://leetcode.com/problems/move-pieces-to-obtain-a-string/description/)。
