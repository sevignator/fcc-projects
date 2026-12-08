import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
  res.sendFile(import.meta.dirname + "/views/index.html");
});

// Do not change code above this line

app.get("/api{/:date}", (req, res) => {
  const { date } = req.params;
  const UNIX_TIMESTAMP_PATTERN = /^-?\d+$/;

  // Parse the date string value to a Date object.
  let parsedDate;
  if (!date) {
    parsedDate = new Date();
  } else if (UNIX_TIMESTAMP_PATTERN.test(date)) {
    parsedDate = new Date(Number(date));
  } else {
    parsedDate = new Date(date);
  }

  // Respond with error if a UNIX timestamp cannot be inferred from
  // the parsed date value.
  if (isNaN(parsedDate.getTime())) {
    return res.json({ error: "Invalid Date" });
  }

  res.json({
    unix: parsedDate.getTime(),
    utc: parsedDate.toUTCString(),
  });
});

// Do not change code below this line

const PORT = 8000;
const listener = app.listen(PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);
});

