// @desc see:https://leetcode.com/problems/design-event-manager/description/

use std::cell::RefCell;
use std::cmp::Reverse;
use std::collections::{BTreeSet, HashMap};

struct EventManager {
    inner: RefCell<(BTreeSet<(Reverse<i32>, i32)>, HashMap<i32, i32>)>,
}

impl EventManager {
    fn new(events: Vec<Vec<i32>>) -> Self {
        let mut set = BTreeSet::new();
        let mut map = HashMap::with_capacity(events.len());
        for e in events {
            let (id, p) = (e[0], e[1]);
            set.insert((Reverse(p), id));
            map.insert(id, p);
        }
        Self {
            inner: RefCell::new((set, map)),
        }
    }

    fn update_priority(&self, event_id: i32, new_priority: i32) {
        let mut guard = self.inner.borrow_mut();
        let (set, map) = &mut *guard;
        if let Some(old) = map.insert(event_id, new_priority) {
            set.remove(&(Reverse(old), event_id));
        }
        set.insert((Reverse(new_priority), event_id));
    }

    fn poll_highest(&self) -> i32 {
        let mut guard = self.inner.borrow_mut();
        let (set, map) = &mut *guard;
        if let Some((_, id)) = set.pop_first() {
            map.remove(&id);
            id
        } else {
            -1
        }
    }
}
