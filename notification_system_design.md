# Notification System Design

## Approach

The system fetches notifications from the API and processes them on the frontend. Each notification is assigned a priority based on its type (Placement > Result > Event) and sorted along with recency (latest first). The top 10 notifications are displayed to ensure users see the most relevant updates.

## Filtering & UI

The UI allows users to:

* Search notifications
* Filter by type (Event, Result, Placement)
* Mark/unmark notifications as important
* View important notifications separately

A clean and responsive interface is built using Material UI, focusing on usability and clarity.

## Handling Updates

Notifications are dynamically fetched and processed. For scalability, a heap-based approach (size 10) can be used instead of full sorting to maintain top notifications efficiently.

## Efficiency

* Sorting: O(n log n)
* Optimized (heap): O(n log k), k = 10

## Conclusion

The system ensures efficient retrieval, prioritization, and display of notifications while maintaining a user-friendly interface.
