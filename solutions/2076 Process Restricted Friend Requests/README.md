# [2076. 处理含限制条件的好友请求 (Process Restricted Friend Requests)](https://leetcode.cn/problems/process-restricted-friend-requests/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`并查集`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/process-restricted-friend-requests/description/) · [LeetCode 英文题面](https://leetcode.com/problems/process-restricted-friend-requests/description/) | 源码：[JavaScript](./2076%20Process%20Restricted%20Friend%20Requests.js) · [Go](./2076%20Process%20Restricted%20Friend%20Requests.go) · [Rust](./2076%20Process%20Restricted%20Friend%20Requests.rs)

## 题目描述

<p>给你一个整数 <code>n</code> ，表示网络上的用户数目。每个用户按从 <code>0</code> 到 <code>n - 1</code> 进行编号。</p>

<p>给你一个下标从 <strong>0</strong> 开始的二维整数数组 <code>restrictions</code> ，其中 <code>restrictions[i] = [x<sub>i</sub>, y<sub>i</sub>]</code> 意味着用户 <code>x<sub>i</sub></code> 和用户 <code>y<sub>i</sub></code> <strong>不能</strong> 成为 <strong>朋友</strong> ，不管是 <strong>直接</strong> 还是通过其他用户 <strong>间接</strong> 。</p>

<p>最初，用户里没有人是其他用户的朋友。给你一个下标从 <strong>0</strong> 开始的二维整数数组 <code>requests</code> 表示好友请求的列表，其中 <code>requests[j] = [u<sub>j</sub>, v<sub>j</sub>]</code> 是用户 <code>u<sub>j</sub></code> 和用户 <code>v<sub>j</sub></code> 之间的一条好友请求。</p>

<p>如果 <code>u<sub>j</sub></code> 和 <code>v<sub>j</sub></code> 可以成为 <strong>朋友</strong> ，那么好友请求将会 <strong>成功</strong> 。每个好友请求都会按列表中给出的顺序进行处理（即，<code>requests[j]</code> 会在 <code>requests[j + 1]</code> 前）。一旦请求成功，那么对所有未来的好友请求而言， <code>u<sub>j</sub></code> 和 <code>v<sub>j</sub></code> 将会 <strong>成为直接朋友 。</strong></p>

<p>返回一个 <strong>布尔数组</strong> <code>result</code> ，其中元素遵循此规则：如果第 <code>j</code> 个好友请求 <strong>成功</strong><em> </em>，那么 <code>result[j]</code><em> </em>就是<em> </em><code>true</code><em> </em>；否则，为<em> </em><code>false</code> 。</p>

<p><strong>注意：</strong>如果 <code>u<sub>j</sub></code> 和 <code>v<sub>j</sub></code> 已经是直接朋友，那么他们之间的请求将仍然&nbsp;<strong>成功</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 3, restrictions = [[0,1]], requests = [[0,2],[2,1]]
<strong>输出：</strong>[true,false]
<strong>解释：
</strong>请求 0 ：用户 0 和 用户 2 可以成为朋友，所以他们成为直接朋友。 
请求 1 ：用户 2 和 用户 1 不能成为朋友，因为这会使 用户 0 和 用户 1 成为间接朋友 (1--2--0) 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 3, restrictions = [[0,1]], requests = [[1,2],[0,2]]
<strong>输出：</strong>[true,false]
<strong>解释：</strong>
请求 0 ：用户 1 和 用户 2 可以成为朋友，所以他们成为直接朋友。 
请求 1 ：用户 0 和 用户 2 不能成为朋友，因为这会使 用户 0 和 用户 1 成为间接朋友 (0--2--1) 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 5, restrictions = [[0,1],[1,2],[2,3]], requests = [[0,4],[1,2],[3,1],[3,4]]
<strong>输出：</strong>[true,false,true,false]
<strong>解释：
</strong>请求 0 ：用户 0 和 用户 4 可以成为朋友，所以他们成为直接朋友。 
请求 1 ：用户 1 和 用户 2 不能成为朋友，因为他们之间存在限制。
请求 2 ：用户 3 和 用户 1 可以成为朋友，所以他们成为直接朋友。 
请求 3 ：用户 3 和 用户 4 不能成为朋友，因为这会使 用户 0 和 用户 1 成为间接朋友 (0--4--3--1) 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 1000</code></li>
	<li><code>0 &lt;= restrictions.length &lt;= 1000</code></li>
	<li><code>restrictions[i].length == 2</code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>x<sub>i</sub> != y<sub>i</sub></code></li>
	<li><code>1 &lt;= requests.length &lt;= 1000</code></li>
	<li><code>requests[j].length == 2</code></li>
	<li><code>0 &lt;= u<sub>j</sub>, v<sub>j</sub> &lt;= n - 1</code></li>
	<li><code>u<sub>j</sub> != v<sub>j</sub></code></li>
