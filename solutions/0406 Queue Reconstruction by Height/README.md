# [406. 根据身高重建队列 (Queue Reconstruction by Height)](https://leetcode.cn/problems/queue-reconstruction-by-height/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/queue-reconstruction-by-height/description/) · [LeetCode 英文题面](https://leetcode.com/problems/queue-reconstruction-by-height/description/) | 源码：[JavaScript](./406%20Queue%20Reconstruction%20by%20Height.js) · [Go](./406%20Queue%20Reconstruction%20by%20Height.go) · [Rust](./406%20Queue%20Reconstruction%20by%20Height.rs)

## 题目描述

<p>假设有打乱顺序的一群人站成一个队列，数组 <code>people</code> 表示队列中一些人的属性（不一定按顺序）。每个 <code>people[i] = [h<sub>i</sub>, k<sub>i</sub>]</code> 表示第 <code>i</code> 个人的身高为 <code>h<sub>i</sub></code> ，前面 <strong>正好</strong> 有 <code>k<sub>i</sub></code><sub> </sub>个身高大于或等于 <code>h<sub>i</sub></code> 的人。</p>

<p>请你重新构造并返回输入数组 <code>people</code> 所表示的队列。返回的队列应该格式化为数组 <code>queue</code> ，其中 <code>queue[j] = [h<sub>j</sub>, k<sub>j</sub>]</code> 是队列中第 <code>j</code> 个人的属性（<code>queue[0]</code> 是排在队列前面的人）。</p>

<p> </p>

<ul>
</ul>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>people = [[7,0],[4,4],[7,1],[5,0],[6,1],[5,2]]
<strong>输出：</strong>[[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]]
<strong>解释：</strong>
编号为 0 的人身高为 5 ，没有身高更高或者相同的人排在他前面。
编号为 1 的人身高为 7 ，没有身高更高或者相同的人排在他前面。
编号为 2 的人身高为 5 ，有 2 个身高更高或者相同的人排在他前面，即编号为 0 和 1 的人。
编号为 3 的人身高为 6 ，有 1 个身高更高或者相同的人排在他前面，即编号为 1 的人。
编号为 4 的人身高为 4 ，有 4 个身高更高或者相同的人排在他前面，即编号为 0、1、2、3 的人。
编号为 5 的人身高为 7 ，有 1 个身高更高或者相同的人排在他前面，即编号为 1 的人。
因此 [[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]] 是重新构造后的队列。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>people = [[6,0],[5,0],[4,0],[3,2],[2,2],[1,4]]
<strong>输出：</strong>[[4,0],[5,0],[2,2],[3,2],[1,4],[6,0]]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= people.length <= 2000</code></li>
	<li><code>0 <= h<sub>i</sub> <= 10<sup>6</sup></code></li>
	<li><code>0 <= k<sub>i</sub> < people.length</code></li>
	<li>题目数据确保队列可以被重建</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $\textit{people}[i]=[h,k]$ 表示前面恰有 $k$ 个身高不小于 $h$ 的人。若先排矮的，后插入的高的人会改变已在队列中的人的 $k$。
>
> 按身高降序、 $k$ 升序插入：队列里已有的人都更高或等高，把新人插到下标 $k$，恰好满足「前面有 $k$ 个更高或等身高的人」，且不会破坏已放置者的相对计数。
>
> 高的人先就位，矮的人插入时对更高者不可见，这是操作顺序成立的原因。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each person $[h,k]$ must have exactly $k$ people of height at least $h$ in front. Inserting shorter people first lets later taller people change those $k$ counts.
>
> Sort by height descending, then $k$ ascending, and insert each person at index $k$. Everyone already in the queue is taller or equal, so that index is exactly the required count, and earlier people are unaffected.
>
> Taller people occupy their slots first; a shorter insertion is invisible to them.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入人员数组 people"]) --> A["按身高 h 降序、同身高按 k 升序排序"]
    A --> B["初始化空结果队列 queue"]
    B --> C["按排序顺序遍历每个人 [h, k]"]
    C --> D["将当前人插入 queue 的下标 k 位置"]
    D --> E{"是否还有未插入的人?"}
    E -->|"是"| C
    E -->|"否"| Z(["返回重建后的队列 queue"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[406 Queue Reconstruction by Height.js](./406%20Queue%20Reconstruction%20by%20Height.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/queue-reconstruction-by-height/description/
 */

/**
 * @param {number[][]} people
 * @return {number[][]}
 */
var reconstructQueue = function (people) {
  people.sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  const queue = [];
  for (const person of people) queue.splice(person[1], 0, person);
  return queue;
};
```

### Go

> 源码：[406 Queue Reconstruction by Height.go](./406%20Queue%20Reconstruction%20by%20Height.go)

```go
// @desc see:https://leetcode.com/problems/queue-reconstruction-by-height/description/

func reconstructQueue(people [][]int) [][]int {
	sort.Slice(people, func(i, j int) bool {
		a, b := people[i], people[j]
		return a[0] > b[0] || a[0] == b[0] && a[1] < b[1]
	})
	var ans [][]int
	for _, p := range people {
		i := p[1]
		ans = append(ans[:i], append([][]int{p}, ans[i:]...)...)
	}
	return ans
}
```

### Rust

> 源码：[406 Queue Reconstruction by Height.rs](./406%20Queue%20Reconstruction%20by%20Height.rs)

```rust
// @desc see:https://leetcode.com/problems/queue-reconstruction-by-height/description/

use std::cmp::Reverse;
use std::mem;

struct Node {
    length: usize,
    value: Vec<i32>,
    left: Option<Box<Self>>,
    right: Option<Box<Self>>,
}

impl Solution {
    fn insert_node(node: &mut Node, index: usize, value: Vec<i32>) {
        node.length += 1;

        if let Some(left) = node.left.as_deref_mut() {
            if index < left.length + 1 {
                Self::insert_node(left, index, value);
            } else {
                Self::insert_tree(&mut node.right, index - (left.length + 1), value);
            }
        } else if index == 0 {
            node.left = Some(Box::new(Node {
                length: 1,
                value,
                left: None,
                right: None,
            }));
        } else {
            Self::insert_tree(&mut node.right, index - 1, value);
        }
    }

    fn insert_tree(tree: &mut Option<Box<Node>>, index: usize, value: Vec<i32>) {
        if let Some(node) = tree.as_deref_mut() {
            Self::insert_node(node, index, value);
        } else {
            *tree = Some(Box::new(Node {
                length: 1,
                value,
                left: None,
                right: None,
            }));
        }
    }

    fn dfs(tree: Option<Box<Node>>, result: &mut Vec<Vec<i32>>) {
        if let Some(node) = tree {
            Self::dfs(node.left, result);
            result.push(node.value);
            Self::dfs(node.right, result);
        }
    }

    pub fn reconstruct_queue(people: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let mut people = people;

        people.sort_unstable_by_key(|p| {
            let [h, k] = p.as_slice().try_into().unwrap();

            (Reverse(h), k)
        });

        let mut tree = None;

        for p in &mut people {
            let index = p[1] as _;

            Self::insert_tree(&mut tree, index, mem::take(p));
        }

        people.clear();

        Self::dfs(tree, &mut people);

        people
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #406](https://leetcode.cn/problems/queue-reconstruction-by-height/description/) · [LeetCode #406](https://leetcode.com/problems/queue-reconstruction-by-height/description/)。
