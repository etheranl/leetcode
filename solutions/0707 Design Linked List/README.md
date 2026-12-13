# [707. 设计链表 (Design Linked List)](https://leetcode.cn/problems/design-linked-list/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`链表`
>
> [力扣中文题面](https://leetcode.cn/problems/design-linked-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/design-linked-list/description/) | 源码：[JavaScript](./707%20Design%20Linked%20List.js) · [Go](./707%20Design%20Linked%20List.go) · [Rust](./707%20Design%20Linked%20List.rs)

## 题目描述

<p>你可以选择使用单链表或者双链表，设计并实现自己的链表。</p>

<p>单链表中的节点应该具备两个属性：<code>val</code> 和 <code>next</code> 。<code>val</code> 是当前节点的值，<code>next</code> 是指向下一个节点的指针/引用。</p>

<p>如果是双向链表，则还需要属性&nbsp;<code>prev</code>&nbsp;以指示链表中的上一个节点。假设链表中的所有节点下标从 <strong>0</strong> 开始。</p>

<p>实现 <code>MyLinkedList</code> 类：</p>

<ul>
	<li><code>MyLinkedList()</code> 初始化 <code>MyLinkedList</code> 对象。</li>
	<li><code>int get(int index)</code> 获取链表中下标为 <code>index</code> 的节点的值。如果下标无效，则返回 <code>-1</code> 。</li>
	<li><code>void addAtHead(int val)</code> 将一个值为 <code>val</code> 的节点插入到链表中第一个元素之前。在插入完成后，新节点会成为链表的第一个节点。</li>
	<li><code>void addAtTail(int val)</code> 将一个值为 <code>val</code> 的节点追加到链表中作为链表的最后一个元素。</li>
	<li><code>void addAtIndex(int index, int val)</code> 将一个值为 <code>val</code> 的节点插入到链表中下标为 <code>index</code> 的节点之前。如果 <code>index</code> 等于链表的长度，那么该节点会被追加到链表的末尾。如果 <code>index</code> 比长度更大，该节点将 <strong>不会插入</strong> 到链表中。</li>
	<li><code>void deleteAtIndex(int index)</code> 如果下标有效，则删除链表中下标为 <code>index</code> 的节点。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<pre>
<strong>输入</strong>
["MyLinkedList", "addAtHead", "addAtTail", "addAtIndex", "get", "deleteAtIndex", "get"]
[[], [1], [3], [1, 2], [1], [1], [1]]
<strong>输出</strong>
[null, null, null, null, 2, null, 3]

<strong>解释</strong>
MyLinkedList myLinkedList = new MyLinkedList();
myLinkedList.addAtHead(1);
myLinkedList.addAtTail(3);
myLinkedList.addAtIndex(1, 2);    // 链表变为 1-&gt;2-&gt;3
myLinkedList.get(1);              // 返回 2
myLinkedList.deleteAtIndex(1);    // 现在，链表变为 1-&gt;3
myLinkedList.get(1);              // 返回 3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= index, val &lt;= 1000</code></li>
	<li>请不要使用内置的 LinkedList 库。</li>
	<li>调用 <code>get</code>、<code>addAtHead</code>、<code>addAtTail</code>、<code>addAtIndex</code> 和 <code>deleteAtIndex</code> 的次数不超过 <code>2000</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：指针引用实现单链表

> **思考**
>
> 题目禁止使用内置链表库，需要自行支持按下标访问、头尾插入与按位置删除。调用次数不超过 $2000$，每次从头部走 $O(n)$ 都可以通过。
>
> 单链表的瓶颈在于定位第 $\textit{index}$ 个节点必须顺序走过前驱。用哑节点统一空表与非空表的插入删除，再用 $\textit{cnt}$ 记录长度，即可把越界判断从遍历中拆出。
>
> 头插、尾插都归约为 $\textit{addAtIndex}$：先走到目标位置的前驱，再改指针。删除同样先定位前驱。各操作时间由遍历长度决定，为 $O(n)$。

我们创建链表虚拟头节点 `dummy`，用变量 $\textit{cnt}$ 记录当前链表节点个数。

具体的方法如下：

- `get(index)`：遍历链表，找到第 $\textit{index}$ 个节点，返回其值，如果不存在，返回 $-1$。时间复杂度 $O(n)$。
- `addAtHead(val)`：创建新节点，将其插入到虚拟头节点后面。时间复杂度 $O(1)$。
- `addAtTail(val)`：创建新节点，将其插入到链表尾部。时间复杂度 $O(n)$。
- `addAtIndex(index, val)`：如果 $\textit{index}$ 等于链表长度，则该节点将附加到链表的末尾。如果 $\textit{index}$ 大于链表长度，则不会插入节点。如果 $\textit{index}$ 小于 $0$，则在头部插入节点。否则，遍历链表，找到第 $\textit{index}$ 个节点的前一个节点，将新节点插入到该节点后面。时间复杂度 $O(n)$。
- `deleteAtIndex(index)`：如果索引 $\textit{index}$ 有效，则删除链表中的第 $\textit{index}$ 个节点。否则，不做任何操作。时间复杂度 $O(n)$。

时间复杂度见具体的方法说明。其中 $n$ 为链表长度。

注意：LeetCode 平台已经内置 ListNode 单链表节点类，可以直接使用。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We must implement index access, head/tail inserts, and indexed deletes without a library list. At most $2000$ calls, so an $O(n)$ walk from the head is fine.
>
> A singly linked list can reach index $\textit{index}$ only by walking predecessors. A dummy head unifies empty and non-empty updates; $\textit{cnt}$ makes bounds checks independent of the walk.
>
> Head and tail inserts reduce to $\textit{addAtIndex}$: walk to the predecessor, then relink. Deletes do the same. Each operation is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化哑节点 dummy 与长度 cnt"]) --> A{"接收链表操作?"}
    A -->|"get(index)"| B["检查下标合法后步进至目标节点取值"]
    A -->|"addAtIndex"| C["定位第 index 个节点的前驱并插入新节点"]
    A -->|"deleteAtIndex"| D["定位前驱跳过目标节点并更新 cnt"]
    B --> Z(["返回查询结果或完成修改"])
    C --> Z
    D --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[707 Design Linked List.js](./707%20Design%20Linked%20List.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/design-linked-list/description/
 */

class LinkNode {
    val;
    next;
    constructor(val, next = null){
        this.val = val;
        this.next = next;
    }
}
class MyLinkedList {
    head;
    constructor(){
        this.head = null;
    }
    get(index) {
        if (this.head == null) {
            return -1;
        }
        let cur = this.head;
        let idxCur = 0;
        while(idxCur < index){
            if (cur.next == null) {
                return -1;
            }
            cur = cur.next;
            idxCur++;
        }
        return cur.val;
    }
    addAtHead(val) {
        this.head = new LinkNode(val, this.head);
    }
    addAtTail(val) {
        const newNode = new LinkNode(val);
        if (this.head == null) {
            this.head = newNode;
            return;
        }
        let cur = this.head;
        while(cur.next != null){
            cur = cur.next;
        }
        cur.next = newNode;
    }
    addAtIndex(index, val) {
        if (index <= 0) {
            return this.addAtHead(val);
        }
        const dummy = new LinkNode(0, this.head);
        let cur = dummy;
        let idxCur = 0;
        while(idxCur < index){
            if (cur.next == null) {
                return;
            }
            cur = cur.next;
            idxCur++;
        }
        cur.next = new LinkNode(val, cur.next || null);
    }
    deleteAtIndex(index) {
        if (index == 0) {
            this.head = (this.head || {}).next;
            return;
        }
        const dummy = new LinkNode(0, this.head);
        let cur = dummy;
        let idxCur = 0;
        while(idxCur < index){
            if (cur.next == null) {
                return;
            }
            cur = cur.next;
            idxCur++;
        }
        cur.next = (cur.next || {}).next;
    }
}
```

### Go

> 源码：[707 Design Linked List.go](./707%20Design%20Linked%20List.go)

```go
// @desc see:https://leetcode.com/problems/design-linked-list/description/

type MyLinkedList struct {
	dummy *ListNode
	cnt   int
}

func Constructor() MyLinkedList {
	return MyLinkedList{&ListNode{}, 0}
}

func (this *MyLinkedList) Get(index int) int {
	if index < 0 || index >= this.cnt {
		return -1
	}
	cur := this.dummy.Next
	for ; index > 0; index-- {
		cur = cur.Next
	}
	return cur.Val
}

func (this *MyLinkedList) AddAtHead(val int) {
	this.AddAtIndex(0, val)
}

func (this *MyLinkedList) AddAtTail(val int) {
	this.AddAtIndex(this.cnt, val)
}

func (this *MyLinkedList) AddAtIndex(index int, val int) {
	if index > this.cnt {
		return
	}
	pre := this.dummy
	for ; index > 0; index-- {
		pre = pre.Next
	}
	pre.Next = &ListNode{val, pre.Next}
	this.cnt++
}

func (this *MyLinkedList) DeleteAtIndex(index int) {
	if index < 0 || index >= this.cnt {
		return
	}
	pre := this.dummy
	for ; index > 0; index-- {
		pre = pre.Next
	}
	t := pre.Next
	pre.Next = t.Next
	t.Next = nil
	this.cnt--
}

/**
 * Your MyLinkedList object will be instantiated and called as such:
 * obj := Constructor();
 * param_1 := obj.Get(index);
 * obj.AddAtHead(val);
 * obj.AddAtTail(val);
 * obj.AddAtIndex(index,val);
 * obj.DeleteAtIndex(index);
 */
```

### Rust

> 源码：[707 Design Linked List.rs](./707%20Design%20Linked%20List.rs)

```rust
// @desc see:https://leetcode.com/problems/design-linked-list/description/

#[derive(Default)]
struct MyLinkedList {
    head: Option<Box<ListNode>>,
}

/**
 * `&self` means the method takes an immutable reference.
 * If you need a mutable reference, change it to `&mut self` instead.
 */
impl MyLinkedList {
    fn new() -> Self {
        Default::default()
    }

    fn get(&self, mut index: i32) -> i32 {
        if self.head.is_none() {
            return -1;
        }
        let mut cur = self.head.as_ref().unwrap();
        while index > 0 {
            match cur.next {
                None => {
                    return -1;
                }
                Some(ref next) => {
                    cur = next;
                    index -= 1;
                }
            }
        }
        cur.val
    }

    fn add_at_head(&mut self, val: i32) {
        self.head = Some(Box::new(ListNode {
            val,
            next: self.head.take(),
        }));
    }

    fn add_at_tail(&mut self, val: i32) {
        let new_node = Some(Box::new(ListNode { val, next: None }));
        if self.head.is_none() {
            self.head = new_node;
            return;
        }
        let mut cur = self.head.as_mut().unwrap();
        while let Some(ref mut next) = cur.next {
            cur = next;
        }
        cur.next = new_node;
    }

    fn add_at_index(&mut self, mut index: i32, val: i32) {
        let mut dummy = Box::new(ListNode {
            val: 0,
            next: self.head.take(),
        });
        let mut cur = &mut dummy;
        while index > 0 {
            if cur.next.is_none() {
                return;
            }
            cur = cur.next.as_mut().unwrap();
            index -= 1;
        }
        cur.next = Some(Box::new(ListNode {
            val,
            next: cur.next.take(),
        }));
        self.head = dummy.next;
    }

    fn delete_at_index(&mut self, mut index: i32) {
        let mut dummy = Box::new(ListNode {
            val: 0,
            next: self.head.take(),
        });
        let mut cur = &mut dummy;
        while index > 0 {
            if let Some(ref mut next) = cur.next {
                cur = next;
            }
            index -= 1;
        }
        cur.next = cur.next.take().and_then(|n| n.next);
        self.head = dummy.next;
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #707](https://leetcode.cn/problems/design-linked-list/description/) · [LeetCode #707](https://leetcode.com/problems/design-linked-list/description/)。
