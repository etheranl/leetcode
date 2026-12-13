# [1847. 最近的房间 (Closest Room)](https://leetcode.cn/problems/closest-room/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`有序集合`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/closest-room/description/) · [LeetCode 英文题面](https://leetcode.com/problems/closest-room/description/) | 源码：[JavaScript](./1847%20Closest%20Room.js) · [Go](./1847%20Closest%20Room.go) · [Rust](./1847%20Closest%20Room.rs)

## 题目描述

<p>一个酒店里有 <code>n</code> 个房间，这些房间用二维整数数组 <code>rooms</code> 表示，其中 <code>rooms[i] = [roomId<sub>i</sub>, size<sub>i</sub>]</code> 表示有一个房间号为 <code>roomId<sub>i</sub></code> 的房间且它的面积为 <code>size<sub>i</sub></code> 。每一个房间号 <code>roomId<sub>i</sub></code> 保证是 <strong>独一无二</strong> 的。</p>

<p>同时给你 <code>k</code> 个查询，用二维数组 <code>queries</code> 表示，其中 <code>queries[j] = [preferred<sub>j</sub>, minSize<sub>j</sub>]</code> 。第 <code>j</code> 个查询的答案是满足如下条件的房间 <code>id</code> ：</p>

<ul>
	<li>房间的面积 <b>至少</b> 为 <code>minSize<sub>j</sub></code> ，且</li>
	<li><code>abs(id - preferred<sub>j</sub>)</code> 的值 <strong>最小</strong> ，其中 <code>abs(x)</code> 是 <code>x</code> 的绝对值。</li>
</ul>

<p>如果差的绝对值有 <strong>相等</strong> 的，选择 <strong>最小</strong> 的 <code>id</code> 。如果 <strong>没有满足条件的房间</strong> ，答案为 <code>-1</code> 。</p>

<p>请你返回长度为 <code>k</code> 的数组 <code>answer</code> ，其中<em> </em><code>answer[j]</code> 为第 <code>j</code> 个查询的结果。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>rooms = [[2,2],[1,2],[3,2]], queries = [[3,1],[3,3],[5,2]]
<b>输出：</b>[3,-1,3]
<strong>解释：</strong>查询的答案如下：
查询 [3,1] ：房间 3 的面积为 2 ，大于等于 1 ，且号码是最接近 3 的，为 abs(3 - 3) = 0 ，所以答案为 3 。
查询 [3,3] ：没有房间的面积至少为 3 ，所以答案为 -1 。
查询 [5,2] ：房间 3 的面积为 2 ，大于等于 2 ，且号码是最接近 5 的，为 abs(3 - 5) = 2 ，所以答案为 3 。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>rooms = [[1,4],[2,3],[3,5],[4,1],[5,2]], queries = [[2,3],[2,4],[2,5]]
<b>输出：</b>[2,1,3]
<strong>解释：</strong>查询的答案如下：
查询 [2,3] ：房间 2 的面积为 3 ，大于等于 3 ，且号码是最接近的，为 abs(2 - 2) = 0 ，所以答案为 2 。
查询 [2,4] ：房间 1 和 3 的面积都至少为 4 ，答案为 1 因为它房间编号更小。
查询 [2,5] ：房间 3 是唯一面积大于等于 5 的，所以答案为 3 。</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == rooms.length</code></li>
	<li><code>1 <= n <= 10<sup>5</sup></code></li>
	<li><code>k == queries.length</code></li>
	<li><code>1 <= k <= 10<sup>4</sup></code></li>
	<li><code>1 <= roomId<sub>i</sub>, preferred<sub>j</sub> <= 10<sup>7</sup></code></li>
	<li><code>1 <= size<sub>i</sub>, minSize<sub>j</sub> <= 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：离线查询 + 有序集合 + 二分查找

> **思考**
>
> 每个询问要在面积不小于 $\textit{minSize}$ 的房间中找与 $\textit{preferred}$ 编号最接近者。若对每个询问扫描全部房间， $n,k\le 10^5$ 无法通过。
>
> 询问互不影响，可按 $\textit{minSize}$ 升序离线处理。房间同样按面积排序后，用有序集合维护「当前仍满足面积」的编号，面积不够的房间不断删去。在有序编号上二分 $\textit{preferred}$ 的左右邻居即可。

我们注意到，查询的顺序并不影响答案，而且题目中涉及到房间面积的大小关系，因此，我们可以将查询按照最小面积从小到大排序，这样我们就可以从小到大依次处理每个查询。另外，我们也将房间按照面积从小到大排序。

