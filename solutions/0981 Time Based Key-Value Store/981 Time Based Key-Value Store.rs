// @desc see:https://leetcode.com/problems/time-based-key-value-store/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

pub struct TimeMap {
    inner: HashMap<String, Vec<(u32, String)>>,
}

impl TimeMap {
    fn new() -> Self {
        Self { inner: HashMap::new() }
    }

    fn set(&mut self, key: String, value: String, timestamp: i32) {
        let event = (timestamp.cast_unsigned(), value);

        match self.inner.entry(key) {
            Entry::Occupied(entry) => entry.into_mut().push(event),
            Entry::Vacant(entry) => {
                entry.insert(vec![event]);
            }
        }
    }

    fn get(&self, key: String, timestamp: i32) -> String {
        let timestamp = timestamp.cast_unsigned();

        self.inner
            .get(&key)
            .and_then(|events| {
                events
                    .get(events.partition_point(|&(time, _)| time <= timestamp).wrapping_sub(1))
                    .map(|(_, value)| value.clone())
            })
            .unwrap_or_default()
    }
}
