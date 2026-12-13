# [1298. 你能从盒子里获得的最大糖果数 (Maximum Candies You Can Get from Boxes)](https://leetcode.cn/problems/maximum-candies-you-can-get-from-boxes/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`图`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-candies-you-can-get-from-boxes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-candies-you-can-get-from-boxes/description/) | 源码：[JavaScript](./1298%20Maximum%20Candies%20You%20Can%20Get%20from%20Boxes.js) · [Go](./1298%20Maximum%20Candies%20You%20Can%20Get%20from%20Boxes.go) · [Rust](./1298%20Maximum%20Candies%20You%20Can%20Get%20from%20Boxes.rs)

## 题目描述

<p>给你&nbsp;<code>n</code>&nbsp;个盒子，每个盒子的格式为&nbsp;<code>[status, candies, keys, containedBoxes]</code>&nbsp;，其中：</p>

<ul>
	<li>状态字&nbsp;<code>status[i]</code>：整数，如果&nbsp;<code>box[i]</code>&nbsp;是开的，那么是 <strong>1&nbsp;</strong>，否则是 <strong>0&nbsp;</strong>。</li>
	<li>糖果数&nbsp;<code>candies[i]</code>: 整数，表示&nbsp;<code>box[i]</code> 中糖果的数目。</li>
	<li>钥匙&nbsp;<code>keys[i]</code>：数组，表示你打开&nbsp;<code>box[i]</code>&nbsp;后，可以得到一些盒子的钥匙，每个元素分别为该钥匙对应盒子的下标。</li>
	<li>内含的盒子&nbsp;<code>containedBoxes[i]</code>：整数，表示放在&nbsp;<code>box[i]</code>&nbsp;里的盒子所对应的下标。</li>
</ul>

<p>给你一个整数数组&nbsp;<code>initialBoxes</code>，包含你最初拥有的盒子。你可以拿走每个&nbsp;<strong>已打开盒子&nbsp;</strong>里的所有糖果，并且可以使用其中的钥匙去开启新的盒子，并且可以使用在其中发现的其他盒子。</p>

<p>请你按照上述规则，返回可以获得糖果的 <strong>最大数目&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>status = [1,0,1,0], candies = [7,5,4,100], keys = [[],[],[1],[]], containedBoxes = [[1,2],[3],[],[]], initialBoxes = [0]
<strong>输出：</strong>16
<strong>解释：
</strong>一开始你有盒子 0 。你将获得它里面的 7 个糖果和盒子 1 和 2。
盒子 1 目前状态是关闭的，而且你还没有对应它的钥匙。所以你将会打开盒子 2 ，并得到里面的 4 个糖果和盒子 1 的钥匙。
在盒子 1 中，你会获得 5 个糖果和盒子 3 ，但是你没法获得盒子 3 的钥匙所以盒子 3 会保持关闭状态。
你总共可以获得的糖果数目 = 7 + 4 + 5 = 16 个。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>status = [1,0,0,0,0,0], candies = [1,1,1,1,1,1], keys = [[1,2,3,4,5],[],[],[],[],[]], containedBoxes = [[1,2,3,4,5],[],[],[],[],[]], initialBoxes = [0]
<strong>输出：</strong>6
<strong>解释：
</strong>你一开始拥有盒子 0 。打开它你可以找到盒子 1,2,3,4,5 和它们对应的钥匙。
打开这些盒子，你将获得所有盒子的糖果，所以总糖果数为 6 个。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>status = [1,1,1], candies = [100,1,100], keys = [[],[0,2],[]], containedBoxes = [[],[],[]], initialBoxes = [1]
<strong>输出：</strong>1
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>status = [1], candies = [100], keys = [[]], containedBoxes = [[]], initialBoxes = []
<strong>输出：</strong>0
</pre>

<p><strong>示例 5：</strong></p>

