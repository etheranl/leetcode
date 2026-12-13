# [1496. 判断路径是否相交 (Path Crossing)](https://leetcode.cn/problems/path-crossing/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/path-crossing/description/) · [LeetCode 英文题面](https://leetcode.com/problems/path-crossing/description/) | 源码：[JavaScript](./1496%20Path%20Crossing.js) · [Go](./1496%20Path%20Crossing.go) · [Rust](./1496%20Path%20Crossing.rs)

## 题目描述

<p>给你一个字符串 <code>path</code>，其中 <code>path[i]</code> 的值可以是 <code>'N'</code>、<code>'S'</code>、<code>'E'</code> 或者 <code>'W'</code>，分别表示向北、向南、向东、向西移动一个单位。</p>

<p>你从二维平面上的原点 <code>(0, 0)</code> 处开始出发，按 <code>path</code> 所指示的路径行走。</p>

<p>如果路径在任何位置上与自身相交，也就是走到之前已经走过的位置，请返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/screen-shot-2020-06-10-at-123929-pm.png" style="height: 358px; width: 400px;" /></p>

<pre>
<strong>输入：</strong>path = "NES"
<strong>输出：</strong>false 
<strong>解释：</strong>该路径没有在任何位置相交。</pre>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/screen-shot-2020-06-10-at-123843-pm.png" style="height: 339px; width: 400px;" /></p>

<pre>
<strong>输入：</strong>path = "NESWW"
<strong>输出：</strong>true
<strong>解释：</strong>该路径经过原点两次。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= path.length &lt;= 10<sup>4</sup></code></li>
	<li><code>path[i]</code> 为 <code>'N'</code>、<code>'S'</code>、<code>'E'</code> 或 <code>'W'</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> $|\textit{path}|\le 10^4$，模拟行走并把访问过的格点放入集合。若下一步已在集合中则路径相交。

我们可以用一个哈希表 $\textit{vis}$ 记录路径上的点。初始时 $\textit{vis}$ 中只有原点 $(0, 0)$。

遍历字符串 $\textit{path}$，对于每个字符 $c$，根据 $c$ 的值更新当前位置 $(i, j)$，然后判断 $(i, j)$ 是否在 $\textit{vis}$ 中，如果在，则返回 `true`，否则将 $(i, j)$ 加入 $\textit{vis}$ 中。

遍历结束后，返回 `false`。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为字符串 $\textit{path}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $|\textit{path}|\le 10^4$. Walk the path and store visited cells. A step that lands on a stored cell crosses the path.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入方向串 path"]) --> A["置坐标 (0, 0) 并加入集合 vis"]
    A --> B["遍历字符 c，按 N/S/E/W 更新坐标 (i, j)"]
    B --> C{"(i, j) 是否已在 vis 中?"}
    C -->|"是"| D(["返回 true"])
    C -->|"否"| E["将 (i, j) 加入 vis 并继续"]
    E --> B
    B --> Z(["遍历结束未相交返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1496 Path Crossing.js](./1496%20Path%20Crossing.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/path-crossing/description/
 */

/**
 * @param {string} path
 * @return {boolean}
 */
function isPathCrossing(path) {
    let [i, j] = [
        0,
        0
    ];
    const vis = new Set();
    vis.add(0);
    for (const c of path){
        if (c === 'N') {
            --i;
        } else if (c === 'S') {
            ++i;
        } else if (c === 'E') {
            ++j;
        } else if (c === 'W') {
            --j;
        }
        const t = i * 20000 + j;
        if (vis.has(t)) {
            return true;
        }
        vis.add(t);
    }
    return false;
}
```

### Go

> 源码：[1496 Path Crossing.go](./1496%20Path%20Crossing.go)

```go
// @desc see:https://leetcode.com/problems/path-crossing/description/

func isPathCrossing(path string) bool {
	i, j := 0, 0
	vis := map[int]bool{0: true}
	for _, c := range path {
		switch c {
		case 'N':
			i--
		case 'S':
			i++
		case 'E':
			j++
		case 'W':
			j--
		}
		if vis[i*20000+j] {
			return true
		}
		vis[i*20000+j] = true
	}
	return false
}
```

### Rust

> 源码：[1496 Path Crossing.rs](./1496%20Path%20Crossing.rs)

```rust
// @desc see:https://leetcode.com/problems/path-crossing/description/

use std::collections::HashSet;

impl Solution {
    pub fn is_path_crossing(path: String) -> bool {
        let mut visited = HashSet::from([(0_u16, 0_u16)]);
        let mut current = (0_u16, 0_u16);

        for c in path.bytes() {
            match c {
                b'E' => current.0 += 1,
                b'N' => current.1 += 1,
                b'S' => current.1 -= 1,
                _ => current.0 -= 1,
            }

            if !visited.insert(current) {
                return true;
            }
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1496](https://leetcode.cn/problems/path-crossing/description/) · [LeetCode #1496](https://leetcode.com/problems/path-crossing/description/)。