接下来，我们创建一个有序列表，将所有房间的编号加入有序列表中。

然后，我们从小到大依次处理每个查询。对于每个查询，我们首先将所有面积小于等于当前查询的最小面积的房间从有序列表中移除。然后，我们在剩余的房间中，使用二分查找找到最接近当前查询的房间编号。如果不存在这样的房间，那么我们就返回 $-1$。

时间复杂度 $O(n \log n + k \log k)$，空间复杂度 $O(n + k)$。其中 $n$ 和 $k$ 分别是房间数和查询数。

## Solution Explanation (English)

### Solution 1: Offline Query + Ordered Set + Binary Search

> **Thinking**
>
> Each query wants the room whose id is closest to $\textit{preferred}$ among those with area at least $\textit{minSize}$. Scanning every room per query is too slow for $n,k\le 10^5$.
>
> Queries are independent, so process them offline in increasing $\textit{minSize}$. Sort rooms by area and keep still-valid ids in an ordered set, deleting rooms that fall below the current threshold. Binary search the two neighbors of $\textit{preferred}$ in that set.

We notice that the order of queries does not affect the answer, and the problem involves the size relationship of room areas. Therefore, we can sort the queries in ascending order of minimum area, so that we can process each query from small to large. Also, we sort the rooms in ascending order of area.

Next, we create an ordered list and add all room numbers to the ordered list.

Then, we process each query from small to large. For each query, we first remove all rooms with an area less than or equal to the current query's minimum area from the ordered list. Then, in the remaining rooms, we use binary search to find the room number closest to the current query. If there is no such room, we return $-1$.

The time complexity is $O(n \log n + k \log k)$, and the space complexity is $O(n + k)$, where $n$ and $k$ are the number of rooms and queries, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["房间与附下标查询均按面积降序排序"]) --> A["依次处理每个查询 (pref, minSize, idx)"]
    A --> B["将面积 ≥ minSize 的房间 id 放入有序集合"]
    B --> C["在有序集合中二分查找 pref 的左右最近邻"]
    C --> D["选距离最近且编号更小的房间写入 ans[idx]"]
    D --> A
    A -->|"查询处理完"| Z(["返回结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1847 Closest Room.js](./1847%20Closest%20Room.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/closest-room/description/
 */

/**
 * @param {number[][]} rooms
 * @param {number[][]} queries
 * @return {number[]}
 */
var closestRoom = function(rooms, queries) {
  rooms.sort((a, b) => b[1] - a[1]);
  const sortedQueries = queries
    .map((q, i) => [q[0], q[1], i])
    .sort((a, b) => b[1] - a[1]);

  const result = new Array(queries.length).fill(-1);
  const roomIds = [];
  let roomIndex = 0;

  for (const [preferred, minSize, queryIndex] of sortedQueries) {
    while (roomIndex < rooms.length && rooms[roomIndex][1] >= minSize) {
      insertSorted(rooms[roomIndex][0]);
      roomIndex++;
    }

    result[queryIndex] = findClosestId(preferred);
  }

  return result;

  function insertSorted(id) {
    let left = 0;
    let right = roomIds.length;
    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      if (roomIds[mid] < id) left = mid + 1;
      else right = mid;
    }
    roomIds.splice(left, 0, id);
  }

  function findClosestId(target) {
    if (!roomIds.length) return -1;

    let left = 0;
    let right = roomIds.length - 1;
    let closest = roomIds[0];
    let minDiff = Math.abs(closest - target);

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      const id = roomIds[mid];
      const diff = Math.abs(id - target);

      if (diff < minDiff || (diff === minDiff && id < closest)) {
        minDiff = diff;
        closest = id;
      }

      if (id < target) left = mid + 1;
      else if (id > target) right = mid - 1;
      else break;
    }

    return closest;
  }
};
```

### Go

> 源码：[1847 Closest Room.go](./1847%20Closest%20Room.go)

```go
// @desc see:https://leetcode.com/problems/closest-room/description/

