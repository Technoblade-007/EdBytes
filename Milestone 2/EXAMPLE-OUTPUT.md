# Example Output

## Sorted timetable (after `renderTimetable()`)

```
09:00
Web Development
Room 204 · Prof. Sharma

10:30
Operating Systems
Room 305 · Prof. Mehta

13:00
Database Systems
Lab 3 · Dr. Patel

15:15
Algorithms
Room 101 · Dr. Khan
```

## Expected DOM / history state

| Action                    | Visible screen   | Active tab (`aria-current`) | `location.hash` | `history.state`          |
|---------------------------|------------------|-----------------------------|-----------------|-------------------------|
| Initial load              | Home             | Home                        | `#home`         | `{ screen: "home" }`    |
| Click Timetable           | Timetable        | Timetable                   | `#timetable`    | `{ screen: "timetable"}`|
| Browser Back              | Home             | Home                        | `#home`         | `{ screen: "home" }`    |
