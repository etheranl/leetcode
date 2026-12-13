# [2326. 螺旋矩阵 IV (Spiral Matrix IV)](https://leetcode.cn/problems/spiral-matrix-iv/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`链表`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/spiral-matrix-iv/description/) · [LeetCode 英文题面](https://leetcode.com/problems/spiral-matrix-iv/description/) | 源码：[JavaScript](./2326%20Spiral%20Matrix%20IV.js) · [Go](./2326%20Spiral%20Matrix%20IV.go) · [Rust](./2326%20Spiral%20Matrix%20IV.rs)

## 题目描述

<p>给你两个整数：<code>m</code> 和 <code>n</code> ，表示矩阵的维数。</p>

<p>另给你一个整数链表的头节点 <code>head</code> 。</p>

<p>请你生成一个大小为 <code>m x n</code> 的螺旋矩阵，矩阵包含链表中的所有整数。链表中的整数从矩阵 <strong>左上角</strong> 开始、<strong>顺时针 </strong>按 <strong>螺旋</strong> 顺序填充。如果还存在剩余的空格，则用 <code>-1</code> 填充。</p>

<p>返回生成的矩阵。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/ex1new.jpg" style="width: 240px; height: 150px;">
<pre><strong>输入：</strong>m = 3, n = 5, head = [3,0,2,6,8,1,7,9,4,2,5,5,0]
<strong>输出：</strong>[[3,0,2,6,8],[5,0,-1,-1,1],[5,2,4,9,7]]
<strong>解释：</strong>上图展示了链表中的整数在矩阵中是如何排布的。
注意，矩阵中剩下的空格用 -1 填充。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/ex2.jpg" style="width: 221px; height: 60px;">
<pre><strong>输入：</strong>m = 1, n = 4, head = [0,1,2]
<strong>输出：</strong>[[0,1,2,-1]]
<strong>解释：</strong>上图展示了链表中的整数在矩阵中是如何从左到右排布的。 
注意，矩阵中剩下的空格用 -1 填充。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m, n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li>链表中节点数目在范围 <code>[1, m * n]</code> 内</li>
	<li><code>0 &lt;= Node.val &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 要把链表值按螺旋写入 $m \times n$ 矩阵，其余填 $-1$。格子至多 $10^5$，模拟走法即可，搜索或递归无必要。
>
> 预填 $-1$ 后，用方向数组右、下、左、上前进；下一步越界或已写入则转向。链表耗尽即停，未走到的格子保持 $-1$。

我们定义一个二维数组 $\textit{ans}$，用来存放链表中的元素，初始时全部填充为 $-1$。定义三个变量 $i, j, k$，分别表示当前的行、列和方向。定义一个数组 $\textit{dirs}$，表示四个方向的偏移量。

然后我们开始遍历链表，每次遍历一个节点，就将当前节点的值填充到 $\textit{ans}[i][j]$ 中，然后更新链表的指针，如果链表为空，说明所有的元素都已经填充完毕，退出循环。

否则，我们需要找到下一个元素的位置，我们可以通过当前位置 $(i, j)$ 和当前方向 $k$ 来计算下一个位置 $(x, y)$，如果 $(x, y)$ 在矩阵的范围内，并且 $\textit{ans}[x][y]$ 为 $-1$，说明 $(x, y)$ 还没有被填充过，我们就将 $(x, y)$ 作为下一个位置，否则我们需要更换方向。

遍历完链表之后，我们就得到了一个螺旋矩阵，返回即可。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别表示矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Fill a $m \times n$ matrix in spiral order from a list, leaving $-1$ elsewhere. At most $10^5$ cells, so a walk is enough.
>
> Prefill $-1$, then step right, down, left, up. Turn when the next cell is out of range or already written. Stop when the list ends; untouched cells stay $-1$.

We define a two-dimensional array $\textit{ans}$ to store the elements in the linked list, initially all filled with $-1$. We define three variables $i, j, k$, representing the current row, column, and direction respectively. We define an array $\textit{dirs}$ to represent the offsets of the four directions.

Then we start traversing the linked list. Each time we traverse a node, we fill the current node's value into $\textit{ans}[i][j]$, then update the linked list pointer. If the linked list is empty, it means all elements have been filled and we exit the loop.

Otherwise, we need to find the position of the next element. We can calculate the next position $(x, y)$ through the current position $(i, j)$ and the current direction $k$. If $(x, y)$ is within the range of the matrix, and $\textit{ans}[x][y]$ is $-1$, it means $(x, y)$ has not been filled yet, so we take $(x, y)$ as the next position. Otherwise, we need to change the direction.