</ul>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> 请求须按顺序处理，且限制是「两类人不能同属一个朋友圈」。并查集维护当前连通性。 $q,m,n \le 1000$，每个请求可扫描全部限制。
>
> 已在同一集合则直接成功；否则若某条限制的两端分别与 $u,v$ 同组，则拒绝，成功才合并。路径压缩保证查找近常数。

我们可以用并查集来维护朋友关系，然后对于每个请求，判断是否满足限制条件。

对于当前请求的两个人 $(u, v)$，如果他们已经是朋友，那么可以直接接受请求；否则，我们遍历限制条件，如果存在限制条件 $(x, y)$，使得 $u$ 和 $x$ 互为朋友并且 $v$ 和 $y$ 互为朋友，或者 $u$ 和 $y$ 互为朋友并且 $v$ 和 $x$ 互为朋友，那么就不能接受请求。

时间复杂度 $O(qm \log(n))$，空间复杂度 $O(n)$。其中 $q$ 和 $m$ 分别是请求的数量和限制条件的数量。

## Solution Explanation (English)

### Solution 1: Union-Find

> **Thinking**
>
> Requests are sequential and a restriction forbids two people from sharing a component. Union-find stores friendship. With $q,m,n \le 1000$, each request may scan all restrictions.
>
> Already-united pairs succeed; otherwise reject if some restriction's endpoints lie in the two components, and unite only on success. Path compression keeps finds cheap.

We can use a union-find set to maintain the friend relationships, and then for each request, we determine whether it meets the restriction conditions.

For the two people $(u, v)$ in the current request, if they are already friends, then the request can be directly accepted; otherwise, we traverse the restriction conditions. If there exists a restriction condition $(x, y)$ such that $u$ and $x$ are friends and $v$ and $y$ are friends, or $u$ and $y$ are friends and $v$ and $x$ are friends, then the request cannot be accepted.

