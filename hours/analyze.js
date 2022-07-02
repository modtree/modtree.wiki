#!/usr/bin/env node
// executes with node by default

// imports
const fs = require("fs");
const path = require("path");
const csv = require("csv-stringify");

// fixed values
const config = {
  source: path.resolve(__dirname, "khang.json"),
};

function parseJSON(filename) {
  const buffer = fs.readFileSync(filename);
  return JSON.parse(buffer);
}

function writeJSON(filename, data) {
  const contents = JSON.stringify(data, null, 2);
  fs.writeFileSync(filename, contents);
}

class Data {
  constructor(filename) {
    const data = parseJSON(filename);
    this.timestamps = data["timestamps"] || [];
    this.title = data["title"] || "";
    this.description = data["title"] || "";
    this.schema = data["schema"] || "";
  }
  export = () => ({
    schema: this.schema,
    title: this.title,
    description: this.description,
    timestamps: this.timestamps,
  });
  print() {
    const data = this.export();
    console.log(JSON.stringify(data, null, 2));
  }
  save() {
    const data = this.export();
    writeJSON(config.source, data);
  }
}

const data = new Data(config.source);

data.save();

csv.stringify(
  data.timestamps,
  { quote: true, columns: ["action", "date", "time", "file"] },
  (err, records) => {
    if (err) {
      throw new Error(err);
    }
    console.log(records);
  }
);
