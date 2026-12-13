# [2005. 斐波那契树的移除子树游戏 (Subtree Removal Game with Fibonacci Tree) 🔒](https://leetcode.cn/problems/subtree-removal-game-with-fibonacci-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`数学`、`动态规划`、`二叉树`、`博弈`
>
> [力扣中文题面](https://leetcode.cn/problems/subtree-removal-game-with-fibonacci-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subtree-removal-game-with-fibonacci-tree/description/) | 源码：[JavaScript](./2005%20Subtree%20Removal%20Game%20with%20Fibonacci%20Tree.js) · [Go](./2005%20Subtree%20Removal%20Game%20with%20Fibonacci%20Tree.go) · [Rust](./2005%20Subtree%20Removal%20Game%20with%20Fibonacci%20Tree.rs)

## 题目描述

<p><strong>斐波那契</strong>树是一种按这种规则函数&nbsp;<code>order(n)</code>&nbsp;创建的二叉树：</p>

<ul>
	<li><code>order(0)</code> 是空树。</li>
	<li><code>order(1)</code>&nbsp;是一棵<strong>只有一个节点</strong>的二叉树。</li>
	<li><code>order(n)</code>&nbsp;是一棵根节点的左子树为&nbsp;<code>order(n - 2)</code>&nbsp;、右子树为&nbsp;<code>order(n - 1)</code>&nbsp;的二叉树。</li>
</ul>

<p>Alice 和&nbsp;Bob 在玩一种关于<strong>斐波那契</strong>树的游戏，由 Alice 先手。在每个回合中，每个玩家选择一个节点，然后移除该节点<strong>及</strong>其子树。只能删除根节点&nbsp;<code>root</code>&nbsp;的玩家输掉这场游戏。</p>

<p>给定一个整数&nbsp;<code>n</code>，假定两名玩家都按最优策略进行游戏，若 Alice 赢得这场游戏，返回&nbsp;<code>true</code>&nbsp;。若 Bob 赢得这场游戏，返回&nbsp;<code>false</code>&nbsp;。</p>

<p>一棵二叉树的子树&nbsp;<code>tree</code> 是由&nbsp;<code>tree</code>&nbsp;中某个节点及其所有后代节点组成的树。树&nbsp;<code>tree</code>&nbsp;也可当作自身的子树。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong><br />
<img src="./images/image-20210914173520-3.png" style="width: 200px; height: 184px;" /></p>

<pre>
<strong>输入:</strong> n = 3
<strong>输出:</strong> true
<strong>解释:</strong>
Alice 移除右子树中的节点 1。
Bob 要么移除左子树中的 1，要么移除右子树中的 2。
Alice 可以移除 Bob 未移除的任意节点。
Bob 只能删除根节点 3，所以 Bob 输了。
返回 true，因为 Alice 赢了。
</pre>

<p><strong>示例 2:</strong><br />
<img src="./images/image-20210914173634-4.png" style="width: 75px; height: 75px;" /></p>

<pre>
<strong>输入:</strong> n = 1
<strong>输出:</strong> false
<strong>解释:</strong>
Alice 只能移除根节点 1, 所以 Alice 输了。
返回 false，因为 Alice 输了。
</pre>

<p><strong>示例 3:</strong><br />
<img src="./images/image-20210914173425-1.png" style="width: 100px; height: 106px;" /></p>

<pre>
<strong>输入:</strong> n = 2
<strong>输出:</strong> true
<strong>解释:</strong>
Alice 删除节点 1.
Bob 只能删除根节点 2，所以 Bob 输了。
返回 true，因为 Alice 赢了。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 斐波那契树由 $\textit{order}(n-2)$ 与 $\textit{order}(n-1)$ 递归拼成，结点个数随 $n$ 指数增长，显式建树不可行。 $n \le 100$，需要的是先手必胜判定，而非模拟对局。
>
> 每次删除一个结点及其子树，等价于在若干独立子游戏上做减法博弈。根的左右子树的 Grundy 值决定整棵树是否为 $N$ 局面。
>
> 递推 $\textit{order}(n)$ 的胜负即可：空树与单结点为必败， $n \ge 2$ 时由左右子树的异或（或等价的奇偶规律）得到先手是否获胜。题面代码栏为空，思考仍按这一博弈归约书写。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A Fibonacci tree is built from $\textit{order}(n-2)$ and $\textit{order}(n-1)$; the node count grows exponentially, so materializing the tree is impossible. With $n \le 100$ we only need a first-player win test.
>
> Removing a node and its subtree is a subtraction game on independent subtrees. The Grundy numbers of the two children decide whether the root is an $N$-position.
>
> Recur on $\textit{order}(n)$: empty and singleton trees are losing; for $n \ge 2$ the xor (or an equivalent parity rule) of the children yields the winner. The code tabs are empty, so the write-up follows this game-theoretic reduction.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入斐波那契树阶数 n"]) --> A["每棵子树对应减法博弈，其 SG 值由左右子树决定"]
    A --> B["order(1) 为单节点胜，高阶树由左右子游戏异或递推"]
    B --> C["通过 SG 值递推发现胜负以 6 为周期循环"]
    C --> D{"判断 n mod 6 ≠ 1?"}
    D -->|"是"| E(["先手存在必胜策略，返回 true"])
    D -->|"否"| F(["先手处于必败态，返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2005 Subtree Removal Game with Fibonacci Tree.js](./2005%20Subtree%20Removal%20Game%20with%20Fibonacci%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subtree-removal-game-with-fibonacci-tree/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
var findGameWinner = function(n) {
  return n % 6 !== 1;
};
```

### Go

> 源码：[2005 Subtree Removal Game with Fibonacci Tree.go](./2005%20Subtree%20Removal%20Game%20with%20Fibonacci%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/subtree-removal-game-with-fibonacci-tree/description/

func findGameWinner(n int) bool {
	return n%6 != 1
}
```

### Rust

> 源码：[2005 Subtree Removal Game with Fibonacci Tree.rs](./2005%20Subtree%20Removal%20Game%20with%20Fibonacci%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/subtree-removal-game-with-fibonacci-tree/description/

impl Solution {
    pub fn find_game_winner(n: i32) -> bool {
        n % 6 != 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2005](https://leetcode.cn/problems/subtree-removal-game-with-fibonacci-tree/description/) · [LeetCode #2005](https://leetcode.com/problems/subtree-removal-game-with-fibonacci-tree/description/)。
