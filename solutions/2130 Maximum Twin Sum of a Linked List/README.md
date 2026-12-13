# [2130. 链表最大孪生和 (Maximum Twin Sum of a Linked List)](https://leetcode.cn/problems/maximum-twin-sum-of-a-linked-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`链表`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-twin-sum-of-a-linked-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-twin-sum-of-a-linked-list/description/) | 源码：[JavaScript](./2130%20Maximum%20Twin%20Sum%20of%20a%20Linked%20List.js) · [Go](./2130%20Maximum%20Twin%20Sum%20of%20a%20Linked%20List.go) · [Rust](./2130%20Maximum%20Twin%20Sum%20of%20a%20Linked%20List.rs)

## 题目描述

<p>在一个大小为&nbsp;<code>n</code>&nbsp;且 <code>n</code>&nbsp;为&nbsp;<strong>偶数</strong> 的链表中，对于&nbsp;<code>0 &lt;= i &lt;= (n / 2) - 1</code>&nbsp;的 <code>i</code>&nbsp;，第&nbsp;<code>i</code>&nbsp;个节点（下标从 <strong>0</strong>&nbsp;开始）的孪生节点为第&nbsp;<code>(n-1-i)</code>&nbsp;个节点 。</p>

<ul>
	<li>比方说，<code>n = 4</code>&nbsp;那么节点&nbsp;<code>0</code>&nbsp;是节点 <code>3</code>&nbsp;的孪生节点，节点 <code>1</code>&nbsp;是节点 <code>2</code>&nbsp;的孪生节点。这是长度为 <code><span style="">n = 4</span></code>&nbsp;的链表中所有的孪生节点。</li>
</ul>

<p><strong>孪生和</strong>&nbsp;定义为一个节点和它孪生节点两者值之和。</p>

<p>给你一个长度为偶数的链表的头节点&nbsp;<code>head</code>&nbsp;，请你返回链表的 <strong>最大孪生和</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<p><img alt="" src="./images/eg1drawio.png" style="width: 250px; height: 70px;"></p>

<pre><b>输入：</b>head = [5,4,2,1]
<b>输出：</b>6
<strong>解释：</strong>
节点 0 和节点 1 分别是节点 3 和 2 的孪生节点。孪生和都为 6 。
链表中没有其他孪生节点。
所以，链表的最大孪生和是 6 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/eg2drawio.png" style="width: 250px; height: 70px;"></p>

<pre><b>输入：</b>head = [4,2,2,3]
<b>输出：</b>7
<strong>解释：</strong>
链表中的孪生节点为：
- 节点 0 是节点 3 的孪生节点，孪生和为 4 + 3 = 7 。
- 节点 1 是节点 2 的孪生节点，孪生和为 2 + 2 = 4 。
所以，最大孪生和为 max(7, 4) = 7 。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/eg3drawio.png" style="width: 200px; height: 88px;"></p>

<pre><b>输入：</b>head = [1,100000]
<b>输出：</b>100001
<strong>解释：</strong>
链表中只有一对孪生节点，孪生和为 1 + 100000 = 100001 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>链表的节点数目是&nbsp;<code>[2, 10<sup>5</sup>]</code>&nbsp;中的&nbsp;<strong>偶数</strong>&nbsp;。</li>
	<li><code>1 &lt;= Node.val &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 孪生结点是与对称下标配对的两个值，需要最大和。链表不能按下标随机访问，若反复走链表定位配对，时间为二次。
>
> 将值收入数组后，下标 $i$ 与 $n-1-i$ 可直接相加， $n$ 为偶数且至多 $10^5$，线性额外空间可接受。
>
> 遍历存入数组，再对前一半下标取 $s[i]+s[-(i+1)]$ 的最大值。

我们可以将链表中的节点值依次存入数组中，然后使用双指针分别指向数组的开头和结尾，计算每对孪生节点的孪生和，取最大值即为答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是链表的节点数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Twin nodes are values at symmetric indices; we need their maximum sum. A list does not support random access, and walking from the head for every pair would be quadratic.
>
> Copying values into an array makes index $i$ pair with $n-1-i$. $n$ is even and at most $10^5$, so linear extra memory is acceptable.
>
> Store the values, then take the maximum of $s[i]+s[-(i+1)]$ over the first half.

We can store the values of the nodes in the linked list into an array, then use two pointers pointing to the beginning and end of the array to calculate the twin sum for each pair of twin nodes. The maximum twin sum is the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes in the linked list.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入偶数长度链表头节点 head"]) --> A["遍历链表将所有节点值顺序存入数组 arr"]
    A --> B["初始化首尾指针 i = 0, j = arr.length - 1, ans = 0"]
    B --> C{"i 小于 j?"}
    C -->|"是"| D["更新 ans = max(ans, arr[i] + arr[j]), i++, j--"]
    D --> C
    C -->|"否"| Z(["返回最大孪生和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2130 Maximum Twin Sum of a Linked List.js](./2130%20Maximum%20Twin%20Sum%20of%20a%20Linked%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-twin-sum-of-a-linked-list/description/
 */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {number}
 */
function pairSum(head) {
    const arr = [];
    let node = head;
    while(node){
        arr.push(node.val);
        node = node.next;
    }
    const n = arr.length;
    let ans = 0;
    for(let i = 0; i < n >> 1; i++){
        ans = Math.max(ans, arr[i] + arr[n - 1 - i]);
    }
    return ans;
}
```

### Go

> 源码：[2130 Maximum Twin Sum of a Linked List.go](./2130%20Maximum%20Twin%20Sum%20of%20a%20Linked%20List.go)

```go
// @desc see:https://leetcode.com/problems/maximum-twin-sum-of-a-linked-list/description/

/**
 * Definition for singly-linked list.
 * type ListNode struct {
 *     Val int
 *     Next *ListNode
 * }
 */
func pairSum(head *ListNode) int {
	var s []int
	for ; head != nil; head = head.Next {
		s = append(s, head.Val)
	}
	ans, n := 0, len(s)
	for i := 0; i < (n >> 1); i++ {
		if ans < s[i]+s[n-i-1] {
			ans = s[i] + s[n-i-1]
		}
	}
	return ans
}
```

### Rust

> 源码：[2130 Maximum Twin Sum of a Linked List.rs](./2130%20Maximum%20Twin%20Sum%20of%20a%20Linked%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-twin-sum-of-a-linked-list/description/

// Definition for singly-linked list.
// #[derive(PartialEq, Eq, Clone, Debug)]
// pub struct ListNode {
//   pub val: i32,
//   pub next: Option<Box<ListNode>>
// }
//
// impl ListNode {
//   #[inline]
//   fn new(val: i32) -> Self {
//     ListNode {
//       next: None,
//       val
//     }
//   }
// }
impl Solution {
    pub fn pair_sum(head: Option<Box<ListNode>>) -> i32 {
        let mut arr = Vec::new();
        let mut node = &head;
        while node.is_some() {
            let t = node.as_ref().unwrap();
            arr.push(t.val);
            node = &t.next;
        }
        let n = arr.len();
        let mut ans = 0;
        for i in 0..n >> 1 {
            ans = ans.max(arr[i] + arr[n - 1 - i]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2130](https://leetcode.cn/problems/maximum-twin-sum-of-a-linked-list/description/) · [LeetCode #2130](https://leetcode.com/problems/maximum-twin-sum-of-a-linked-list/description/)。
