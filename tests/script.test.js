
const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function loadApp() {
  const storage = new Map();
  const alerts = [];

  const context = {
    document: {
      getElementById: () => null
    },

    localStorage: {
      getItem(key) {
        return storage.has(key) ? storage.get(key) : null;
      },

      setItem(key, value) {
        storage.set(key, String(value));
      }
    },

    alert(message) {
      alerts.push(message);
    },

    console: {
      error() {}
    },

    setTimeout
  };

  const script = fs.readFileSync(
    path.join(__dirname, "..", "script.js"),
    "utf8"
  );

  vm.runInNewContext(script, context);

  return { app: context, storage, alerts };
}

test("A course should not be enrolled twice", () => {
  const { app, storage, alerts } = loadApp();

  app.enroll(1);
  app.enroll(1);

  const savedCourses = JSON.parse(storage.get("myCourses"));

  assert.equal(savedCourses.length, 1);
  assert.equal(savedCourses[0].id, 1);

  assert.equal(
    alerts[1],
    "You are already enrolled in this course!"
  );
});

test("A new course should be enrolled successfully", () => {
  const { app, storage, alerts } = loadApp();

  app.enroll(1);

  const savedCourses = JSON.parse(storage.get("myCourses"));

  assert.equal(savedCourses.length, 1);
  assert.equal(savedCourses[0].id, 1);

  assert.equal(alerts[0], "Course added to My Learning");
});
