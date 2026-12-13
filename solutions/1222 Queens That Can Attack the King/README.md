# [1222. 可以攻击国王的皇后 (Queens That Can Attack the King)](https://leetcode.cn/problems/queens-that-can-attack-the-king/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/queens-that-can-attack-the-king/description/) · [LeetCode 英文题面](https://leetcode.com/problems/queens-that-can-attack-the-king/description/) | 源码：[JavaScript](./1222%20Queens%20That%20Can%20Attack%20the%20King.js) · [Go](./1222%20Queens%20That%20Can%20Attack%20the%20King.go) · [Rust](./1222%20Queens%20That%20Can%20Attack%20the%20King.rs)

## 题目描述

<p>在一个 <strong>下标从 0 开始</strong> 的 <code>8 x 8</code> 棋盘上，可能有多个黑皇后和一个白国王。</p>

<p>给你一个二维整数数组 <code>queens</code>，其中 <code>queens[i] = [xQueeni, yQueeni]</code> 表示第 <code>i</code> 个黑皇后在棋盘上的位置。还给你一个长度为 <code>2</code> 的整数数组 <code>king</code>，其中 <code>king = [xKing, yKing]</code> 表示白国王的位置。</p>

<p>返回 <em>能够直接攻击国王的黑皇后的坐标</em>。你可以以 <strong>任何顺序</strong> 返回答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/1703052515-HqjAJq-chess1.jpg" style="width: 400px; height: 400px;" /></p>

<pre>
<strong>输入：</strong>queens = [[0,1],[1,0],[4,0],[0,4],[3,3],[2,4]], king = [0,0]
<strong>输出：</strong>[[0,1],[1,0],[3,3]]
<strong>解释：</strong>上面的图示显示了三个可以直接攻击国王的皇后和三个不能攻击国王的皇后（用红色虚线标记）。
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/1703052660-bPPflt-chess2.jpg" style="width: 400px; height: 400px;" /></strong></p>

<pre>
<strong>输入：</strong>queens = [[0,0],[1,1],[2,2],[3,4],[3,5],[4,4],[4,5]], king = [3,3]
<strong>输出：</strong>[[2,2],[3,4],[4,4]]
<strong>解释：</strong>上面的图示显示了三个能够直接攻击国王的黑皇后和三个不能攻击国王的黑皇后（用红色虚线标记）。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><meta charset="UTF-8" /><code>1 &lt;= queens.length &lt; 64</code></li>
	<li><code>queens[i].length == king.length == 2</code></li>
	<li><code>0 &lt;= xQueen<sub>i</sub>, yQueen<sub>i</sub>, xKing, yKing &lt; 8</code></li>
	<li>所有给定的位置都是 <strong>唯一</strong> 的。</li>
</ul>

## 解题思路（中文）

### 方法一：直接搜索

> **思考**
>
> 棋盘仅 $8\times 8$，皇后不足 $64$ 个。能攻击国王的皇后必须与国王同行、列或斜线，且中间无其他皇后。从国王沿八个方向外走，每个方向遇到的第一枚皇后即该方向唯一攻击者。
>
> 先把皇后坐标放入集合以便 $O(1)$ 查询，再从国王位置沿八个单位向量延伸，命中则记录并停止该方向。方向搜索保证遮挡关系，集合保证每步判定为常数。

我们先将所有皇后的位置存入哈希表或者二维数组 $s$ 中。

接下来，我们从国王的位置开始，依次向上、下、左、右、左上、右上、左下、右下八个方向搜索，如果某个方向上存在皇后，那么就将其位置加入答案中，并且停止继续搜索该方向。

搜索结束后，返回答案即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。本题中 $n = 8$。

## Solution Explanation (English)

### Solution 1: Direct Search

> **Thinking**
>
> The board is $8\times 8$ with fewer than $64$ queens. A queen attacks the king only on the same row, column, or diagonal, with no queen in between. Walking outward from the king, the first queen on each of the eight rays is the unique attacker on that ray.
>
> We store queen cells in a set for $O(1)$ tests, then step from the king along the eight unit vectors, recording a hit and stopping that ray. The walk encodes blocking; the set keeps each step constant-time.

First, we store all the positions of the queens in a hash table or a two-dimensional array $s$.

