import fs from "node:fs";

async function main() {
  const pdfPath = "C:/Users/USER/Downloads/Student_Attendance_Payment_Tracker_Project_Document (1).pdf";
  const buf = fs.readFileSync(pdfPath);

  let pdf;
  try {
    ({ default: pdf } = await import("pdf-parse"));
  } catch (err) {
    console.error("pdf-parse module not available. Install with: npm i -D pdf-parse");
    console.error(String(err?.message ?? err));
    process.exit(2);
  }

  const data = await pdf(buf);
  const text = String(data.text || "").replace(/\r/g, "");

  // Print enough to capture requirements.
  console.log(text);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
