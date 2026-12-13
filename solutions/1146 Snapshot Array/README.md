# [1146. 快照数组 (Snapshot Array)](https://leetcode.cn/problems/snapshot-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`哈希表`、`二分查找`、`可持久化数据结构`
>
> [力扣中文题面](https://leetcode.cn/problems/snapshot-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/snapshot-array/description/) | 源码：[JavaScript](./1146%20Snapshot%20Array.js) · [Go](./1146%20Snapshot%20Array.go) · [Rust](./1146%20Snapshot%20Array.rs)

## 题目描述

<p>实现支持下列接口的「快照数组」-&nbsp;SnapshotArray：</p>

<ul>
	<li><code>SnapshotArray(int length)</code>&nbsp;- 初始化一个与指定长度相等的 类数组 的数据结构。<strong>初始时，每个元素都等于</strong><strong>&nbsp;0</strong>。</li>
	<li><code>void set(index, val)</code>&nbsp;- 会将指定索引&nbsp;<code>index</code>&nbsp;处的元素设置为&nbsp;<code>val</code>。</li>
	<li><code>int snap()</code>&nbsp;- 获取该数组的快照，并返回快照的编号&nbsp;<code>snap_id</code>（快照号是调用&nbsp;<code>snap()</code>&nbsp;的总次数减去&nbsp;<code>1</code>）。</li>
	<li><code>int get(index, snap_id)</code>&nbsp;- 根据指定的&nbsp;<code>snap_id</code>&nbsp;选择快照，并返回该快照指定索引 <code>index</code>&nbsp;的值。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre><strong>输入：</strong>[&quot;SnapshotArray&quot;,&quot;set&quot;,&quot;snap&quot;,&quot;set&quot;,&quot;get&quot;]
     [[3],[0,5],[],[0,6],[0,0]]
<strong>输出：</strong>[null,null,0,null,5]
<strong>解释：
</strong>SnapshotArray snapshotArr = new SnapshotArray(3); // 初始化一个长度为 3 的快照数组
snapshotArr.set(0,5);  // 令 array[0] = 5
snapshotArr.snap();  // 获取快照，返回 snap_id = 0
snapshotArr.set(0,6);
snapshotArr.get(0,0);  // 获取 snap_id = 0 的快照中 array[0] 的值，返回 5</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= length&nbsp;&lt;= 50000</code></li>
	<li>题目最多进行<code>50000</code> 次<code>set</code>，<code>snap</code>，和&nbsp;<code>get</code>的调用 。</li>
	<li><code>0 &lt;= index&nbsp;&lt;&nbsp;length</code></li>
	<li><code>0 &lt;=&nbsp;snap_id &lt;&nbsp;</code>我们调用&nbsp;<code>snap()</code>&nbsp;的总次数</li>
	<li><code>0 &lt;=&nbsp;val &lt;= 10^9</code></li>
</ul>

## 解题思路（中文）

### 方法一：数组 + 二分查找

> **思考**
>
> 每次 `snap` 若复制整个数组，空间与快照次数、长度之积成正比。每个下标只记录「快照编号 $\to$ 值」的变更历史，`set` 追加当前快照号与新值。`get` 在该下标的有序历史上二分到 $\le \textit{snap\_id}$ 的最后一次修改；若无修改则默认为 $0$。

我们维护一个长度为 $\textit{length}$ 的数组，数组中的每个元素是一个列表，用来存储每次设置的值以及对应的快照 ID。

调用 $\textit{set}$ 方法时，将值和快照 ID 添加到对应索引的列表中。时间复杂度 $O(1)$。

调用 $\textit{snap}$ 方法时，我们先将快照 ID 加一，然后返回快照 ID 减一。时间复杂度 $O(1)$。

调用 $\textit{get}$ 方法时，我们使用二分查找找到对应位置的第一个快照 ID 大于 $\textit{snap\_id}$ 的值，然后返回前一个的值。如果找不到，则返回 0。时间复杂度 $O(\log n)$。

空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1: Array + Binary Search

> **Thinking**
>
> Copying the whole array on every `snap` costs space proportional to length times snapshot count. Each index stores a history of $(\text{snap id},\textit{value})$; `set` appends the current id. `get` binary-searches the last change with id $\le \textit{snap\_id}$, or $0$ if none.

We maintain an array of length `length`. Each element in the array is a list, which is used to store the value set each time and the corresponding snapshot ID.

When the $\textit{set}$ method is called, we add the value and snapshot ID to the list at the corresponding index. The time complexity is $O(1)$.

When the $\textit{snap}$ method is called, we first increment the snapshot ID, then return the snapshot ID minus one. The time complexity is $O(1)$.

When the $\textit{get}$ method is called, we use binary search to find the first snapshot ID greater than $\textit{snap\_id}$ at the corresponding position, and then return the previous value. If it cannot be found, return 0. The time complexity is $O(\log n)$.

The space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化长度 length 的二维变更列表 arr"]) --> A{"当前调用的操作类型?"}
    A -->|"set"| B["向 arr[index] 追加 (当前 snapId, val)"]
    A -->|"snap"| C["返回当前 snapId 并使其自增 1"]
    A -->|"get"| D["在 arr[index] 二分最后一个 ≤ snap_id 的项"]
    D --> E{"找到变更记录?"}
    E -->|"是"| F(["返回对应记录值"])
    E -->|"否"| Z(["返回默认值 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1146 Snapshot Array.js](./1146%20Snapshot%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/snapshot-array/description/
 */

/**
 * @param {number} length
 */
class SnapshotArray {
    arr;
    i = 0;
    constructor(length){
        this.arr = Array.from({
            length
        }, ()=>[]);
    }
    set(index, val) {
        this.arr[index].push([
            this.i,
            val
        ]);
    }
    snap() {
        return this.i++;
    }
    get(index, snap_id) {
        let [l, r] = [
            0,
            this.arr[index].length
        ];
        while(l < r){
            const mid = l + r >> 1;
            if (this.arr[index][mid][0] > snap_id) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        --l;
        return l < 0 ? 0 : this.arr[index][l][1];
    }
}
```

### Go

> 源码：[1146 Snapshot Array.go](./1146%20Snapshot%20Array.go)

```go
// @desc see:https://leetcode.com/problems/snapshot-array/description/

type SnapshotArray struct {
	arr [][][2]int
	i   int
}

func Constructor(length int) SnapshotArray {
	return SnapshotArray{make([][][2]int, length), 0}
}

func (this *SnapshotArray) Set(index int, val int) {
	this.arr[index] = append(this.arr[index], [2]int{this.i, val})
}

func (this *SnapshotArray) Snap() int {
	this.i++
	return this.i - 1
}

func (this *SnapshotArray) Get(index int, snap_id int) int {
	i := sort.Search(len(this.arr[index]), func(i int) bool { return this.arr[index][i][0] > snap_id }) - 1
	if i < 0 {
		return 0
	}
	return this.arr[index][i][1]
}

/**
 * Your SnapshotArray object will be instantiated and called as such:
 * obj := Constructor(length);
 * obj.Set(index,val);
 * param_2 := obj.Snap();
 * param_3 := obj.Get(index,snap_id);
 */
```

### Rust

> 源码：[1146 Snapshot Array.rs](./1146%20Snapshot%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/snapshot-array/description/

pub struct SnapshotArray {
    data: Box<[Vec<(i32, u32)>]>,
    version: u32,
}

impl SnapshotArray {
    fn new(length: i32) -> Self {
        Self {
            data: vec![Vec::new(); length as _].into_boxed_slice(),
            version: 0,
        }
    }

    fn set(&mut self, index: i32, val: i32) {
        let slot = &mut self.data[index as usize];
        let current_version = self.version;

        if let Some(last_val) = slot
            .last_mut()
            .and_then(|(last_val, last_version)| (*last_version == current_version).then_some(last_val))
        {
            *last_val = val;
        } else {
            slot.push((val, self.version));
        }
    }

    fn snap(&mut self) -> i32 {
        let result = self.version;

        self.version += 1;

        result as _
    }

    fn get(&self, index: i32, snap_id: i32) -> i32 {
        let snap_id = snap_id.cast_unsigned();
        let slot = self.data[index as usize].as_slice();
        let i = slot.partition_point(|&(_, version)| version <= snap_id).wrapping_sub(1);

        slot.get(i).map_or(0, |&(val, _)| val)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1146](https://leetcode.cn/problems/snapshot-array/description/) · [LeetCode #1146](https://leetcode.com/problems/snapshot-array/description/)。