<pre>
<strong>输入：</strong>status = [1,1,1], candies = [2,3,2], keys = [[],[],[]], containedBoxes = [[],[],[]], initialBoxes = [2,1,0]
<strong>输出：</strong>7
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= status.length &lt;= 1000</code></li>
	<li><code>status.length == candies.length == keys.length == containedBoxes.length == n</code></li>
	<li><code>status[i]</code> 要么是&nbsp;<code>0</code>&nbsp;要么是&nbsp;<code>1</code> 。</li>
	<li><code>1 &lt;= candies[i] &lt;= 1000</code></li>
	<li><code>0 &lt;= keys[i].length &lt;= status.length</code></li>
	<li><code>0 &lt;= keys[i][j] &lt; status.length</code></li>
	<li><code>keys[i]</code>&nbsp;中的值都是互不相同的。</li>
	<li><code>0 &lt;= containedBoxes[i].length &lt;= status.length</code></li>
	<li><code>0 &lt;= containedBoxes[i][j] &lt; status.length</code></li>
	<li><code>containedBoxes[i]</code>&nbsp;中的值都是互不相同的。</li>
	<li>每个盒子最多被一个盒子包含。</li>
	<li><code>0 &lt;= initialBoxes.length&nbsp;&lt;= status.length</code></li>
	<li><code>0 &lt;= initialBoxes[i] &lt; status.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS + 哈希集合

> **思考**
>
> 开盒子需要先拥有该盒且状态为开（或已有钥匙）。盒子、钥匙互相嵌套， $n \le 1000$，适合按「当前能打开的盒子」做 BFS。
>
> 集合 $\textit{has}$ 记录拥有的盒子， $\textit{took}$ 防止重复处理。队列只放已打开且未处理的盒子：取出后用钥匙把关闭盒打开，并用其中嵌套盒扩充 $\textit{has}$。初始开启盒入队并累加糖果，之后每打开一盒加一次糖果。

题目给定一批盒子，每个盒子可能有状态（开/关）、糖果、钥匙、以及其他盒子。我们的目标是通过初始给定的一些盒子，尽可能多地打开更多盒子，并收集其中的糖果。可以通过获得钥匙来解锁新盒子，通过盒子中嵌套的盒子来获取更多资源。

我们采用 BFS 的方式模拟整个探索过程。

我们用一个队列 $q$ 表示当前可以访问的、**已经开启** 的盒子；用两个集合 $\textit{has}$ 和 $\textit{took}$ 分别记录**我们拥有的所有盒子**和**已经处理过的盒子**，防止重复。

初始时，将所有 $\textit{initialBoxes}$ 添加到 $\textit{has}$ 中，如果初始盒子状态为开启，立即加入队列 $q$ 并累计糖果；

然后进行 BFS，依次从 $q$ 中取出盒子：

- 获取盒子中的钥匙 $\textit{keys}[\textit{box}]$，将能解锁的盒子加入队列；
- 收集盒子中包含的其他盒子 $\textit{containedBoxes}[\textit{box}]$，如果状态是开启的且未处理过，则立即处理；

每个盒子最多处理一次，糖果累计一次，最终返回总糖果数 $\textit{ans}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是盒子的总数。

## Solution Explanation (English)

### Solution 1: BFS + Hash Set

> **Thinking**
>
> A box opens only if we hold it and it is open (or we have its key). Boxes and keys nest; $n \le 1000$ suggests BFS on currently openable boxes.
>
> $\textit{has}$ is the set of boxes we own; $\textit{took}$ avoids reprocessing. The queue holds open, not-yet-processed boxes: we use their keys to unlock closed boxes and add nested boxes to $\textit{has}$. Initially open boxes enter the queue and add candy; each later opening adds candy once.

The problem gives a set of boxes, each of which may have a state (open/closed), candies, keys, and other boxes inside. Our goal is to use the initially given boxes to open as many more boxes as possible and collect the candies inside. We can unlock new boxes by obtaining keys, and get more resources through boxes nested inside other boxes.

We use BFS to simulate the entire exploration process.

We use a queue $q$ to represent the currently accessible and **already opened** boxes; two sets, $\textit{has}$ and $\textit{took}$, are used to record **all boxes we own** and **boxes we have already processed**, to avoid duplicates.

Initially, add all $\textit{initialBoxes}$ to $\textit{has}$. If an initial box is open, immediately add it to the queue $q$ and accumulate its candies.

Then perform BFS, taking boxes out of $q$ one by one:

- Obtain the keys in the box $\textit{keys}[\textit{box}]$ and add any boxes that can be unlocked to the queue;
- Collect other boxes contained in the box $\textit{containedBoxes}[\textit{box}]$. If a contained box is open and has not been processed, process it immediately;

