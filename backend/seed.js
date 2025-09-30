const { getDB, initializeDB } = require("./database/db");

const colleges = [
  { name: "ABC Engineering College", location: "Hyderabad", course: "Computer Science", fee: 120000 },
  { name: "XYZ Institute of Technology", location: "Bangalore", course: "Electronics", fee: 100000 },
  { name: "Sunrise Business School", location: "Chennai", course: "MBA", fee: 150000 },
  { name: "Greenfield Medical College", location: "Hyderabad", course: "MBBS", fee: 250000 }
];

const seedDB = async () => {
  await initializeDB();
  const db = getDB();

  await db.run("DELETE FROM colleges");

  const stmt = await db.prepare("INSERT INTO colleges (name, location, course, fee) VALUES (?, ?, ?, ?)");
  for (const c of colleges) {
    await stmt.run(c.name, c.location, c.course, c.fee);
  }
  await stmt.finalize();

  console.log("Seeded colleges successfully.");
  process.exit(0);
};

seedDB();
