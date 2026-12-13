// @desc see:https://leetcode.com/problems/all-oone-data-structure/description/

type allOneBucket struct {
	count int
	keys  map[string]struct{}
	prev  *allOneBucket
	next  *allOneBucket
}

type AllOne struct {
	head    *allOneBucket
	tail    *allOneBucket
	buckets map[string]*allOneBucket
}

func Constructor() AllOne {
	head := &allOneBucket{count: 0, keys: make(map[string]struct{})}
	tail := &allOneBucket{count: -1, keys: make(map[string]struct{}), prev: head}
	head.next = tail
	return AllOne{
		head:    head,
		tail:    tail,
		buckets: make(map[string]*allOneBucket),
	}
}

func (this *AllOne) leave(key string, bucket *allOneBucket) {
	if bucket == this.head {
		return
	}
	delete(bucket.keys, key)
	if len(bucket.keys) == 0 {
		bucket.prev.next = bucket.next
		bucket.next.prev = bucket.prev
	}
}

func (this *AllOne) Inc(key string) {
	cur := this.buckets[key]
	if cur == nil {
		cur = this.head
	}
	next := cur.next
	if next.count != cur.count+1 {
		next = &allOneBucket{
			count: cur.count + 1,
			keys:  make(map[string]struct{}),
			prev:  cur,
			next:  cur.next,
		}
		cur.next.prev = next
		cur.next = next
	}
	next.keys[key] = struct{}{}
	this.buckets[key] = next
	this.leave(key, cur)
}

func (this *AllOne) Dec(key string) {
	cur := this.buckets[key]
	if cur == nil {
		return
	}
	if cur.count == 1 {
		delete(this.buckets, key)
	} else {
		prev := cur.prev
		if prev.count != cur.count-1 {
			prev = &allOneBucket{
				count: cur.count - 1,
				keys:  make(map[string]struct{}),
				prev:  cur.prev,
				next:  cur,
			}
			cur.prev.next = prev
			cur.prev = prev
		}
		prev.keys[key] = struct{}{}
		this.buckets[key] = prev
	}
	this.leave(key, cur)
}

func (this *AllOne) GetMaxKey() string {
	if this.tail.prev == this.head {
		return ""
	}
	for k := range this.tail.prev.keys {
		return k
	}
	return ""
}

func (this *AllOne) GetMinKey() string {
	if this.head.next == this.tail {
		return ""
	}
	for k := range this.head.next.keys {
		return k
	}
	return ""
}
