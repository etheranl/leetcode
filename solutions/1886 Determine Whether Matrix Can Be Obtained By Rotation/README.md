# [1886. 判断矩阵经轮转后是否一致 (Determine Whether Matrix Can Be Obtained By Rotation)](https://leetcode.cn/problems/determine-whether-matrix-can-be-obtained-by-rotation/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/determine-whether-matrix-can-be-obtained-by-rotation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/determine-whether-matrix-can-be-obtained-by-rotation/description/) | 源码：[JavaScript](./1886%20Determine%20Whether%20Matrix%20Can%20Be%20Obtained%20By%20Rotation.js) · [Go](./1886%20Determine%20Whether%20Matrix%20Can%20Be%20Obtained%20By%20Rotation.go) · [Rust](./1886%20Determine%20Whether%20Matrix%20Can%20Be%20Obtained%20By%20Rotation.rs)

## 题目描述

<p>给你两个大小为 <code>n x n</code> 的二进制矩阵 <code>mat</code> 和 <code>target</code> 。现<strong> 以 90 度顺时针轮转 </strong>矩阵 <code>mat</code> 中的元素 <strong>若干次</strong> ，如果能够使 <code>mat</code> 与 <code>target</code> 一致，返回 <code>true</code> ；否则，返回<em> </em><code>false</code><em> 。</em></p>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/grid3.png" style="width: 301px; height: 121px;" />
<pre>
<strong>输入：</strong>mat = [[0,1],[1,0]], target = [[1,0],[0,1]]
<strong>输出：</strong>true
<strong>解释：</strong>顺时针轮转 90 度一次可以使 mat 和 target 一致。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/grid4.png" style="width: 301px; height: 121px;" />
<pre>
<strong>输入：</strong>mat = [[0,1],[1,1]], target = [[1,0],[0,1]]
<strong>输出：</strong>false
<strong>解释：</strong>无法通过轮转矩阵中的元素使 equal 与 target 一致。
</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/grid4.png" style="width: 661px; height: 184px;" />
<pre>
<strong>输入：</strong>mat = [[0,0,0],[0,1,0],[1,1,1]], target = [[1,1,1],[0,1,0],[0,0,0]]
<strong>输出：</strong>true
<strong>解释：</strong>顺时针轮转 90 度两次可以使 mat 和 target 一致。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == mat.length == target.length</code></li>
	<li><code>n == mat[i].length == target[i].length</code></li>
	<li><code>1 <= n <= 10</code></li>
	<li><code>mat[i][j]</code> 和 <code>target[i][j]</code> 不是 <code>0</code> 就是 <code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：原地比较

> **思考**
>
> 判断 $\textit{mat}$ 旋转 $0/90/180/270$ 度后是否能得到 $\textit{target}$。可生成四份新矩阵再比较，但 $n\le 10$，原地对照即可。
>
> 四种旋转把 $(i,j)$ 分别映到 $(i,j)$、 $(j,n-1-i)$、 $(n-1-i,n-1-j)$、 $(n-1-j,i)$。用四位掩码同时检验，某格不匹配则关掉对应位，全部关掉即可提前失败。

我们观察矩阵的轮转规律，发现对于矩阵中的元素 $\textit{mat}[i][j]$，它在轮转 90 度后会出现在 $\textit{mat}[j][n-1-i]$ 的位置，在轮转 180 度后会出现在 $\textit{mat}[n-1-i][n-1-j]$ 的位置，在轮转 270 度后会出现在 $\textit{mat}[n-1-j][i]$ 的位置。

因此，我们可以用一个整数 $ok$ 来记录当前轮转的状态，初始值为 `0b1111`，表示四种轮转状态都可能。对于矩阵中的每个元素，我们比较它在不同轮转状态下的位置与目标矩阵中的对应位置的元素是否相等，如果不相等，则将对应的轮转状态从 $ok$ 中去掉。最后，如果 $ok$ 不为零，说明至少有一种轮转状态可以使矩阵与目标矩阵一致，返回 $\textit{true}$；否则，返回 $\textit{false}$。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是矩阵的大小。

## Solution Explanation (English)

### Solution 1: In-Place Comparison

> **Thinking**
>
> Decide whether $\textit{mat}$ rotated by $0/90/180/270$ degrees equals $\textit{target}$. Building four copies works for $n\le 10$, but we can compare in place.
>
> The four maps send $(i,j)$ to $(i,j)$, $(j,n-1-i)$, $(n-1-i,n-1-j)$, and $(n-1-j,i)$. A four-bit mask tracks which rotations still match; a mismatch clears a bit, and we stop if the mask becomes $0$.

