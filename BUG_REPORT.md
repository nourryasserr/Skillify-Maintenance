
# Bug Report: Duplicate Course Enrollment

## 1. Bug Title
The system allows users to enroll in the same course more than once.

## 2. Environment
- Operating System: Windows 10
- Runtime: Node.js v26.13.0
- Project: Skillify
- Git Branch: maintenance-fixes

## 3. Steps to Reproduce
1. Open the Courses page.
2. Select a course and click Enroll.
3. Click Enroll again for the same course.
4. Open My Learning and check the saved courses.

## 4. Expected Result
The system should prevent duplicate enrollment and display a message:
"You are already enrolled in this course!"

## 5. Actual Result
The original implementation allowed the same course to be added more than once to My Learning.

## 6. Evidence
- Before Fix: The test showed 2 saved courses instead of 1.
- After Fix: Both regression tests passed.
- Test command: `node --test tests/script.test.js`
- Result: 2 tests passed, 0 failed.

## 7. Severity and Impact
Severity: Medium

Impact:
- Duplicate courses appear in My Learning.
- Course counts may become incorrect.
- Users may become confused because the same course appears multiple times.

## 8. Fix Applied
Added a duplicate-check condition inside the `enroll(id)` function before saving a course to localStorage.

## 9. Regression Testing
Created automated tests to verify:
- A course cannot be enrolled in twice.
- A new course can be enrolled in successfully.
