# [1535. 找出数组游戏的赢家 (Find the Winner of an Array Game)](https://leetcode.cn/problems/find-the-winner-of-an-array-game/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-winner-of-an-array-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-winner-of-an-array-game/description/) | 源码：[JavaScript](./1535%20Find%20the%20Winner%20of%20an%20Array%20Game.js) · [Go](./1535%20Find%20the%20Winner%20of%20an%20Array%20Game.go) · [Rust](./1535%20Find%20the%20Winner%20of%20an%20Array%20Game.rs)

## 题目描述

<p>给你一个由 <strong>不同</strong> 整数组成的整数数组 <code>arr</code> 和一个整数 <code>k</code> 。</p>

<p>每回合游戏都在数组的前两个元素（即 <code>arr[0]</code> 和 <code>arr[1]</code> ）之间进行。比较 <code>arr[0]</code> 与 <code>arr[1]</code> 的大小，较大的整数将会取得这一回合的胜利并保留在位置 <code>0</code> ，较小的整数移至数组的末尾。当一个整数赢得 <code>k</code> 个连续回合时，游戏结束，该整数就是比赛的 <strong>赢家</strong> 。</p>

<p>返回赢得比赛的整数。</p>

<p>题目数据 <strong>保证</strong> 游戏存在赢家。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>arr = [2,1,3,5,4,6,7], k = 2
<strong>输出：</strong>5
<strong>解释：</strong>一起看一下本场游戏每回合的情况：
<img alt="" src="./images/q-example.png" style="height: 90px; width: 400px;">
因此将进行 4 回合比赛，其中 5 是赢家，因为它连胜 2 回合。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>arr = [3,2,1], k = 10
<strong>输出：</strong>3
<strong>解释：</strong>3 将会在前 10 个回合中连续获胜。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>arr = [1,9,8,2,3,7,6,4,5], k = 7
<strong>输出：</strong>9
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>arr = [1,11,22,33,44,55,66,77,88,99], k = 1000000000
<strong>输出：</strong>99
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= arr.length &lt;= 10^5</code></li>
	<li><code>1 &lt;= arr[i] &lt;= 10^6</code></li>
	<li><code>arr</code> 所含的整数 <strong>各不相同</strong> 。</li>
	<li><code>1 &lt;= k &lt;= 10^9</code></li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 每轮比较队首两个数，大者赢得一场并回到队首， $k$ 可达 $10^9$，不能真的模拟那么多轮。
>
> 无论谁赢，下一轮都是「当前胜者」对阵尚未出场的下一个元素。连续获胜 $k$ 场者即为答案；若扫完整列仍无人达到 $k$，胜者只能是全局最大值，因为它之后再不会输。

我们注意到，每次会比较数组的前两个元素，不管结果怎么样，下一次的比较，一定是轮到了数组中的下一个元素和当前的胜者进行比较。因此，如果循环了 $n-1$ 次，那么最后的胜者一定是数组中的最大元素。否则，如果某个元素连续胜出了 $k$ 次，那么这个元素就是最后的胜者。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

相似题目：

- [3175. 找到连续赢 K 场比赛的第一位玩家](https://github.com/doocs/leetcode/blob/main/solution/3100-3199/3175.Find%20The%20First%20Player%20to%20win%20K%20Games%20in%20a%20Row/README.md)

## Solution Explanation (English)

### Solution 1: Quick Thinking

> **Thinking**
>
> Each round compares the first two values; the larger wins a game and returns to the front. $k$ can be $10^9$, so we cannot simulate that many rounds.
>
> Whoever wins, the next fight is always the current champion against the next unseen element. The first value that wins $k$ times in a row is the answer; if the scan finishes without that streak, the winner must be the global maximum, which never loses afterwards.

We notice that each time the first two elements of the array are compared, regardless of the result, the next comparison will always be between the next element in the array and the current winner. Therefore, if we have looped $n-1$ times, the final winner must be the maximum element in the array. Otherwise, if an element has won consecutively $k$ times, then this element is the final winner.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

Similar problems:

- [1535. Find the Winner of an Array Game](https://github.com/doocs/leetcode/blob/main/solution/3100-3199/3175.Find%20The%20First%20Player%20to%20win%20K%20Games%20in%20a%20Row/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arr 与 k"]) --> A["置当前擂主 mx = arr[0]，连胜 cnt = 0"]
    A --> B["顺序遍历后续元素 x = arr[i]"]
    B --> C{"mx 小于 x?"}
    C -->|"是"| D["换帅 mx = x 并重置连胜 cnt = 1"]
    C -->|"否"| E["擂主连胜 cnt++"]
    D --> F{"cnt == k?"}
    E --> F
    F -->|"是"| Z(["提前返回赢家 mx"])
    F -->|"否"| B
    B --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1535 Find the Winner of an Array Game.js](./1535%20Find%20the%20Winner%20of%20an%20Array%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-winner-of-an-array-game/description/
 */

/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
function getWinner(arr, k) {
    let mx = arr[0];
    let cnt = 0;
    for (const x of arr.slice(1)){
        if (mx < x) {
            mx = x;
            cnt = 1;
        } else {
            ++cnt;
        }
        if (cnt === k) {
            break;
        }
    }
    return mx;
}
```

### Go

> 源码：[1535 Find the Winner of an Array Game.go](./1535%20Find%20the%20Winner%20of%20an%20Array%20Game.go)

```go
// @desc see:https://leetcode.com/problems/find-the-winner-of-an-array-game/description/

func getWinner(arr []int, k int) int {
	mx, cnt := arr[0], 0
	for _, x := range arr[1:] {
		if mx < x {
			mx = x
			cnt = 1
		} else {
			cnt++
		}
		if cnt == k {
			break
		}
	}
	return mx
}
```

### Rust

> 源码：[1535 Find the Winner of an Array Game.rs](./1535%20Find%20the%20Winner%20of%20an%20Array%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-winner-of-an-array-game/description/

impl Solution {
    pub fn get_winner(arr: Vec<i32>, k: i32) -> i32 {
        let mut iter = arr.iter().copied();
        let mut max = iter.next().unwrap();
        let mut wins = 0;

        for value in iter {
            if value > max {
                max = value;
                wins = 1;
            } else {
                wins += 1;
            }

            if wins == k {
                break;
            }
        }

        max
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1535](https://leetcode.cn/problems/find-the-winner-of-an-array-game/description/) · [LeetCode #1535](https://leetcode.com/problems/find-the-winner-of-an-array-game/description/)。