We observe the rotation pattern of the matrix and find that for an element $\textit{mat}[i][j]$, after rotating 90 degrees it appears at position $\textit{mat}[j][n-1-i]$, after rotating 180 degrees it appears at position $\textit{mat}[n-1-i][n-1-j]$, and after rotating 270 degrees it appears at position $\textit{mat}[n-1-j][i]$.

Therefore, we can use an integer $ok$ to record the current rotation state, initialized to `0b1111`, indicating that all four rotation states are possible. For each element in the matrix, we compare whether its position under different rotation states matches the corresponding element in the target matrix. If they are not equal, we remove that rotation state from $ok$. Finally, if $ok$ is not zero, it means at least one rotation state can make the matrix consistent with the target matrix, and we return $\textit{true}$; otherwise, we return $\textit{false}$.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the size of the matrix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 4 位掩码 ok = 1111 对应四种旋转"]) --> A["遍历所有矩阵坐标 (i, j)"]
    A --> B["将 mat 旋转 0/90/180/270° 映射值对照 target[i][j]"]
    B --> C["某角度不匹配则清除 ok 对应比特位"]
    C --> A
    A -->|"遍历结束"| D{"掩码 ok ≠ 0?"}
    D -->|"是"| E(["返回 true"])
    D -->|"否"| Z(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1886 Determine Whether Matrix Can Be Obtained By Rotation.js](./1886%20Determine%20Whether%20Matrix%20Can%20Be%20Obtained%20By%20Rotation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/determine-whether-matrix-can-be-obtained-by-rotation/description/
 */

/**
 * @param {number[][]} mat
 * @param {number[][]} target
 * @return {boolean}
 */
function findRotation(mat, target) {
    const n = mat.length;
    let ok = 0b1111;
    for(let i = 0; i < n; i++){
        for(let j = 0; j < n; j++){
            if (mat[i][j] !== target[i][j]) {
                ok &= ~0b0001;
            }
            if (mat[j][n - 1 - i] !== target[i][j]) {
                ok &= ~0b0010;
            }
            if (mat[n - 1 - i][n - 1 - j] !== target[i][j]) {
                ok &= ~0b0100;
            }
            if (mat[n - 1 - j][i] !== target[i][j]) {
                ok &= ~0b1000;
            }
            if (ok === 0) {
                return false;
            }
        }
    }
    return ok !== 0;
}
```

### Go

> 源码：[1886 Determine Whether Matrix Can Be Obtained By Rotation.go](./1886%20Determine%20Whether%20Matrix%20Can%20Be%20Obtained%20By%20Rotation.go)

```go
// @desc see:https://leetcode.com/problems/determine-whether-matrix-can-be-obtained-by-rotation/description/

func findRotation(mat [][]int, target [][]int) bool {
    n := len(mat)
    ok := 0b1111

    for i := 0; i < n; i++ {
        for j := 0; j < n; j++ {
            if mat[i][j] != target[i][j] {
                ok &= ^0b0001
            }
            if mat[j][n-1-i] != target[i][j] {
                ok &= ^0b0010
            }
            if mat[n-1-i][n-1-j] != target[i][j] {
                ok &= ^0b0100
            }
            if mat[n-1-j][i] != target[i][j] {
                ok &= ^0b1000
            }
            if ok == 0 {
                return false
            }
        }
    }

    return ok != 0
}
```

### Rust

> 源码：[1886 Determine Whether Matrix Can Be Obtained By Rotation.rs](./1886%20Determine%20Whether%20Matrix%20Can%20Be%20Obtained%20By%20Rotation.rs)

```rust
// @desc see:https://leetcode.com/problems/determine-whether-matrix-can-be-obtained-by-rotation/description/

impl Solution {
    pub fn find_rotation(mat: Vec<Vec<i32>>, target: Vec<Vec<i32>>) -> bool {
        let n = mat.len();
        let mut ok: i32 = 0b1111;

        for i in 0..n {
            for j in 0..n {
                if mat[i][j] != target[i][j] {
                    ok &= !0b0001;
                }
                if mat[j][n - 1 - i] != target[i][j] {
                    ok &= !0b0010;
                }
                if mat[n - 1 - i][n - 1 - j] != target[i][j] {
                    ok &= !0b0100;
                }
                if mat[n - 1 - j][i] != target[i][j] {
                    ok &= !0b1000;
                }
                if ok == 0 {
                    return false;
                }
            }
        }

        ok != 0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1886](https://leetcode.cn/problems/determine-whether-matrix-can-be-obtained-by-rotation/description/) · [LeetCode #1886](https://leetcode.com/problems/determine-whether-matrix-can-be-obtained-by-rotation/description/)。