Next, starting from the position of the king, we search in the eight directions: up, down, left, right, upper left, upper right, lower left, and lower right. If there is a queen in a certain direction, we add its position to the answer and stop continuing to search in that direction.

After the search is over, we return the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$. In this problem, $n = 8$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 queens 与国王坐标 king"]) --> A["将皇后坐标标记至 8x8 棋盘数组 s"]
    A --> B["从 king 出发枚举 8 个单位方向向量"]
    B --> C["沿当前方向逐步外移坐标 (x, y)"]
    C --> D{"坐标仍在 8x8 棋盘内?"}
    D -->|"否"| B
    D -->|"是"| E{"s[x][y] 存在皇后?"}
    E -->|"是"| F["记录该皇后并停止当前方向搜索"]
    E -->|"否"| C
    F --> Z(["八方向扫描结束返回结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1222 Queens That Can Attack the King.js](./1222%20Queens%20That%20Can%20Attack%20the%20King.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/queens-that-can-attack-the-king/description/
 */

/**
 * @param {number[][]} queens
 * @param {number[]} king
 * @return {number[][]}
 */
function queensAttacktheKing(queens, king) {
    const n = 8;
    const s = Array.from({
        length: n
    }, ()=>Array.from({
            length: n
        }, ()=>false));
    queens.forEach(([x, y])=>s[x][y] = true);
    const ans = [];
    for(let a = -1; a <= 1; ++a){
        for(let b = -1; b <= 1; ++b){
            if (a || b) {
                let [x, y] = [
                    king[0] + a,
                    king[1] + b
                ];
                while(x >= 0 && x < n && y >= 0 && y < n){
                    if (s[x][y]) {
                        ans.push([
                            x,
                            y
                        ]);
                        break;
                    }
                    x += a;
                    y += b;
                }
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1222 Queens That Can Attack the King.go](./1222%20Queens%20That%20Can%20Attack%20the%20King.go)

```go
// @desc see:https://leetcode.com/problems/queens-that-can-attack-the-king/description/

func queensAttacktheKing(queens [][]int, king []int) (ans [][]int) {
	n := 8
	s := [8][8]bool{}
	for _, q := range queens {
		s[q[0]][q[1]] = true
	}
	for a := -1; a <= 1; a++ {
		for b := -1; b <= 1; b++ {
			if a != 0 || b != 0 {
				x, y := king[0]+a, king[1]+b
				for 0 <= x && x < n && 0 <= y && y < n {
					if s[x][y] {
						ans = append(ans, []int{x, y})
						break
					}
					x += a
					y += b
				}
			}
		}
	}
	return
}
```

### Rust

> 源码：[1222 Queens That Can Attack the King.rs](./1222%20Queens%20That%20Can%20Attack%20the%20King.rs)

```rust
// @desc see:https://leetcode.com/problems/queens-that-can-attack-the-king/description/

impl Solution {
    pub fn queens_attackthe_king(queens: Vec<Vec<i32>>, king: Vec<i32>) -> Vec<Vec<i32>> {
        let mut board = 0_u64;

        for queen in queens.iter().map(Vec::as_slice) {
            let [y, x] = queen.try_into().unwrap();

            board |= 1 << (8 * y + x);
        }

        let [king_y, king_x] = king.try_into().unwrap();
        let (king_y, king_x) = (king_y.cast_unsigned(), king_x.cast_unsigned());
        let mut result = queens;
        let mut result_length = 0;

        for (y_diff, x_diff) in [
            (u32::MAX, u32::MAX),
            (u32::MAX, 0),
            (u32::MAX, 1),
            (0, u32::MAX),
            (0, 1),
            (1, u32::MAX),
            (1, 0),
            (1, 1),
        ] {
            let mut y = king_y;
            let mut x = king_x;

            loop {
                y = y.wrapping_add(y_diff);
                x = x.wrapping_add(x_diff);

                if y < 8 && x < 8 {
                    if board & (1 << (8 * y + x)) != 0 {
                        result[result_length].splice(.., [y as i32, x as i32]);
                        result_length += 1;

                        break;
                    }
                } else {
                    break;
                }
            }
        }

        result.truncate(result_length);

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1222](https://leetcode.cn/problems/queens-that-can-attack-the-king/description/) · [LeetCode #1222](https://leetcode.com/problems/queens-that-can-attack-the-king/description/)。