After traversing the linked list, we get a spiral matrix and return it.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ represent the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m, n 与链表 head"]) --> A["初始化 m×n 矩阵全为 -1, 坐标 (0,0) 与右方向"]
    A --> B{"链表节点 head 非空?"}
    B -->|"否"| Z(["返回结果矩阵 ans"])
    B -->|"是"| C["写入 ans[i][j] = head.val, head 前进"]
    C --> D{"下一格越界或值 ≠ -1?"}
    D -->|"是"| E["方向顺时针旋转 90 度并前进"]
    D -->|"否"| F["按当前方向前进一格"]
    E --> B
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2326 Spiral Matrix IV.js](./2326%20Spiral%20Matrix%20IV.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/spiral-matrix-iv/description/
 */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {number} m
 * @param {number} n
 * @param {ListNode} head
 * @return {number[][]}
 */
function spiralMatrix(m, n, head) {
    const ans = Array.from({
        length: m
    }, ()=>Array(n).fill(-1));
    const dirs = [
        0,
        1,
        0,
        -1,
        0
    ];
    let [i, j, k] = [
        0,
        0,
        0
    ];
    while(1){
        ans[i][j] = head.val;
        head = head.next;
        if (!head) {
            break;
        }
        while(1){
            const [x, y] = [
                i + dirs[k],
                j + dirs[k + 1]
            ];
            if (x >= 0 && x < m && y >= 0 && y < n && ans[x][y] === -1) {
                i = x;
                j = y;
                break;
            }
            k = (k + 1) % 4;
        }
    }
    return ans;
}
```

### Go

> 源码：[2326 Spiral Matrix IV.go](./2326%20Spiral%20Matrix%20IV.go)

```go
// @desc see:https://leetcode.com/problems/spiral-matrix-iv/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func spiralMatrix(m int, n int, head *ListNode) [][]int {
	ans := make([][]int, m)
	for i := range ans {
		ans[i] = make([]int, n)
		for j := range ans[i] {
			ans[i][j] = -1
		}
	}
	i, j, k := 0, 0, 0
	dirs := [5]int{0, 1, 0, -1, 0}
	for {
		ans[i][j] = head.Val
		if head = head.Next; head == nil {
			break
		}
		for {
			x, y := i+dirs[k], j+dirs[k+1]
			if x >= 0 && x < m && y >= 0 && y < n && ans[x][y] == -1 {
				i, j = x, y
				break
			}
			k = (k + 1) % 4
		}
	}
	return ans
}
```

### Rust

> 源码：[2326 Spiral Matrix IV.rs](./2326%20Spiral%20Matrix%20IV.rs)

```rust
// @desc see:https://leetcode.com/problems/spiral-matrix-iv/description/

impl Solution {
    pub fn spiral_matrix(m: i32, n: i32, head: Option<Box<ListNode>>) -> Vec<Vec<i32>> {
        let m = m.cast_unsigned() as usize;
        let n = n.cast_unsigned() as usize;
        let mut result = vec![vec![-1; n]; m];
        let mut top = 0;
        let mut bottom = m;
        let mut left = 0;
        let mut right = n;
        let mut node = head;

        'outer: loop {
            // Right.

            for target in &mut result[top][left..right] {
                if let Some(boxed_node) = node {
                    node = boxed_node.next;
                    *target = boxed_node.val;
                } else {
                    break 'outer;
                }
            }

            top += 1;

            if top == bottom {
                break;
            }

            // Down.

            for row in &mut result[top..bottom] {
                if let Some(boxed_node) = node {
                    node = boxed_node.next;
                    row[right - 1] = boxed_node.val;
                } else {
                    break 'outer;
                }
            }

            right -= 1;

            if left == right {
                break;
            }

            // Left.

            for target in &mut result[bottom - 1][left..right].iter_mut().rev() {
                if let Some(boxed_node) = node {
                    node = boxed_node.next;
                    *target = boxed_node.val;
                } else {
                    break 'outer;
                }
            }

            bottom -= 1;

            if top == bottom {
                break;
            }

            // Up.

            for row in &mut result[top..bottom].iter_mut().rev() {
                if let Some(boxed_node) = node {
                    node = boxed_node.next;
                    row[left] = boxed_node.val;
                } else {
                    break 'outer;
                }
            }

            left += 1;

            if left == right {
                break;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2326](https://leetcode.cn/problems/spiral-matrix-iv/description/) · [LeetCode #2326](https://leetcode.com/problems/spiral-matrix-iv/description/)。