func closestRoom(rooms [][]int, queries [][]int) []int {
	n, k := len(rooms), len(queries)
	sort.Slice(rooms, func(i, j int) bool { return rooms[i][1] < rooms[j][1] })
	idx := make([]int, k)
	ans := make([]int, k)
	for i := range idx {
		idx[i] = i
		ans[i] = -1
	}
	sort.Slice(idx, func(i, j int) bool { return queries[idx[i]][1] < queries[idx[j]][1] })
	rbt := redblacktree.NewWithIntComparator()
	merge := func(rbt *redblacktree.Tree, key, value int) {
		if v, ok := rbt.Get(key); ok {
			nxt := v.(int) + value
			if nxt == 0 {
				rbt.Remove(key)
			} else {
				rbt.Put(key, nxt)
			}
		} else {
			rbt.Put(key, value)
		}
	}
	for _, room := range rooms {
		merge(rbt, room[0], 1)
	}
	i := 0

	for _, j := range idx {
		prefer, minSize := queries[j][0], queries[j][1]
		for i < n && rooms[i][1] < minSize {
			merge(rbt, rooms[i][0], -1)
			i++
		}
		if i == n {
			break
		}
		c, _ := rbt.Ceiling(prefer)
		f, _ := rbt.Floor(prefer)
		if c != nil {
			ans[j] = c.Key.(int)
		}
		if f != nil && (ans[j] == -1 || ans[j]-prefer >= prefer-f.Key.(int)) {
			ans[j] = f.Key.(int)
		}
	}
	return ans
}
```

### Rust

> 源码：[1847 Closest Room.rs](./1847%20Closest%20Room.rs)

```rust
// @desc see:https://leetcode.com/problems/closest-room/description/

impl Solution {
    fn into_array(value: Vec<i32>) -> (u32, u32) {
        <[_; 2]>::map(value.try_into().ok().unwrap(), i32::cast_unsigned).into()
    }

    fn add_to_stack(stack: &mut Vec<(u32, u32)>, room: (u32, u32)) {
        while let Some(&(top_size, _)) = stack.last() {
            if room.1 < top_size {
                break;
            }

            stack.pop();
        }

        stack.push((room.1, room.0));
    }

    fn search_stack(stack: &[(u32, u32)], min_size: u32) -> u32 {
        let i = stack.partition_point(|&(size, _)| size >= min_size);

        stack.get(i.wrapping_sub(1)).map_or(u32::MAX, |&(_, id)| id)
    }

    pub fn closest_room(rooms: Vec<Vec<i32>>, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let mut rooms = rooms.into_iter().map(Self::into_array).collect::<Box<_>>();
        let mut result = vec![0_i32; queries.len()];

        let mut queries = queries
            .into_iter()
            .zip(&mut result)
            .map(|(query, target)| {
                let (preferred, min_size) = Self::into_array(query);

                (preferred, min_size, target)
            })
            .collect::<Box<_>>();

        rooms.sort_unstable_by_key(|&(id, _)| id);
        queries.sort_unstable_by_key(|&(preferred, _, _)| preferred);

        let mut stack = Vec::with_capacity(rooms.len());

        // Left to right.

        {
            let mut room_iter = rooms.iter().copied();
            let mut room = room_iter.next().unwrap();
            let mut query_iter = queries.iter_mut().map(|query| (query.0, query.1, &mut *query.2));

            'outer: while let Some((preferred, min_size, target)) = query_iter.next() {
                while room.0 <= preferred {
                    Self::add_to_stack(&mut stack, room);

                    if let Some(next_room) = room_iter.next() {
                        room = next_room;
                    } else {
                        *target = Self::search_stack(&stack, min_size) as _;

                        for (_, min_size, target) in query_iter {
                            *target = Self::search_stack(&stack, min_size) as _;
                        }

                        break 'outer;
                    }
                }

                *target = Self::search_stack(&stack, min_size) as _;
            }

            stack.clear();
        }

        // Right to left.

        {
            let mut room_iter = rooms.iter().copied();
            let mut room = room_iter.next_back().unwrap();
            let mut query_iter = queries.iter_mut().map(|query| (query.0, query.1, &mut *query.2));

            let update_target = |target: &mut i32, stack: &mut _, preferred, min_size| {
                let candidate = Self::search_stack(stack, min_size);

                if *target == -1 || candidate - preferred < preferred - target.cast_unsigned() {
                    *target = candidate as _;
                }
            };

            'outer: while let Some((preferred, min_size, target)) = query_iter.next_back() {
                while room.0 > preferred {
                    Self::add_to_stack(&mut stack, room);

                    if let Some(next_room) = room_iter.next_back() {
                        room = next_room;
                    } else {
                        update_target(target, &mut stack, preferred, min_size);

                        for (_, min_size, target) in query_iter.rev() {
                            update_target(target, &mut stack, preferred, min_size);
                        }

                        break 'outer;
                    }
                }

                update_target(target, &mut stack, preferred, min_size);
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1847](https://leetcode.cn/problems/closest-room/description/) · [LeetCode #1847](https://leetcode.com/problems/closest-room/description/)。