Each box is processed at most once, and candies are accumulated once. Finally, return the total number of candies $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the total number of boxes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入盒子状态、糖果、钥匙与嵌套关系"]) --> A["初始盒子入 has, 已开启的入队并计糖果"]
    A --> B{"队列非空?"}
    B -->|"否"| Z(["返回累计糖果总数 ans"])
    B -->|"是"| C["出队盒子 i, 标记对应钥匙盒状态为开"]
    C --> D["新开启且已拥有未取的盒子入队计糖果"]
    D --> E["将内含盒子加入 has, 若开且未取则入队"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1298 Maximum Candies You Can Get from Boxes.js](./1298%20Maximum%20Candies%20You%20Can%20Get%20from%20Boxes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-candies-you-can-get-from-boxes/description/
 */

/**
 * @param {number[]} status
 * @param {number[]} candies
 * @param {number[][]} keys
 * @param {number[][]} containedBoxes
 * @param {number[]} initialBoxes
 * @return {number}
 */
function maxCandies(status, candies, keys, containedBoxes, initialBoxes) {
    const q = [];
    const has = new Set();
    const took = new Set();
    let ans = 0;
    for (const box of initialBoxes){
        has.add(box);
        if (status[box] === 1) {
            q.push(box);
            took.add(box);
            ans += candies[box];
        }
    }
    while(q.length > 0){
        const box = q.pop();
        for (const k of keys[box]){
            if (status[k] === 0) {
                status[k] = 1;
                if (has.has(k) && !took.has(k)) {
                    q.push(k);
                    took.add(k);
                    ans += candies[k];
                }
            }
        }
        for (const b of containedBoxes[box]){
            has.add(b);
            if (status[b] === 1 && !took.has(b)) {
                q.push(b);
                took.add(b);
                ans += candies[b];
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1298 Maximum Candies You Can Get from Boxes.go](./1298%20Maximum%20Candies%20You%20Can%20Get%20from%20Boxes.go)

```go
// @desc see:https://leetcode.com/problems/maximum-candies-you-can-get-from-boxes/description/

func maxCandies(status []int, candies []int, keys [][]int, containedBoxes [][]int, initialBoxes []int) (ans int) {
	q := []int{}
	has := make(map[int]bool)
	took := make(map[int]bool)
	for _, box := range initialBoxes {
		has[box] = true
		if status[box] == 1 {
			q = append(q, box)
			took[box] = true
			ans += candies[box]
		}
	}
	for len(q) > 0 {
		box := q[0]
		q = q[1:]
		for _, k := range keys[box] {
			if status[k] == 0 {
				status[k] = 1
				if has[k] && !took[k] {
					q = append(q, k)
					took[k] = true
					ans += candies[k]
				}
			}
		}
		for _, b := range containedBoxes[box] {
			has[b] = true
			if status[b] == 1 && !took[b] {
				q = append(q, b)
				took[b] = true
				ans += candies[b]
			}
		}
	}
	return
}
```

### Rust

> 源码：[1298 Maximum Candies You Can Get from Boxes.rs](./1298%20Maximum%20Candies%20You%20Can%20Get%20from%20Boxes.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-candies-you-can-get-from-boxes/description/

use std::collections::{HashSet, VecDeque};

impl Solution {
    pub fn max_candies(
        mut status: Vec<i32>,
        candies: Vec<i32>,
        keys: Vec<Vec<i32>>,
        contained_boxes: Vec<Vec<i32>>,
        initial_boxes: Vec<i32>,
    ) -> i32 {
        let mut q: VecDeque<i32> = VecDeque::new();
        let mut has: HashSet<i32> = HashSet::new();
        let mut took: HashSet<i32> = HashSet::new();
        let mut ans = 0;

        for &box_ in &initial_boxes {
            has.insert(box_);
            if status[box_ as usize] == 1 {
                q.push_back(box_);
                took.insert(box_);
                ans += candies[box_ as usize];
            }
        }

        while let Some(box_) = q.pop_front() {
            for &k in &keys[box_ as usize] {
                if status[k as usize] == 0 {
                    status[k as usize] = 1;
                    if has.contains(&k) && !took.contains(&k) {
                        q.push_back(k);
                        took.insert(k);
                        ans += candies[k as usize];
                    }
                }
            }

            for &b in &contained_boxes[box_ as usize] {
                has.insert(b);
                if status[b as usize] == 1 && !took.contains(&b) {
                    q.push_back(b);
                    took.insert(b);
                    ans += candies[b as usize];
                }
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1298](https://leetcode.cn/problems/maximum-candies-you-can-get-from-boxes/description/) · [LeetCode #1298](https://leetcode.com/problems/maximum-candies-you-can-get-from-boxes/description/)。