The time complexity is $O(qm \log(n))$, and the space complexity is $O(n)$, where $q$ and $m$ are the number of requests and the number of restriction conditions respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入人数 n, 限制 restrictions 与请求 requests"]) --> A["初始化 n 个节点的并查集 parent"]
    A --> B["遍历好友请求 [u, v], 查询各自根节点 ru, rv"]
    B --> C{"ru == rv?"}
    C -->|"是"| D["已在同一圈, 结果记 true"]
    C -->|"否"| E["遍历限制 [x, y] 查根是否两端连接 ru 与 rv"]
    E -->|"触发限制冲突"| F["拒绝合并, 结果记 false"]
    E -->|"无冲突"| G["合并集合 parent[ru] = rv, 结果记 true"]
    D --> B
    F --> B
    G --> B
    B -->|"请求处理完毕"| Z(["返回布尔结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2076 Process Restricted Friend Requests.js](./2076%20Process%20Restricted%20Friend%20Requests.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/process-restricted-friend-requests/description/
 */

/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @param {number[][]} requests
 * @return {boolean[]}
 */
function friendRequests(n, restrictions, requests) {
    const p = Array.from({
        length: n
    }, (_, i)=>i);
    const find = (x)=>{
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    const ans = [];
    for (const [u, v] of requests){
        const pu = find(u);
        const pv = find(v);
        if (pu === pv) {
            ans.push(true);
        } else {
            let ok = true;
            for (const [x, y] of restrictions){
                const px = find(x);
                const py = find(y);
                if (px === pu && py === pv || px === pv && py === pu) {
                    ok = false;
                    break;
                }
            }
            ans.push(ok);
            if (ok) {
                p[pu] = pv;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2076 Process Restricted Friend Requests.go](./2076%20Process%20Restricted%20Friend%20Requests.go)

```go
// @desc see:https://leetcode.com/problems/process-restricted-friend-requests/description/

func friendRequests(n int, restrictions [][]int, requests [][]int) (ans []bool) {
	p := make([]int, n)
	for i := range p {
		p[i] = i
	}
	var find func(int) int
	find = func(x int) int {
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}
	for _, req := range requests {
		pu, pv := find(req[0]), find(req[1])
		if pu == pv {
			ans = append(ans, true)
		} else {
			ok := true
			for _, r := range restrictions {
				px, py := find(r[0]), find(r[1])
				if px == pu && py == pv || px == pv && py == pu {
					ok = false
					break
				}
			}
			ans = append(ans, ok)
			if ok {
				p[pv] = pu
			}
		}
	}
	return
}
```

### Rust

> 源码：[2076 Process Restricted Friend Requests.rs](./2076%20Process%20Restricted%20Friend%20Requests.rs)

```rust
// @desc see:https://leetcode.com/problems/process-restricted-friend-requests/description/

use std::cell::Cell;
use std::cmp::Ordering;
use std::{mem, ptr};

type State = (Cell<u16>, Cell<u16>);

impl Solution {
    fn get_node(union_find: &[State], state: &State) -> u16 {
        ((ptr::from_ref(state) as usize - union_find.as_ptr() as usize) / size_of::<State>()) as _
    }

    fn find_root<'a>(union_find: &'a [State], state: &'a State) -> &'a State {
        let parent = state.0.get();

        union_find.get(parent as usize).map_or(state, |parent_state| {
            let root = Self::find_root(union_find, parent_state);

            state.0.set(Self::get_node(union_find, root));

            root
        })
    }

    fn union<'a>(union_find: &'a [State], left_root: &'a State, right_root: &'a State) -> (&'a State, &'a State) {
        let left_rank = left_root.1.get();
        let right_rank = right_root.1.get();

        let (child, parent) = if left_rank < right_rank {
            (left_root, right_root)
        } else {
            if left_rank == right_rank {
                left_root.1.set(left_rank + 1);
            }

            (right_root, left_root)
        };

        child.0.set(Self::get_node(union_find, parent));

        (child, parent)
    }

    fn ptr_cmp(lhs: *const State, rhs: *const State) -> Ordering {
        lhs.cmp(&rhs)
    }

    fn merge<'a>(left: &[&'a State], right: &[&'a State], buffer: &mut Vec<&'a State>) {
        let mut left_iter = left.iter().copied();
        let mut right_iter = right.iter().copied();

        'outer: while let Some(mut left) = left_iter.next() {
            for right in right_iter.by_ref() {
                loop {
                    match Self::ptr_cmp(left, right) {
                        Ordering::Less => {
                            buffer.push(left);

                            if let Some(next_left) = left_iter.next() {
                                left = next_left;
                            } else {
                                buffer.push(right);

                                break 'outer;
                            }
                        }
                        Ordering::Equal => {
                            buffer.push(left);

                            continue 'outer;
                        }
                        Ordering::Greater => {
                            buffer.push(right);

                            break;
                        }
                    }
                }
            }

            buffer.push(left);
            right_iter = left_iter;

            break;
        }

        buffer.extend(right_iter);
    }

    pub fn friend_requests(n: i32, restrictions: Vec<Vec<i32>>, requests: Vec<Vec<i32>>) -> Vec<bool> {
        let n = n.cast_unsigned() as usize;
        let union_find = vec![(Cell::new(u16::MAX), Cell::new(0)); n].into_boxed_slice();
        let mut root_restrictions = vec![Vec::new(); n].into_boxed_slice();
        let parse = |value: Vec<_>| <[_; 2]>::map(value.try_into().ok().unwrap(), |x: i32| x.cast_unsigned() as usize);

        for restriction in restrictions {
            let [left, right] = parse(restriction);
            let left_node = &union_find[left];
            let right_node = &union_find[right];

            for (node, other) in [(left, right_node), (right, left_node)] {
                root_restrictions[node].push(other);
            }
        }

        root_restrictions.iter_mut().for_each(|restrictions| {
            restrictions.sort_unstable_by_key(|&node| ptr::from_ref(node));
            restrictions.dedup_by_key(|&mut node| ptr::from_ref(node));
        });

        let mut buffer = Vec::new();

        requests
            .into_iter()
            .map(|request| {
                let [left, right] = parse(request);
                let left_node = &union_find[left];
                let right_node = &union_find[right];
                let left_root = Self::find_root(&union_find, left_node);
                let right_root = Self::find_root(&union_find, right_node);

                ptr::eq(left_root, right_root) || {
                    let success = root_restrictions[usize::from(Self::get_node(&union_find, left_root))]
                        .iter()
                        .all(|restriction| !ptr::eq(Self::find_root(&union_find, restriction), right_root));

                    if success {
                        let (child, parent) = Self::union(&union_find, left_root, right_root);
                        let child_index = usize::from(Self::get_node(&union_find, child));
                        let parent_index = usize::from(Self::get_node(&union_find, parent));

                        Self::merge(
                            &root_restrictions[child_index],
                            &root_restrictions[parent_index],
                            &mut buffer,
                        );

                        mem::swap(&mut root_restrictions[parent_index], &mut buffer);

                        let child_restrictions = &mut root_restrictions[child_index];

                        if child_restrictions.capacity() > buffer.capacity() {
                            mem::swap(child_restrictions, &mut buffer);
                        }

                        buffer.clear();
                    }

                    success
                }
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2076](https://leetcode.cn/problems/process-restricted-friend-requests/description/) · [LeetCode #2076](https://leetcode.com/problems/process-restricted-friend-requests/description/)。
